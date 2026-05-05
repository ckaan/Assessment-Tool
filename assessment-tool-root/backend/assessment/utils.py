# Name: Caner Kaan Balseven
# Date: 2025-09-25
# File Location: backend/assessment/utils.py
#
# Responsibilities:
# - Compute per-category averages from 28 Likert responses.
# - Compute (x, y) quadrant coordinates per category from static axis maps.
# - Infer quadrant number from (x, y) relative to a midpoint.
# - Rank categories by statistical “distance” (and z-score) and attach
#   recommendation text pulled from RECOMMENDATIONS.
#
# Notes:
# - All functions are pure w.r.t. the provided queryset/iterables (no DB writes).
# - The RECOMMENDATIONS constant is kept inline to match your snippet; you can
#   move it to services/recommendations.py if you prefer (update import paths).
# - Expected response_value scale: integers in [1..5].

import io
import math
import statistics
from typing import Dict, Optional, Any, List

# These imports reflect your snippet’s relative layout. Adjust if moved.
from .models import AssessmentResponse  # noqa: F401 (import hints usage)
from .recommendations import RECOMMENDATIONS as EXTERNAL_RECS  # optional external
from .validators import ResponsesPayload  # noqa: F401 (type-level reference only)


def calculate_category_averages(responses_qs) -> Dict[str, Optional[float]]:
    """
    Compute the simple average response_value for each static category range.
    Returns { category_name: average or None }.

    Args:
        responses_qs: Iterable of model-like objects with .question_id ('Q1'..'Q28')
                      and .response_value (int in 1..5).

    Behavior:
        - Builds a {question_number -> response_value} map.
        - For each category’s fixed question numbers, averages available values.
        - If a category is missing answers, returns None for that category.

    Time:
        - O(N) to build map + small constant per category (28 total items).
    """
    # Define static question-to-category mapping (1-indexed question numbers).
    groups = {
        "Community and Support Networks": list(range(1, 8)),   # Q1..Q7
        "Social and Cultural Learning":    list(range(8, 15)),  # Q8..Q14
        "Learning Preferences":            list(range(15, 22)), # Q15..Q21
        "Motivation and Problem-Solving":  list(range(22, 29)), # Q22..Q28
    }

    # Build question_num -> response_value map
    resp_map: Dict[int, int] = {}

    # LOOP: iterate all responses to parse "Q<num>" and store numeric key -> value.
    # - We strip the leading 'Q' and convert to int.
    # - Any parsing issues are ignored (continue), to be robust to bad rows.
    for r in responses_qs:
        try:
            num = int(r.question_id.lstrip('Q'))  # e.g., "Q12" -> 12
            resp_map[num] = r.response_value
        except Exception:
            # IF parsing fails, skip this record (defensive programming).
            continue

    results: Dict[str, Optional[float]] = {}

    # LOOP: for each category, collect available values and average them.
    for cat, nums in groups.items():
        # Comprehension filters out missing question numbers.
        vals = [resp_map[n] for n in nums if n in resp_map]
        # IF no values exist for this category, record None; ELSE record rounded mean.
        results[cat] = round(sum(vals) / len(vals), 2) if vals else None

    return results


def calculate_quadrant_coordinates(responses_qs) -> Dict[str, Dict[str, Optional[float]]]:
    """
    For each static category, compute X and Y by averaging its mapped question responses.
    Returns { category_name: {'x': avg_x, 'y': avg_y} }.

    Notes:
        - Each category has two axes (x, y), each mapping to a subset of questions.
        - Missing answers yield None for that axis.
    """
    # Static axis mapping (1-indexed question numbers).
    axes = {
        "Community and Support Networks": {"x": [2, 4, 7],    "y": [1, 3, 5, 6]},
        "Social and Cultural Learning":   {"x": [8, 10, 11],  "y": [9, 12, 13, 14]},
        "Learning Preferences":           {"x": [15, 17, 18], "y": [16, 19, 20, 21]},
        "Motivation and Problem-Solving": {"x": [22, 24, 25], "y": [23, 26, 27, 28]},
    }

    # Build question_num -> response_value map
    resp_map: Dict[int, int] = {}

    # LOOP: same parsing pattern as above, tolerant to bad rows.
    for r in responses_qs:
        try:
            num = int(r.question_id.lstrip('Q'))
            resp_map[num] = r.response_value
        except Exception:
            # IF parsing fails, skip this record.
            continue

    coords: Dict[str, Dict[str, Optional[float]]] = {}

    # LOOP: for each category, compute average for x-questions and y-questions.
    for cat, ax in axes.items():
        x_vals = [resp_map[n] for n in ax['x'] if n in resp_map]
        y_vals = [resp_map[n] for n in ax['y'] if n in resp_map]

        # IF no values for an axis, set that axis to None; ELSE rounded mean.
        coords[cat] = {
            'x': round(sum(x_vals) / len(x_vals), 2) if x_vals else None,
            'y': round(sum(y_vals) / len(y_vals), 2) if y_vals else None,
        }
    return coords


