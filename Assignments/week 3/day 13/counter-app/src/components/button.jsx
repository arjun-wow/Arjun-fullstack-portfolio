import React from 'react';
import styled from 'styled-components';
import { COLORS } from '../styles/constants';

const StyledButton = styled.button`
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  color: ${COLORS.white};
  background-color: ${({ variant }) => COLORS[variant] || COLORS.secondary};
  cursor: pointer;
  transition: transform 0.1s, filter 0.2s;

  &:hover {
    filter: brightness(1.1);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const Button = ({ children, onClick, variant }) => {
  return (
    <StyledButton onClick={onClick} variant={variant}>
      {children}
    </StyledButton>
  );
};

export default Button;