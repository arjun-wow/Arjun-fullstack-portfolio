import React from 'react';
import styled from 'styled-components';
import { COLORS } from '../../utils/constants';

const StyledInput = styled.input`
  width: 100%;
  padding: 12px 15px;
  font-size: 1rem;
  border: 1px solid ${COLORS.border};
  border-radius: 8px;
  background-color: ${COLORS.surface};
`;

const Input = (props) => {
  return <StyledInput {...props} />;
};
export default Input;