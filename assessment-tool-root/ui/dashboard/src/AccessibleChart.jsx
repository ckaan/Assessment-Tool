// ui/dashboard/src/AccessibleChart.jsx
import React from 'react';
import './AccessibleChart.css'; // see below

export default function AccessibleChart({ title, description, children }) {
  return (
    <figure>
      {/* this figcaption is visually hidden but picked up by screen-readers */}
      <figcaption className="visually-hidden">
        {title}: {description}
      </figcaption>
      {children}
    </figure>
  );
}

