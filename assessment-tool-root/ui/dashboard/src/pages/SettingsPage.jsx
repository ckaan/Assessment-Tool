// ui/dashboard/src/pages/SettingsPage.jsx
import React, { useMemo, useState } from 'react';

/** CSRF helper (Django-style, cookie "csrftoken") */
function getCsrfToken() {
  if (typeof document === 'undefined') return '';
  const m = document.cookie.match(/(^|;)\s*csrftoken=([^;]+)/);
  return m ? decodeURIComponent(m[2]) : '';
}

async function postJson(url, payload) {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': getCsrfToken(),
    },
    credentials: 'include',
    body: JSON.stringify(payload || {}),
  });
  let data = null;
  try { data = await res.json(); } catch {}
  if (!res.ok) {
    const msg = (data && (data.detail || data.error)) || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data || {};
}

function Card({ title, subtitle, children }) {
  return (
    <section
      aria-label={title}
      style={{
        border:'1px solid #e5e7eb',
        borderRadius:12,
        background:'#fff',
        padding:16
      }}
    >
      <div style={{ marginBottom:12 }}>
        <h3 style={{ margin:'0 0 4px 0' }}>{title}</h3>
        {subtitle && <p style={{ margin:0, color:'#6b7280' }}>{subtitle}</p>}
      </div>
      <div style={{ display:'grid', gap:12 }}>
        {children}
      </div>
    </section>
  );
}

function Button({ children, loading, variant='primary', ...rest }) {
  const styles = {
    base: {
      display:'inline-flex', alignItems:'center', gap:8,
      borderRadius:8, padding:'8px 12px', fontWeight:600,
      border:'1px solid transparent', cursor: loading ? 'default' : 'pointer'
    },
    primary: { background:'#111827', color:'#fff' },
    secondary: { background:'#f9fafb', color:'#111827', border:'1px solid #e5e7eb' },
    danger: { background:'#fee2e2', color:'#991b1b', border:'1px solid #fecaca' }
  };
  return (
    <button
      {...rest}
      disabled={loading || rest.disabled}
      style={{ ...styles.base, ...(styles[variant] || styles.primary), opacity: loading ? 0.7 : 1 }}
    >
      {loading ? 'Working…' : children}
    </button>
  );
}

function InlineAlert({ kind='success', message }) {
  const map = {
    success: { bg:'#ecfdf5', bd:'#a7f3d0', fg:'#065f46', label:'Success' },
    error:   { bg:'#fef2f2', bd:'#fecaca', fg:'#991b1b', label:'Error' },
    info:    { bg:'#eff6ff', bd:'#bfdbfe', fg:'#1d4ed8', label:'Info' }
  }[kind] || {};
  if (!message) return null;
  return (
    <div style={{
      marginTop:8, padding:10, borderRadius:8,
      background: map.bg, border:`1px solid ${map.bd}`, color: map.fg, fontSize:14
    }}>
      <strong style={{ marginRight:8 }}>{map.label}:</strong>{message}
    </div>
  );
}

const CLEANUP_ENDPOINT = '/admin/assessment/assessmenttaker/api/cleanup/';
const N8N_SEND_ENDPOINT = '/admin/assessment/assessmenttaker/api/n8n/send/';

