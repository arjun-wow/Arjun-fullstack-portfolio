import React, { useMemo } from 'react';
import styled from 'styled-components';
import { useTodos } from '../hooks/useTodos';
import StatsCard from '../components/dashboard/StatsCard';
import CategoryChart from '../components/dashboard/CategoryChart';
import { COLORS } from '../utils/constants';

const DashboardWrapper = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Title = styled.h1`
  color: ${COLORS.primary};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`;

const Dashboard = () => {
  const { todos } = useTodos();

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const active = total - completed;
    return { total, completed, active };
  }, [todos]);

  return (
    <DashboardWrapper>
      <Title>Dashboard</Title>
      <StatsGrid>
        <StatsCard value={stats.total} label="Total Tasks" />
        <StatsCard value={stats.active} label="Active Tasks" />
        <StatsCard value={stats.completed} label="Completed Tasks" />
      </StatsGrid>
      <CategoryChart />
    </DashboardWrapper>
  );
};
export default Dashboard;