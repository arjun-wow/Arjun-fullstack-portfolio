import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { v4 as uuidv4 } from 'uuid';
import AddTodoForm from './AddTodoForm';
import TodoItem from './TodoItem';
import { COLORS } from '../styles/constants';

const TodoWrapper = styled.div`
  max-width: 700px;
  margin: 50px auto;
  padding: 2rem;
  background-color: ${COLORS.surface};
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    margin: 20px;
    padding: 1.5rem;
  }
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

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const LoadingSpinner = styled.div`
  width: 50px;
  height: 50px;
  margin: 3rem auto;
  border: 5px solid #e2e8f0;
  border-top-color: ${COLORS.accent};
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;


const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      try {
        const storedTodos = localStorage.getItem('todos');
        if (storedTodos) {
          setTodos(JSON.parse(storedTodos));
        }
      } catch (error) {
        console.error("Failed to parse todos from localStorage", error);
      }
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, loading]);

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

  return (
    <TodoWrapper>
      <Header>Todo List</Header>
      <AddTodoForm addTodo={addTodo} />
      {loading ? (
        <LoadingSpinner />
      ) : (
        <List>
          {todos.length === 0 ? (
            <EmptyState>
              <h2>All clear!</h2>
              <p>Add a new task to get started.</p>
            </EmptyState>
          ) : (
            todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                toggleTodo={toggleTodo}
                removeTodo={removeTodo}
              />
            ))
          )}
        </List>
      )}
    </TodoWrapper>
  );
};

export default TodoList;