export default function SettingsPage() {
  // ===== Data Retention =====
  const [months, setMonths] = useState(6);
  const [customDays, setCustomDays] = useState('');
  const [confirmText, setConfirmText] = useState('');
  const [busy, setBusy] = useState(false);
  const [previewCount, setPreviewCount] = useState(null);
  const [alert, setAlert] = useState({ kind:'', text:'' });

  const olderThanDays = useMemo(() => {
    const d = parseInt(customDays, 10);
    if (Number.isInteger(d) && d > 0) return d;
    const m = parseInt(months, 10);
    return Number.isInteger(m) && m > 0 ? m * 30 : 180;
  }, [months, customDays]);

  const onPreview = async () => {
    setBusy(true); setAlert({kind:'', text:''});
    try {
      const data = await postJson(CLEANUP_ENDPOINT, {
        older_than_days: olderThanDays,
        dry_run: true,
      });
      setPreviewCount(data?.matches ?? 0);
      setAlert({
        kind: 'info',
        text: `Would delete ${data?.matches ?? 0} submission(s) older than ${olderThanDays} day(s).`,
      });
    } catch (err) {
      setAlert({ kind:'error', text: err.message || 'Preview failed.' });
    } finally {
      setBusy(false);
    }
  };

  const onDelete = async () => {
    setAlert({kind:'', text:''});
    if ((previewCount ?? 0) === 0) {
      setAlert({ kind: 'info', text: 'Nothing to delete for the chosen window.' });
      return;
    }
    if (confirmText.trim() !== 'DELETE') {
      setAlert({ kind:'error', text:'Type DELETE to confirm.' });
      return;
    }
    setBusy(true);
    try {
      const data = await postJson(CLEANUP_ENDPOINT, {
        older_than_days: olderThanDays,
        dry_run: false,
      });
      setAlert({
        kind: 'success',
        text: `Deleted ${data?.deleted ?? 0} submission(s) older than ${olderThanDays} day(s).`,
      });
      setPreviewCount(null);
      setConfirmText('');
    } catch (err) {
      setAlert({ kind:'error', text: err.message || 'Delete failed.' });
    } finally {
      setBusy(false);
    }
  };

  // ===== Notify via n8n =====
  const [takerId, setTakerId] = useState('');
  const [toEmail, setToEmail] = useState('');
  const [template, setTemplate] = useState('default');
  const [metaJson, setMetaJson] = useState(''); // optional metadata (JSON)
  const [n8nBusy, setN8nBusy] = useState(false);
  const [n8nMsg, setN8nMsg] = useState({ kind:'', text:'' });

  const triggerN8N = async () => {
    setN8nMsg({ kind:'', text:'' });
    const id = parseInt(takerId, 10);
    if (!Number.isInteger(id) || id <= 0) {
      setN8nMsg({ kind:'error', text: 'Enter a valid numeric Assessment Taker ID.' });
      return;
    }
    let metadata = {};
    if (metaJson.trim()) {
      try { metadata = JSON.parse(metaJson); }
      catch { setN8nMsg({ kind:'error', text: 'Invalid JSON in metadata.' }); return; }
    }
    setN8nBusy(true);
    try {
      const res = await postJson(N8N_SEND_ENDPOINT, {
        taker_id: id,
        to_email: toEmail.trim() || undefined,
        template: template.trim() || 'default',
        metadata,
      });
      if (res?.ok) {
        setN8nMsg({ kind:'success', text: 'n8n email triggered successfully.' });
      } else {
        setN8nMsg({ kind:'error', text: 'n8n call returned an error.' });
      }
    } catch (err) {
      setN8nMsg({ kind:'error', text: err.message || 'Failed to trigger n8n.' });
    } finally {
      setN8nBusy(false);
    }
  };

  return (
    <div className="settings-view">
      <header style={{ marginBottom:16 }}>
        <h2 style={{ margin:'0 0 6px 0' }}>Settings</h2>
        <p style={{ margin:0, color:'#6b7280' }}>
          Manage dashboard data retention and notify via n8n.
        </p>
      </header>

      <div className="quick-links" style={{ display:'flex', gap:12, flexWrap:'wrap', marginBottom:16 }}>
        <a className="chip" href="/admin/" style={{ textDecoration:'none', border:'1px solid #e5e7eb', padding:'6px 10px', borderRadius:999, background:'#fff', color:'#111827' }}>
          Django Admin
        </a>
        <a className="chip" href="/admin/assessment/assessmenttaker/" style={{ textDecoration:'none', border:'1px solid #e5e7eb', padding:'6px 10px', borderRadius:999, background:'#fff', color:'#111827' }}>
          Assessment Takers
        </a>
      </div>

      <div style={{ display:'grid', gap:16, gridTemplateColumns:'repeat(auto-fit, minmax(360px, 1fr))' }}>
        {/* Data Retention */}
        <Card title="Data Retention" subtitle="Preview and delete old submissions.">
          <div style={{ display:'grid', gap:12 }}>
            <label style={{ display:'grid', gap:6 }}>
              <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
                <span style={{ fontWeight:600 }}>Delete submissions older than</span>
                <span style={{ fontSize:12, color:'#6b7280' }}>(choose months or enter custom days)</span>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'minmax(120px, 200px) 1fr', gap:8 }}>
                <select
                  value={months}
                  onChange={(e) => setMonths(parseInt(e.target.value, 10) || 6)}
                >
                  {[1,3,6,9,12,18,24].map(m => (
                    <option key={m} value={m}>{m} month{m>1?'s':''}</option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  placeholder="or custom days (e.g. 90)"
                  value={customDays}
                  onChange={(e) => setCustomDays(e.target.value)}
                />
              </div>
              <div style={{ fontSize:12, color:'#6b7280' }}>
                Effective window: <strong>{olderThanDays}</strong> day(s)
              </div>
            </label>

            <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
              <Button onClick={onPreview} loading={busy} variant="secondary">Preview</Button>
              <Button
                onClick={onDelete}
                loading={busy}
                variant="danger"
                disabled={busy}
                title="Type DELETE below to enable"
              >
                Delete
              </Button>
            </div>

            <label style={{ display:'grid', gap:6 }}>
              <div style={{ fontWeight:600 }}>Confirm</div>
              <input
                type="text"
                placeholder='Type DELETE to confirm'
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
              />
            </label>

            <InlineAlert kind={alert.kind || 'info'} message={alert.text} />
          </div>
        </Card>

        {/* Notify via n8n */}
        <Card title="Notify via n8n" subtitle="Trigger an email through your n8n webhook for a specific assessment taker.">
          <label style={{ display:'grid', gap:6 }}>
            <div style={{ fontWeight:600 }}>Assessment Taker ID</div>
            <input
              type="number"
              min={1}
              value={takerId}
              onChange={(e) => setTakerId(e.target.value)}
              placeholder="e.g. 42"
            />
          </label>

          <label style={{ display:'grid', gap:6 }}>
            <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
              <span style={{ fontWeight:600 }}>Recipient (optional)</span>
              <span style={{ fontSize:12, color:'#6b7280' }}>Leave blank to use the taker’s email</span>
            </div>
            <input
              type="email"
              value={toEmail}
              onChange={(e) => setToEmail(e.target.value)}
              placeholder="student@example.com"
            />
          </label>

          <label style={{ display:'grid', gap:6 }}>
            <div style={{ fontWeight:600 }}>Template key (optional)</div>
            <input
              type="text"
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              placeholder="default | invite | reminder"
            />
          </label>

          <label style={{ display:'grid', gap:6 }}>
            <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
              <span style={{ fontWeight:600 }}>Metadata (optional JSON)</span>
              <span style={{ fontSize:12, color:'#6b7280' }}>Passed to n8n as-is</span>
            </div>
            <textarea
              rows={4}
              value={metaJson}
              onChange={(e) => setMetaJson(e.target.value)}
              placeholder='e.g. { "campaign": "fall-2025" }'
              style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
            />
          </label>

          <div style={{ display:'flex', gap:8 }}>
            <Button onClick={triggerN8N} loading={n8nBusy}>Trigger n8n Email</Button>
            <Button
              variant="secondary"
              onClick={() => { setTakerId(''); setToEmail(''); setTemplate('default'); setMetaJson(''); setN8nMsg({kind:'info', text:'Cleared.'}); }}
            >
              Clear
            </Button>
          </div>

          <InlineAlert kind={n8nMsg.kind || 'info'} message={n8nMsg.text} />
        </Card>
      </div>
    </div>
  );
}
