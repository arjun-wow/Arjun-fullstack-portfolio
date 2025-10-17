import React from 'react';
import styled from 'styled-components';
import { COLORS } from '../utils/constants';

const AboutWrapper = styled.div`
  max-width: 700px;
  margin: 2rem auto;
  padding: 2rem;
  line-height: 1.8;
  background-color: ${COLORS.surface};
  border-radius: 12px;
`;

const About = () => {
  return (
    <AboutWrapper>
      <h1>About This Application</h1>
      <p>This is an enhanced Todo Dashboard built to demonstrate a wide range of modern React concepts and best practices.</p>
    </AboutWrapper>
  );
};
export default About;