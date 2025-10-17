import React from 'react';
import styled from 'styled-components';
import { COLORS } from '../styles/constants';

const ItemWrapper = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px;
  background-color: ${COLORS.surface};
  border-bottom: 1px solid #e2e8f0;
  list-style: none;
  &:last-child { border-bottom: none; }
`;

const TodoText = styled.span`
  flex-grow: 1;
  margin: 0 15px;
  font-size: 1.1rem;
  color: ${props => (props.completed ? COLORS.textSecondary : COLORS.textPrimary)};
  text-decoration: ${props => (props.completed ? 'line-through' : 'none')};
  word-break: break-all;
`;

const ActionButton = styled.button`
  padding: 8px 12px;
  font-size: 0.9rem;
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  margin-left: 10px;
`;

const ToggleButton = styled(ActionButton)`
  background-color: ${props => (props.completed ? COLORS.secondary : COLORS.success)};
`;

const DeleteButton = styled(ActionButton)`
  background-color: ${COLORS.danger};
`;

const TodoItem = ({ todo, toggleTodo, removeTodo }) => {
  return (
    <ItemWrapper>
      <TodoText completed={todo.completed}>{todo.text}</TodoText>
      <div>
        <ToggleButton completed={todo.completed} onClick={() => toggleTodo(todo.id)}>
          {todo.completed ? 'Undo' : 'Complete'}
        </ToggleButton>
        <DeleteButton onClick={() => removeTodo(todo.id)}>Delete</DeleteButton>
      </div>
    </ItemWrapper>
  );
};

export default React.memo(TodoItem);