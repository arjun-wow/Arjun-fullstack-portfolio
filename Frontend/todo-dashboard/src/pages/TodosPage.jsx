import React from 'react';
import styled from 'styled-components';
import TodoList from '../components/todos/TodoList';
import { COLORS } from '../utils/constants';

const TodosWrapper = styled.div`
  max-width: 900px;
  margin: 2rem auto;
  padding: 2rem;

  @media (max-width: 960px) {
    margin: 1rem;
    padding: 1rem;
  }
`;

const Title = styled.h1`
  color: ${COLORS.primary};
`;

const TodosPage = () => {
  return (
    <TodosWrapper>
      <Title>Manage Your Tasks</Title>
      <TodoList />
    </TodosWrapper>
  );
};
export default TodosPage;