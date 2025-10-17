import React, { useState } from 'react';
import styled from 'styled-components';
import { useTodos } from '../../hooks/useTodos';
import { COLORS } from '../../utils/constants';
import Button from '../common/Button';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';

const ItemWrapper = styled.li`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background-color: ${COLORS.surface};
  border-bottom: 1px solid ${COLORS.border};
  &:last-child {
    border-bottom: none;
  }
`;

const TextContainer = styled.div`
  flex-grow: 1;
`;

const TodoText = styled.p`
  margin: 0;
  font-size: 1.1rem;
  color: ${({ completed }) => (completed ? COLORS.textSecondary : COLORS.textPrimary)};
  text-decoration: ${({ completed }) => (completed ? 'line-through' : 'none')};
`;

const CategoryTag = styled.span`
  font-size: 0.8rem;
  padding: 2px 8px;
  border-radius: 12px;
  background-color: #e0e7ff;
  color: ${COLORS.accent};
`;

const ActionsContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
`;

const EditForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const TodoItem = ({ todo }) => {
  const { dispatch } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editCategory, setEditCategory] = useState(todo.category);

  const handleEdit = () => {
    dispatch({
      type: 'EDIT_TODO',
      payload: { id: todo.id, updates: { text: editText, category: editCategory } },
    });
    setIsEditing(false);
  };

  return (
    <>
      <ItemWrapper>
        <TextContainer>
          <TodoText completed={todo.completed}>{todo.text}</TodoText>
          <CategoryTag>{todo.category}</CategoryTag>
        </TextContainer>
        <ActionsContainer>
          <Button
            variant={todo.completed ? 'secondary' : 'success'}
            onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
          >
            {todo.completed ? 'Undo' : 'Complete'}
          </Button>
          <Button variant="warning" onClick={() => setIsEditing(true)}>Edit</Button>
          <Button
            variant="danger"
            onClick={() => dispatch({ type: 'REMOVE_TODO', payload: todo.id })}
          >
            Delete
          </Button>
        </ActionsContainer>
      </ItemWrapper>
      <Modal isOpen={isEditing} onClose={() => setIsEditing(false)}>
        <EditForm>
          <h2>Edit Task</h2>
          <Input value={editText} onChange={(e) => setEditText(e.target.value)} />
          <Select value={editCategory} onChange={(e) => setEditCategory(e.target.value)}>
            <option>Personal</option>
            <option>Work</option>
            <option>Shopping</option>
            <option>Other</option>
          </Select>
          <Button variant="accent" onClick={handleEdit}>Save Changes</Button>
        </EditForm>
      </Modal>
    </>
  );
};
export default TodoItem;