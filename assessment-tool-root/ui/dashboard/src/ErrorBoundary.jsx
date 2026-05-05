// ui/dashboard/src/ErrorBoundary.jsx
import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, info: null, ts: null };
  }
  static getDerivedStateFromError(error) {
    return { error, ts: new Date().toISOString() };
  }
  componentDidCatch(error, info) {
    this.setState({ info });
    // eslint-disable-next-line no-console
    console.error('[ErrorBoundary]', error, info);
  }
  componentDidUpdate(prevProps) {
    // reset when route (boundaryKey) changes
    if (prevProps.boundaryKey !== this.props.boundaryKey && (this.state.error || this.state.info)) {
      this.setState({ error: null, info: null, ts: null });
    }
  }
  render() {
    const { error, info, ts } = this.state;
    if (!error) return this.props.children;

    return (
      <div style={{ border: '2px solid #f5c2c7', background: '#f8d7da', color: '#842029',
                    padding: 12, borderRadius: 8 }}>
        <h3>Something went wrong.</h3>
        <p><strong>Time:</strong> {ts}</p>
        <p><strong>Error:</strong> {String(error && (error.message || error))}</p>
        {info?.componentStack && (
          <>
            <button onClick={(e) => {
              e.currentTarget.nextSibling.style.display =
                e.currentTarget.nextSibling.style.display === 'none' ? 'block' : 'none';
            }}>Toggle details</button>
            <pre style={{ whiteSpace: 'pre-wrap', overflow: 'auto', display: 'none', marginTop: 8 }}>
              {info.componentStack}
            </pre>
          </>
        )}
        <div style={{ marginTop: 8 }}>
          <button onClick={() => window.location.reload()}>Reload Page</button>
        </div>
      </div>
    );
  }
}
