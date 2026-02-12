import React from 'react';
import styled from 'styled-components';
import { v4 as uuidv4 } from 'uuid';
import AddTodoForm from './AddTodoForm';
import TodoItem from './TodoItem';
import { COLORS } from '../styles/constants';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToggle } from '../hooks/useToggle';

const TodoWrapper = styled.div`
  max-width: 700px;
  margin: 50px auto;
  padding: 2rem;
  background-color: ${COLORS.surface};
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const Header = styled.h1`
  text-align: center;
  color: ${COLORS.primary};
`;

const List = styled.ul`
  padding: 0;
  margin: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
`;

const EmptyState = styled.div`
  padding: 3rem 1rem;
  text-align: center;
  color: ${COLORS.textSecondary};
`;

const FilterWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: 1rem;
`;

const FilterButton = styled.button`
  padding: 8px 16px;
  font-size: 0.9rem;
  border: 1px solid ${COLORS.accent};
  border-radius: 20px;
  background-color: ${props => (props.active ? COLORS.accent : 'transparent')};
  color: ${props => (props.active ? 'white' : COLORS.accent)};
  cursor: pointer;
`;

const TodoList = () => {
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [hideCompleted, toggleHideCompleted] = useToggle(false);

  const addTodo = (text) => {
    const newTodo = { id: uuidv4(), text, completed: false };
    setTodos([...todos, newTodo]);
  };

  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const filteredTodos = hideCompleted ? todos.filter(todo => !todo.completed) : todos;

  return (
    <TodoWrapper>
      <Header>Todo List</Header>
      <AddTodoForm addTodo={addTodo} />
      <FilterWrapper>
        <FilterButton active={hideCompleted} onClick={toggleHideCompleted}>
          {hideCompleted ? 'Show All' : 'Hide Completed'}
        </FilterButton>
      </FilterWrapper>
      <List>
        {filteredTodos.length === 0 ? (
          <EmptyState>
            <h2>{hideCompleted ? 'No active tasks!' : 'All clear!'}</h2>
            <p>Add a new task to get started.</p>
          </EmptyState>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              removeTodo={removeTodo}
            />
          ))
        )}
      </List>
    </TodoWrapper>
  );
};

export default TodoList;