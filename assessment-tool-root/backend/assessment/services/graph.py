# assessment/services/graph.py

import io
import base64
import matplotlib.pyplot as plt
from typing import Dict

def render_quadrant_overview(coords: Dict[str, Dict[str, float]]) -> str:
    """
    Renders the connected‑line quadrant overview, returns PNG as base64 string.
    """
    categories = list(coords.keys())
    xs = [coords[c]['x'] for c in categories]
    ys = [coords[c]['y'] for c in categories]
    # close the loop
    xs.append(xs[0])
    ys.append(ys[0])

    fig, ax = plt.subplots(figsize=(6,6))
    ax.plot(xs, ys, marker='o')
    ax.set_xlim(1, 5)
    ax.set_ylim(1, 5)
    ax.set_title('Quadrant Overview')

    buf = io.BytesIO()
    fig.savefig(buf, format='png')
    plt.close(fig)
    buf.seek(0)
    return base64.b64encode(buf.read()).decode('utf-8')


def render_category_bar(category: str, coords: Dict[str, Dict[str, float]]) -> str:
    """
    Renders a bar chart for a single category’s X/Y, returns PNG as base64 string.
    """
    pt = coords.get(category, {})
    x_val = pt.get('x')
    y_val = pt.get('y')

    fig, ax = plt.subplots(figsize=(4,3))
    ax.bar(['X', 'Y'], [x_val or 0, y_val or 0])
    ax.set_ylim(1, 5)
    ax.set_title(category)

    buf = io.BytesIO()
    fig.savefig(buf, format='png')
    plt.close(fig)
    buf.seek(0)
    return base64.b64encode(buf.read()).decode('utf-8')
