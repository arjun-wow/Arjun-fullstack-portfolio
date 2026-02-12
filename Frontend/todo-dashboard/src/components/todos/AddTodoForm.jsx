import React, { useState } from 'react';
import styled from 'styled-components';
import { useTodos } from '../../hooks/useTodos';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  margin-bottom: 2rem;
  align-items: end;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: bold;
`;

const AddTodoForm = () => {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('Personal');
  const { dispatch } = useTodos();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch({ type: 'ADD_TODO', payload: { text, category, completed: false } });
      setText('');
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <InputWrapper>
        <Label htmlFor="todo-text">New Task</Label>
        <Input
          id="todo-text"
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </InputWrapper>
      <InputWrapper>
        <Label htmlFor="todo-category">Category</Label>
        <Select
          id="todo-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Personal</option>
          <option>Work</option>
          <option>Shopping</option>
          <option>Other</option>
        </Select>
      </InputWrapper>
      <Button type="submit" variant="accent">Add Todo</Button>
    </Form>
  );
};
export default AddTodoForm;