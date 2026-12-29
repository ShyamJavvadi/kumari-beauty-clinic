import { Component } from 'react';

/**
 * Production Error Boundary so unexpected runtime or lazy-chunk fetch errors
 * render a graceful recovery screen instead of a blank page.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReload = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <main
          id="main-content"
          style={{
            minHeight: '100svh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            backgroundColor: 'var(--color-warm-ivory)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              maxWidth: '460px',
              backgroundColor: 'var(--color-white)',
              border: '1px solid var(--color-outline-variant)',
              borderTop: '3px solid var(--color-champagne-gold)',
              borderRadius: '6px',
              padding: '40px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <h1 className="headline-lg">Something Went Wrong</h1>
            <p className="body-md">
              We had trouble loading this page. Please refresh or return to the Home Page.
            </p>
            <button type="button" onClick={this.handleReload} className="btn btn-primary btn-lg">
              Return to Home Page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
