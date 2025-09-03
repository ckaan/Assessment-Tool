# assessment/services/recommendations.py

import math
import statistics
from typing import Dict, Any, List
from .calculations import quadrant_from_coords

# Static mapping of category → quadrant → list of recommendation strings
RECOMMENDATIONS: Dict[str, Dict[int, List[str]]] = {
    "Community and Support Networks": {
        1: ["You feel most supported when you have trusted relationships—such as family, friends, and mentors—to rely on. You value environments that prioritize interpersonal connection, mutual care, and shared wisdom. Seeking out workplaces or learning spaces that emphasize mentorship, peer collaboration, and reciprocal support will allow you to thrive. Consider opportunities where relational approaches to learning and problem-solving are encouraged."],
        2: ["You benefit most from structured support systems such as formal accommodations, mentorship programs, and workplace guidance. You may feel most confident in environments where clear policies, tools, and external resources are in place to help navigate challenges. Seeking out structured professional development opportunities, formal mentorship programs, and assistive technologies may help you maintain confidence and independence in learning and work settings."],
        3: ["You feel comfortable working independently but value occasional guidance from trusted personal relationships. While you generally prefer autonomy, having access to informal support—such as peer discussions or community-based learning—can help provide additional motivation and clarity. Environments that offer flexible mentorship, collaborative spaces, or peer-support options will allow you to maintain independence while staying connected to community wisdom."],
        4: ["You are highly self-sufficient and prefer accessing external supports only when necessary. You thrive in environments that provide clear expectations, tools, and accommodations without requiring high levels of direct interpersonal support. Workplace or learning environments with well-documented resources, structured workflows, and self-directed professional development may be most effective for you."],
    },
    "Social and Cultural Learning": {
        1: ["You are deeply reflective and prefer learning and working in ways that allow for personal meaning-making and self-exploration. You may thrive in settings that emphasize storytelling, narrative-based learning, and real-world connections. Opportunities that encourage self-directed projects, creative expression, or personal reflection may best support your strengths."],
        2: ["You prefer structured, clearly defined learning and working environments where personal achievement and independent success are emphasized. You excel when given clear expectations, measurable goals, and opportunities to problem-solve on your own. Professional development programs with structured milestones, individual goal-setting, and logical workflows may align well with your strengths."],
        3: ["You thrive in environments where knowledge is co-created, and learning happens through shared experience and community engagement. You may do well in collaborative work environments, group learning settings, or roles that emphasize teamwork and collective decision-making. Spaces that center storytelling, Indigenous ways of knowing, or community-driven projects may feel especially affirming to you."],
        4: ["You do best when working within teams that follow structured processes and clear collective goals. You enjoy group problem-solving and find motivation in organized collaboration. Environments with defined team roles, project-based learning, and structured group work will likely support your success. Workplaces or classrooms with coordinated workflows and shared accountability may feel most natural to you."],
    },
    "Learning Preferences": {
        1: ["You learn best by actively engaging with tasks and following a structured approach. You excel in environments that allow for experiential learning within a clear framework. Consider roles or programs that emphasize apprenticeships, lab-based learning, hands-on skill development, or technical training with guided instruction."],
        2: ["You thrive when you can explore and experiment in an open-ended way. You prefer to learn by doing but may find rigid structures limiting. You might excel in creative, entrepreneurial, or problem-solving environments where adaptability and innovation are valued over strict procedures. Consider fields that emphasize prototyping, artistic expression, or exploratory research."],
        3: ["You are most comfortable in environments where learning happens through clear instruction, reading, or listening. You retain information well when presented with structured lessons, guided materials, and logical explanations. You may benefit from formal coursework, well-documented training programs, or environments where structured learning pathways support growth."],
        4: ["You absorb knowledge best when you have the flexibility to explore at your own pace. You prefer self-directed learning, open discussions, and knowledge-building through observation rather than hands-on experience. Workplaces or learning environments that allow for autonomy, research, or reflective practices may align well with your strengths."],
    },
    "Motivation and Problem-Solving": {
        1: ["You are deeply engaged when solving complex problems and understanding how things work. You are naturally curious and enjoy learning for its own sake. Roles that allow for independent analysis, systems thinking, or research-based problem-solving may be fulfilling for you."],
        2: ["You are motivated by tangible outcomes such as performance benchmarks, recognition, or achievement goals. You excel in environments that link structured problem-solving with measurable rewards. You may thrive in goal-oriented roles where success is clearly defined and rewarded."],
        3: ["You are most fulfilled when you can explore new ideas, think creatively, and approach learning or work with curiosity. You value personal growth, innovation, and meaning-making. Environments that encourage exploration, big-picture thinking, or open-ended creative work will best support your engagement."],
        4: ["You are driven by external motivation but thrive when applying creative problem-solving skills. You enjoy finding new ways to approach challenges and may be most engaged when working toward clear external rewards. Environments that balance creativity with recognition or measurable achievements may be most fulfilling for you."],
    }
}


def pick_statistical_recommendations(
    coords: Dict[str, Dict[str, float]],
    midpoint: float = 3.0
) -> List[Dict[str, Any]]:
    """
    From computed coordinates, pick top‑impact categories via distance and z‑score,
    then return for each: category, distance, z_score, highlight flag, and a rec text.
    """
    # 1) distances
    dist_map: Dict[str, float] = {}
    for cat, pt in coords.items():
        x, y = pt.get('x'), pt.get('y')
        if x is not None and y is not None:
            dist_map[cat] = math.hypot(x - midpoint, y - midpoint)

    if not dist_map:
        return []

    # 2) stats
    values = list(dist_map.values())
    mean = statistics.mean(values)
    std  = statistics.pstdev(values) if len(values) > 1 else 0

    summary: List[Dict[str, Any]] = []
    for cat, dist in dist_map.items():
        z = (dist - mean) / std if std > 0 else 0
        quad = quadrant_from_coords(coords[cat]['x'], coords[cat]['y'], midpoint)
        recs = RECOMMENDATIONS.get(cat, {}).get(quad, [])
        text = recs[0] if recs else ""
        summary.append({
            'category':       cat,
            'distance':       round(dist, 2),
            'z_score':        round(z, 2),
            'recommendation': text,
            'highlight':      z > 1
        })

    # 3) sort descending by distance
    summary.sort(key=lambda d: d['distance'], reverse=True)
    return summary
