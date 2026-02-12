import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { COLORS } from '../styles/constants';

const HomeWrapper = styled.div`
  text-align: center;
  padding: 4rem 1rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  color: ${COLORS.primary};
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: ${COLORS.textSecondary};
  margin-bottom: 2rem;
`;

const StyledLink = styled(Link)`
  display: inline-block;
  padding: 12px 30px;
  background-color: ${COLORS.accent};
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
`;

const Home = () => {
  return (
    <HomeWrapper>
      <Title>Welcome to Your Todo App</Title>
      <Subtitle>Stay organized and keep track of your tasks.</Subtitle>
      <StyledLink to="/todos">Go to My Todos</StyledLink>
    </HomeWrapper>
  );
};

export default Home;