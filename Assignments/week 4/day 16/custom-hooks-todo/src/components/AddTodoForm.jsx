import React, { useState } from 'react';
import styled from 'styled-components';
import { COLORS } from '../styles/constants';

const Form = styled.form`
  display: flex;
  gap: 10px;
  margin-bottom: 2rem;
`;

const Input = styled.input`
  flex-grow: 1;
  padding: 12px 15px;
  font-size: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
`;

const Button = styled.button`
  padding: 12px 25px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  background-color: ${COLORS.accent};
  color: white;
  cursor: pointer;
`;

const AddTodoForm = ({ addTodo }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      addTodo(value);
      setValue('');
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Add a new task..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button type="submit">Add</Button>
    </Form>
  );
};

export default AddTodoForm;