def quadrant_from_coords(x: Optional[float], y: Optional[float], midpoint: float = 3.0) -> int:
    """
    Determine quadrant number given (x,y) and center midpoint.

        Q2 | Q1
        ---+---
        Q3 | Q4

    Returns:
        0 if either coordinate is None; else 1..4 per the diagram above.
    """
    # IF missing coordinate(s), no quadrant can be determined.
    if x is None or y is None:
        return 0
    # IF x >= mid AND y >= mid, it's the top-right quadrant (Q1).
    if x >= midpoint and y >= midpoint:
        return 1
    # IF x < mid AND y >= mid, it's the top-left quadrant (Q2).
    if x < midpoint and y >= midpoint:
        return 2
    # IF x < mid AND y < mid, it's bottom-left (Q3).
    if x < midpoint and y < midpoint:
        return 3
    # ELSE (x >= mid AND y < mid), bottom-right (Q4).
    return 4


def pick_statistical_recommendations(
    coords: Dict[str, Dict[str, Optional[float]]],
    midpoint: float = 3.0
) -> List[Dict[str, Any]]:
    """
    From computed coordinates, pick top-impact categories via distance and z-score,
    then return, for each category:
      - category
      - distance (Euclidean distance from center)
      - z_score (normalized distance within the set)
      - recommendation (first text match for its quadrant)
      - highlight (bool → True when z > 1)

    Sorting:
      - Descending by distance, so “furthest from center” appears first.
    """
    # Compute distances from center for categories with both x and y present.
    dist_map: Dict[str, float] = {}

    # LOOP: visit each category → compute hypot(x-mid, y-mid) if both axes exist.
    for cat, c in coords.items():
        x, y = c.get('x'), c.get('y')
        # IF both x and y not None, compute distance; ELSE skip.
        if x is not None and y is not None:
            dist_map[cat] = math.hypot(x - midpoint, y - midpoint)

    # IF no valid distances (e.g., all missing), return empty list.
    if not dist_map:
        return []

    # Statistical moments for z-score.
    vals = list(dist_map.values())
    mean = statistics.mean(vals)
    std = statistics.pstdev(vals) if len(vals) > 1 else 0  # pstdev for population

    summary: List[Dict[str, Any]] = []

    # LOOP: assemble per-category summary rows.
    for cat, dist in dist_map.items():
        # IF std==0 (all equal distances), define z=0 to avoid division by zero.
        z = (dist - mean) / std if std > 0 else 0

        # Determine quadrant (uses the IF/ELIF ladder inside quadrant_from_coords).
        quad = quadrant_from_coords(coords[cat]['x'], coords[cat]['y'], midpoint)

        # Pull recommendation text from either external map (preferred) or local fallback.
        recs_map = EXTERNAL_RECS if EXTERNAL_RECS else RECOMMENDATIONS
        recs = recs_map.get(cat, {}).get(quad, [])
        text = recs[0] if recs else ""

        summary.append({
            'category':       cat,
            'distance':       round(dist, 2),
            'z_score':        round(z, 2),
            'recommendation': text,
            # IF z-score is > 1 std above mean distance, mark as highlight.
            'highlight':      z > 1,
        })

    # Sort descending by distance so highest-impact categories appear first.
    summary.sort(key=lambda d: d['distance'], reverse=True)
    return summary


# ───────────── Recommendations Mapping (fallback) ─────────────
# Kept here to mirror your snippet. If you use services/recommendations.py,
# this will be ignored because EXTERNAL_RECS will be truthy.

