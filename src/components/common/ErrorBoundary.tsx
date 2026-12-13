import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  /** Rendered instead of the children after an error. */
  fallback: ReactNode;
  children: ReactNode;
}

interface State {
  failed: boolean;
}

/**
 * Catches render and lazy-load errors below it so a failure shows a message
 * instead of unmounting the whole page. Logs a short message only.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Section failed to load:', error.message, info.componentStack ? '(see component stack in dev tools)' : '');
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
