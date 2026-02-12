import React from 'react';
import PropTypes from 'prop-types';

function Header({ title, subtitle }) {
  const styles = {
    header: {
      marginBottom: '2rem',
      textAlign: 'center',
      color: '#333'
    },
    title: {
      margin: 0,
      fontSize: '2.5rem'
    },
    subtitle: {
      margin: 0,
      fontSize: '1.2rem',
      color: '#666'
    }
  };

  return (
    <header style={styles.header}>
      <h1 style={styles.title}>{title}</h1>
      {subtitle && <h2 style={styles.subtitle}>{subtitle}</h2>}
    </header>
  );
}


Header.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

Header.defaultProps = {
  subtitle: null,
};

export default Header;