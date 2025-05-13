// ui/dashboard/src/Home.jsx
import React, { useEffect, useState } from 'react';

export default function Home() {
  const [takers, setTakers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/takers/?ordering=-submitted_at')
      .then(res => res.json())
      .then(data => {
        setTakers(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading…</p>;

  return (
    <div className="home-view">
      <h2>Welcome back!</h2>
      <p>
        You have <strong>{takers.length} new assessment{subscribers.length !== 1 && 's'}</strong> submitted.
      </p>
      <h3>Recent submissions</h3>
      <ul className="recent-list">
        {takers.map(t => (
          <li key={t.id}>
            {new Date(t.submitted_at).toLocaleString()} – {t.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

