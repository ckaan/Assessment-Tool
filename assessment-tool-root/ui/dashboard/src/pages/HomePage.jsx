// ui/dashboard/src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { fetchTakers } from '../api/assessments';

export default function HomePage({ takers: initialTakers = [], onSelect }) {
  const [takers, setTakers]   = useState(initialTakers);
  const [loading, setLoading] = useState(takers.length === 0);
  const [error, setError]     = useState(null);

  useEffect(() => {
    if (takers.length === 0) {
      fetchTakers()
        .then(data => {
          setTakers(data);
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [takers]);

  if (loading) return <p>Loading submissions…</p>;
  if (error)   return <p className="home-error">Error: {error}</p>;

  return (
    <section className="home-view">
      <div className="home-header">
        <h2>Welcome to CanAssist Dashboard</h2>
        <p className="submission-count">
          <span>{takers.length}</span> new assessment
          {takers.length !== 1 && 's'} submitted
        </p>
      </div>
      <ul className="recent-list">
        {takers.map(t => (
          <li
            key={t.id}
            className="recent-item"
            onClick={() => onSelect(t.id)}
          >
            <div className="recent-item-text">
              <span className="timestamp">
                {new Date(t.submitted_at).toLocaleString()}
              </span>
              <span className="name">— {t.name}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
