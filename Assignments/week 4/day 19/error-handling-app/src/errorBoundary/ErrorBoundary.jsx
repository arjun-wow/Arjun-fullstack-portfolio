import React from 'react';
import styled from 'styled-components';

const ErrorWrapper = styled.div`
  padding: 2rem;
  margin: 2rem;
  border: 1px solid #ef4444;
  background-color: #fee2e2;
  color: #991b1b;
  border-radius: 8px;
  text-align: center;
`;

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorWrapper>
          <h1>Something went wrong.</h1>
          <p>Please refresh the page and try again.</p>
        </ErrorWrapper>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;