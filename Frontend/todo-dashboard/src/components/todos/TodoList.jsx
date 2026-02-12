import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import { useTodos } from '../../hooks/useTodos';
import TodoItem from './TodoItem';
import TodoFilters from './TodoFilters';
import AddTodoForm from './AddTodoForm';
import { COLORS } from '../../utils/constants';

const List = styled.ul`
  padding: 0;
  margin: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid ${COLORS.border};
`;

const EmptyState = styled.div`
  padding: 3rem 1rem;
  text-align: center;
  color: ${COLORS.textSecondary};
`;

const TodoList = () => {
  const { todos } = useTodos();
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    category: 'all',
  });

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      const searchMatch = todo.text.toLowerCase().includes(filters.search.toLowerCase());
      const statusMatch = filters.status === 'all' || (filters.status === 'completed' ? todo.completed : !todo.completed);
      const categoryMatch = filters.category === 'all' || todo.category === filters.category;
      return searchMatch && statusMatch && categoryMatch;
    });
  }, [todos, filters]);

  return (
    <>
      <AddTodoForm />
      <TodoFilters filters={filters} setFilters={setFilters} />
      <List>
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        ) : (
          <EmptyState>
            <h2>No tasks found</h2>
            <p>Try adjusting your filters or adding a new task.</p>
          </EmptyState>
        )}
      </List>
    </>
  );
};
export default TodoList;