RECOMMENDATIONS = {
    "Community and Support Networks": {
        1: [
            "You feel most supported when you have trusted relationships—such as family, friends, and mentors—to rely on. You value environments that prioritize interpersonal connection, mutual care, and shared wisdom. Seeking out workplaces or learning spaces that emphasize mentorship, peer collaboration, and reciprocal support will allow you to thrive. Consider opportunities where relational approaches to learning and problem-solving are encouraged."
        ],
        2: [
            "You benefit most from structured support systems such as formal accommodations, mentorship programs, and workplace guidance. You may feel most confident in environments where clear policies, tools, and external resources are in place to help navigate challenges. Seeking out structured professional development opportunities, formal mentorship programs, and assistive technologies may help you maintain confidence and independence in learning and work settings."
        ],
        3: [
            "You feel comfortable working independently but value occasional guidance from trusted personal relationships. While you generally prefer autonomy, having access to informal support—such as peer discussions or community-based learning—can help provide additional motivation and clarity. Environments that offer flexible mentorship, collaborative spaces, or peer-support options will allow you to maintain independence while staying connected to community wisdom."
        ],
        4: [
            "You are highly self-sufficient and prefer accessing external supports only when necessary. You thrive in environments that provide clear expectations, tools, and accommodations without requiring high levels of direct interpersonal support. Workplace or learning environments with well-documented resources, structured workflows, and self-directed professional development may be most effective for you."
        ],
    },
    "Social and Cultural Learning": {
        1: [
            "You are deeply reflective and prefer learning and working in ways that allow for personal meaning-making and self-exploration. You may thrive in settings that emphasize storytelling, narrative-based learning, and real-world connections. Opportunities that encourage self-directed projects, creative expression, or personal reflection may best support your strengths."
        ],
        2: [
            "You prefer structured, clearly defined learning and working environments where personal achievement and independent success are emphasized. You excel when given clear expectations, measurable goals, and opportunities to problem-solve on your own. Professional development programs with structured milestones, individual goal-setting, and logical workflows may align well with your strengths."
        ],
        3: [
            "You thrive in environments where knowledge is co-created, and learning happens through shared experience and community engagement. You may do well in collaborative work environments, group learning settings, or roles that emphasize teamwork and collective decision-making. Spaces that center storytelling, Indigenous ways of knowing, or community-driven projects may feel especially affirming to you."
        ],
        4: [
            "You do best when working within teams that follow structured processes and clear collective goals. You enjoy group problem-solving and find motivation in organized collaboration. Environments with defined team roles, project-based learning, and structured group work will likely support your success. Workplaces or classrooms with coordinated workflows and shared accountability may feel most natural to you."
        ],
    },
    "Learning Preferences": {
        1: [
            "You learn best by actively engaging with tasks and following a structured approach. You excel in environments that allow for experiential learning within a clear framework. Consider roles or programs that emphasize apprenticeships, lab-based learning, hands-on skill development, or technical training with guided instruction."
        ],
        2: [
            "You thrive when you can explore and experiment in an open-ended way. You prefer to learn by doing but may find rigid structures limiting. You might excel in creative, entrepreneurial, or problem-solving environments where adaptability and innovation are valued over strict procedures. Consider fields that emphasize prototyping, artistic expression, or exploratory research."
        ],
        3: [
            "You are most comfortable in environments where learning happens through clear instruction, reading, or listening. You retain information well when presented with structured lessons, guided materials, and logical explanations. You may benefit from formal coursework, well-documented training programs, or environments where structured learning pathways support growth."
        ],
        4: [
            "You absorb knowledge best when you have the flexibility to explore at your own pace. You prefer self-directed learning, open discussions, and knowledge-building through observation rather than hands-on experience. Workplaces or learning environments that allow for autonomy, research, or reflective practices may align well with your strengths."
        ],
    },
    "Motivation and Problem-Solving": {
        1: [
            "You are deeply engaged when solving complex problems and understanding how things work. You are naturally curious and enjoy learning for its own sake. Roles that allow for independent analysis, systems thinking, or research-based problem-solving may be fulfilling for you."
        ],
        2: [
            "You are motivated by tangible outcomes such as performance benchmarks, recognition, or achievement goals. You excel in environments that link structured problem-solving with measurable rewards. You may thrive in goal-oriented roles where success is clearly defined and rewarded."
        ],
        3: [
            "You are most fulfilled when you can explore new ideas, think creatively, and approach learning or work with curiosity. You value personal growth, innovation, and meaning-making. Environments that encourage exploration, big-picture thinking, or open-ended creative work will best support your engagement."
        ],
        4: [
            "You are driven by external motivation but thrive when applying creative problem-solving skills. You enjoy finding new ways to approach challenges and may be most engaged when working toward clear external rewards. Environments that balance creativity with recognition or measurable achievements may be most fulfilling for you."
        ],
    }
}
