def calculate_category_averages(responses):
    groups = {
        "Community and Support Networks": list(range(1, 8)),
        "Social and Cultural Learning": list(range(8, 15)),
        "Learning Preferences": list(range(15, 22)),
        "Motivation and Problem-Solving": list(range(22, 29)),
    }

    result = {}

    for category, question_nums in groups.items():
        relevant = [
            r.response_value for r in responses
            if r.question_id and int(r.question_id[1:]) in question_nums
        ]
        if relevant:
            result[category] = round(sum(relevant) / len(relevant), 2)
        else:
            result[category] = None

    return result


def calculate_quadrant_coordinates(responses):
    # Define axes ranges (each axis maps to specific questions)
    axes = {
        "Community and Support Networks": {
            "x": [2, 4, 7],  # e.g., independence vs support needs
            "y": [1, 3, 5, 6],
        },
        "Social and Cultural Learning": {
            "x": [8, 10, 11],
            "y": [9, 12, 13, 14],
        },
        "Learning Preferences": {
            "x": [15, 17, 18],
            "y": [16, 19, 20, 21],
        },
        "Motivation and Problem-Solving": {
            "x": [22, 24, 25],
            "y": [23, 26, 27, 28],
        },
    }

    result = {}

    # Preprocess responses into {question_num: score}
    scores = {
        int(r.question_id[1:]): r.response_value
        for r in responses
        if r.question_id.startswith("Q") and r.response_value
    }

    for category, coords in axes.items():
        x_vals = [scores[q] for q in coords["x"] if q in scores]
        y_vals = [scores[q] for q in coords["y"] if q in scores]

        result[category] = {
            "x": round(sum(x_vals) / len(x_vals), 2) if x_vals else None,
            "y": round(sum(y_vals) / len(y_vals), 2) if y_vals else None,
        }

    return result

def quadrant_from_coords(x: float, y: float) -> int:
    """
    Quadrant numbering:
      Q2 | Q1
      ----+----
      Q3 | Q4

    But if you’re using the textbook 1=top-right, 2=top-left, 3=bottom-left, 4=bottom-right,
    adjust this logic accordingly.
    """
    if x >= 0 and y >= 0:
        return 1
    if x <  0 and y >= 0:
        return 2
    if x <  0 and y <  0:
        return 3
    return 4

