// ui/dashboard/src/Home.jsx
import React, { useState, useEffect } from 'react';
import './App.css';

export default function Home({ onSelect }) {
  const [takers, setTakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/takers/')               // DRF router endpoint
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        setTakers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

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


