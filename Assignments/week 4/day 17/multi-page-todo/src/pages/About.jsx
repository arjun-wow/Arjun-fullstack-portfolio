import React from 'react';
import styled from 'styled-components';
import { COLORS } from '../styles/constants';

const AboutWrapper = styled.div`
  max-width: 700px;
  margin: 2rem auto;
  padding: 2rem;
  line-height: 1.8;
`;

const Title = styled.h1`
  color: ${COLORS.primary};
`;

const About = () => {
  return (
    <AboutWrapper>
      <Title>About This App</Title>
      <p>This is a simple multi-page Todo application built with React.</p>
      <p>It demonstrates key React concepts including components, state management with hooks (`useState`, `useEffect`), custom hooks, and client-side routing with React Router.</p>
    </AboutWrapper>
  );
};

export default About;