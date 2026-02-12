import React from 'react';
import PropTypes from 'prop-types';

function Card({ children, title }) {
  const styles = {
    card: {
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      backgroundColor: 'white',
      marginBottom: '20px',
    },
    title: {
      marginTop: '0',
      borderBottom: '1px solid #eee',
      paddingBottom: '10px',
    }
  };

  return (
    <div style={styles.card}>
      {title && <h3 style={styles.title}>{title}</h3>}
      {children}
    </div>
  );
}


Card.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
};

Card.defaultProps = {
  title: null,
};

export default Card;