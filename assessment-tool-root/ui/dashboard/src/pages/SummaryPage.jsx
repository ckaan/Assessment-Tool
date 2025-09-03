// src/SummaryPage.jsx
import React from 'react';

export default function SummaryPage({ summaryData }) {
  return (
    <div className="summary-interpretation">
      {summaryData.map(cat => (
        <section key={cat.category} className="category-block">
          <h2>{cat.category} (Quadrant {cat.quadrant})</h2>
          <p>{cat.interpretation}</p>

          <p>
            <strong>You rated question(s) low (≤2):</strong>{' '}
            {cat.lowQuestions.join(', ')}; consider targeted support.
          </p>
          <p>
            <strong>You rated question(s) high (≥4):</strong>{' '}
            {cat.highQuestions.join(', ')}; leverage these strengths.
          </p>

          <div className="recommendations">
            <strong>Recommendations:</strong>
            <ul>
              {cat.recommendations.map((rec, i) => (
                <li key={i}>{rec}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
