import React from 'react';
import styled from 'styled-components';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';

const FiltersWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  padding: 1.5rem;
  background-color: #f8fafc;
  border-radius: 8px;
  margin-bottom: 2rem;
`;

const TodoFilters = ({ filters, setFilters }) => {
  const handleReset = () => {
    setFilters({ search: '', status: 'all', category: 'all' });
  };

  return (
    <FiltersWrapper>
      <Input
        type="text"
        placeholder="Search tasks..."
        value={filters.search}
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
      />
      <Select
        value={filters.status}
        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
      >
        <option value="all">All Statuses</option>
        <option value="completed">Completed</option>
        <option value="active">Active</option>
      </Select>
      <Select
        value={filters.category}
        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
      >
        <option value="all">All Categories</option>
        <option>Personal</option>
        <option>Work</option>
        <option>Shopping</option>
        <option>Other</option>
      </Select>
      <Button onClick={handleReset} variant="secondary">Reset Filters</Button>
    </FiltersWrapper>
  );
};
export default TodoFilters;