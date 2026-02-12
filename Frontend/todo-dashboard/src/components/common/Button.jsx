import React from 'react';
import styled from 'styled-components';
import { COLORS } from '../../utils/constants';

const StyledButton = styled.button`
  padding: 10px 20px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  color: ${COLORS.white};
  background-color: ${({ variant }) => COLORS[variant] || COLORS.secondary};
  cursor: pointer;
  transition: filter 0.2s;
  &:hover {
    filter: brightness(1.1);
  }
`;

const Button = ({ children, onClick, variant = 'primary', type = 'button' }) => {
  return (
    <StyledButton onClick={onClick} variant={variant} type={type}>
      {children}
    </StyledButton>
  );
};
export default Button;