import React from 'react';
import styled from 'styled-components';
import { COLORS } from '../../utils/constants';

const CardWrapper = styled.div`
  background-color: ${COLORS.surface};
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  text-align: center;
`;

const Value = styled.p`
  font-size: 2.5rem;
  font-weight: bold;
  color: ${COLORS.primary};
  margin: 0;
`;

const Label = styled.p`
  font-size: 1rem;
  color: ${COLORS.textSecondary};
  margin: 0.5rem 0 0;
`;

const StatsCard = ({ value, label }) => {
  return (
    <CardWrapper>
      <Value>{value}</Value>
      <Label>{label}</Label>
    </CardWrapper>
  );
};
export default StatsCard;