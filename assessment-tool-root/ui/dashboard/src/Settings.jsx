// ui/dashboard/src/Settings.jsx
import React from 'react';

export default function Settings() {
  return (
    <div className="settings-view">
      <h2>Settings &amp; Permissions</h2>
      <p>Manage user access and your application configuration:</p>
      <ul className="settings-menu">
        <li>
          <a href="/admin/auth/user/">User Accounts</a>
        </li>
        <li>
          <a href="/admin/auth/group/">Roles &amp; Groups</a>
        </li>
        <li>
          <a href="/admin/assessment/assessmenttaker/">Assessments (raw)</a>
        </li>
        {/* add any other django-admin URLs you need */}
      </ul>
    </div>
  );
}

