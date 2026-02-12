import React, { useMemo } from 'react';
import styled from 'styled-components';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { useTodos } from '../../hooks/useTodos';
import { COLORS } from '../../utils/constants';

const ChartWrapper = styled.div`
  background-color: ${COLORS.surface};
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  height: 400px;
`;

const CHART_COLORS = ['#0ea5e9', '#f97316', '#10b981', '#64748b'];

const CategoryChart = () => {
  const { todos } = useTodos();

  const data = useMemo(() => {
    const categoryCounts = todos.reduce((acc, todo) => {
      acc[todo.category] = (acc[todo.category] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(categoryCounts).map(([name, value]) => ({ name, value }));
  }, [todos]);

  return (
    <ChartWrapper>
      <h2>Tasks by Category</h2>
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
};
export default CategoryChart;