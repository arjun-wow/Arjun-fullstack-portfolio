import React from 'react';
import styled from 'styled-components';
import ProblematicComponent from '../components/ProblematicComponent';
import { COLORS } from '../styles/constants';

const TestPageWrapper = styled.div`
  max-width: 700px;
  margin: 2rem auto;
  padding: 2rem;
  text-align: center;
`;

const Title = styled.h1`
  color: ${COLORS.primary};
`;

const ErrorTestPage = () => {
  return (
    <TestPageWrapper>
      <Title>Error Boundary Test</Title>
      <p>Click the button below to trigger a rendering error. The Error Boundary should catch it and display a fallback UI.</p>
      <ProblematicComponent />
    </TestPageWrapper>
  );
};

export default ErrorTestPage;