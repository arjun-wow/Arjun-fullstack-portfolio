import React from 'react';
import styled from 'styled-components';
import { COLORS } from '../../utils/constants';

const StyledSelect = styled.select`
  padding: 12px 15px;
  font-size: 1rem;
  border: 1px solid ${COLORS.border};
  border-radius: 8px;
  background-color: ${COLORS.surface};
`;

const Select = ({ children, ...props }) => {
  return <StyledSelect {...props}>{children}</StyledSelect>;
};
export default Select;