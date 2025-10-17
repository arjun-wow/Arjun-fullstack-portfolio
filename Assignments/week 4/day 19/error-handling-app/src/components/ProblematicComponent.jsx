import React, { useState } from 'react';
import styled from 'styled-components';
import { COLORS } from '../styles/constants';

const Button = styled.button`
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  color: white;
  background-color: ${COLORS.danger};
  cursor: pointer;
`;

const ProblematicComponent = () => {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('This is an intentional error to test the boundary!');
  }

  return (
    <Button onClick={() => setShouldThrow(true)}>
      Click to Throw Error
    </Button>
  );
};

export default ProblematicComponent;