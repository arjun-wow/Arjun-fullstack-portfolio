import React, { useState } from 'react';
import styled from 'styled-components';
import { COLORS } from '../styles/constants';
import Button from './button';

const CounterWrapper = styled.div`
  max-width: 500px;
  margin: 50px auto;
  padding: 2rem;
  text-align: center;
  font-family: sans-serif;
  background-color: ${COLORS.lightGray};
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);

  @media (max-width: 600px) {
    margin: 20px;
    padding: 1.5rem;
  }
`;

const CountDisplay = styled.p`
  font-size: 6rem;
  font-weight: bold;
  color: ${COLORS.primary};
  margin: 1rem 0;

  @media (max-width: 600px) {
    font-size: 4.5rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

const InputGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 1.5rem;
  border-top: 1px solid #e2e8f0;
  padding-top: 1.5rem;
`;

const Input = styled.input`
  padding: 10px;
  font-size: 1rem;
  border-radius: 8px;
  border: 1px solid ${COLORS.mediumGray};
  width: 100px;
  text-align: center;
`;

const Counter = () => {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState('');

  const handleIncrement = () => setCount(prev => prev + 1);
  const handleDecrement = () => setCount(prev => prev - 1);
  const handleReset = () => setCount(0);

  const handleSetCount = () => {
    const newCount = parseInt(inputValue, 10);
    if (!isNaN(newCount)) {
      setCount(newCount);
      setInputValue('');
    }
  };

  return (
    <CounterWrapper>
      <h1>Interactive Counter</h1>
      <CountDisplay>{count}</CountDisplay>

      <ButtonGroup>
        <Button onClick={handleIncrement} variant="success">Increment</Button>
        <Button onClick={handleDecrement} variant="danger">Decrement</Button>
        <Button onClick={handleReset} variant="secondary">Reset</Button>
      </ButtonGroup>

      <InputGroup>
        <Input
          type="number"
          placeholder="Set value"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <Button onClick={handleSetCount} variant="accent">Set</Button>
      </InputGroup>
    </CounterWrapper>
  );
};

export default Counter;