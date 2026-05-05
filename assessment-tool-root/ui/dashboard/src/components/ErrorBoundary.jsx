// src/components/ErrorBoundary.jsx
import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null, time: null, expanded: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error, time: new Date().toISOString() };
  }

  componentDidCatch(error, info) {
    // Log for debugging (shows original component stack in dev tools)
    // eslint-disable-next-line no-console
    console.error('[ErrorBoundary caught]', error, info);
    this.setState({ info });
  }

  render() {
    const { hasError, error, info, time, expanded } = this.state;
    const { name = 'Unknown', children, fallback } = this.props;

    if (hasError) {
      if (fallback) return fallback;

      return (
        <div style={{
          border: '2px solid #e57373',
          background: '#ffebee',
          color: '#b71c1c',
          padding: '1rem',
          borderRadius: 8,
          margin: '1rem 0'
        }}>
          <h3>Something went wrong in <code>{name}</code>.</h3>
          <p><strong>Time:</strong> {time}</p>
          {error && <p><strong>Error:</strong> {String(error.message || error)}</p>}

          <button
            onClick={() => this.setState({ expanded: !expanded })}
            style={{ marginTop: 8 }}
          >
            {expanded ? 'Hide details' : 'Show details'}
          </button>

          {expanded && (
            <pre style={{
              whiteSpace: 'pre-wrap',
              background: '#fff',
              padding: '0.75rem',
              borderRadius: 6,
              overflow: 'auto',
              marginTop: 8
            }}>
{error && (error.stack || String(error))}
{'\n'}
{info && info.componentStack}
            </pre>
          )}

          <div style={{ marginTop: 10 }}>
            <button onClick={() => window.location.reload()}>Reload Page</button>
          </div>
        </div>
      );
    }

    return children;
  }
}
