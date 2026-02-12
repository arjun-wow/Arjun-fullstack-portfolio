import React from 'react';
import PropTypes from 'prop-types';

function Button({ children, onClick, variant }) {
  const styles = {
    base: {
      padding: '10px 20px',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: 'bold',
      margin: '5px'
    },
    primary: {
      backgroundColor: '#007bff',
      color: 'white',
    },
    secondary: {
      backgroundColor: '#6c757d',
      color: 'white',
    },
  };

  const buttonStyle = { ...styles.base, ...styles[variant] };

  return (
    <button style={buttonStyle} onClick={onClick}>
      {children}
    </button>
  );
}


Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary']),
};

Button.defaultProps = {
  variant: 'primary',
};

export default Button;