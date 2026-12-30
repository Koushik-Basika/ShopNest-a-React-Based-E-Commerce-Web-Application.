import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('ShopNest render error:', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <main style={{ maxWidth: 760, margin: '64px auto', padding: 24, fontFamily: 'Arial, sans-serif', color: '#18212f' }}>
          <h1 style={{ color: '#172554' }}>ShopNest couldn't load</h1>
          <p>The app started, but a component encountered an error while rendering.</p>
          <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', padding: 16, background: '#fff1f0', border: '1px solid #ffc9c4', borderRadius: 8 }}>{String(this.state.error?.message || this.state.error)}</pre>
          <p>Open the browser Console for the full stack trace. After fixing the issue, refresh this page.</p>
          <button onClick={() => window.location.reload()} style={{ padding: '10px 16px', background: '#172554', color: '#fff', border: 0, borderRadius: 6, cursor: 'pointer' }}>Reload ShopNest</button>
        </main>
      );
    }
    return this.props.children;
  }
}
