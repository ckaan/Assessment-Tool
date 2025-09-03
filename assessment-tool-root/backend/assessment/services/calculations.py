# assessment/services/calculations.py

from typing import Dict, Optional, Any, List
import math
import statistics

def calculate_category_averages(responses_qs) -> Dict[str, Optional[float]]:
    """
    Compute the simple average response_value for each static category range.
    Returns { category_name: average or None }.
    """
    groups = {
        "Community and Support Networks": list(range(1, 8)),
        "Social and Cultural Learning":    list(range(8, 15)),
        "Learning Preferences":            list(range(15, 22)),
        "Motivation and Problem-Solving":  list(range(22, 29)),
    }

    # Build question_num -> response_value map
    resp_map: Dict[int, int] = {}
    for r in responses_qs:
        try:
            num = int(r.question_id.lstrip('Q'))
            resp_map[num] = r.response_value
        except Exception:
            continue

    results: Dict[str, Optional[float]] = {}
    for cat, nums in groups.items():
        vals = [resp_map[n] for n in nums if n in resp_map]
        results[cat] = round(sum(vals) / len(vals), 2) if vals else None

    return results


def calculate_quadrant_coordinates(responses_qs) -> Dict[str, Dict[str, Optional[float]]]:
    """
    For each static category, compute X and Y by averaging its mapped question responses.
    Returns { category_name: {'x': avg_x, 'y': avg_y} }.
    """
    axes = {
        "Community and Support Networks": {"x": [2,4,7],   "y": [1,3,5,6]},
        "Social and Cultural Learning":    {"x": [8,10,11], "y": [9,12,13,14]},
        "Learning Preferences":            {"x": [15,17,18],"y": [16,19,20,21]},
        "Motivation and Problem-Solving":  {"x": [22,24,25],"y": [23,26,27,28]},
    }

    resp_map: Dict[int, int] = {}
    for r in responses_qs:
        try:
            num = int(r.question_id.lstrip('Q'))
            resp_map[num] = r.response_value
        except Exception:
            continue

    coords: Dict[str, Dict[str, Optional[float]]] = {}
    for cat, ax in axes.items():
        x_vals = [resp_map[n] for n in ax['x'] if n in resp_map]
        y_vals = [resp_map[n] for n in ax['y'] if n in resp_map]
        coords[cat] = {
            'x': round(sum(x_vals) / len(x_vals), 2) if x_vals else None,
            'y': round(sum(y_vals) / len(y_vals), 2) if y_vals else None,
        }
    return coords


def quadrant_from_coords(x: Optional[float], y: Optional[float], midpoint: float = 3.0) -> int:
    """
    Determine quadrant number given (x,y) and center midpoint.
    Q2 | Q1
    ----+----
    Q3 | Q4
    """
    if x is None or y is None:
        return 0
    if x >= midpoint and y >= midpoint:
        return 1
    if x <  midpoint and y >= midpoint:
        return 2
    if x <  midpoint and y <  midpoint:
        return 3
    return 4
