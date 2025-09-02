import React from 'react';

const LoadingSpinner = ({ size = 'medium', color = 'primary' }) => {
  const sizeClass = {
    small: '20px',
    medium: '40px',
    large: '60px'
  };

  const colorClass = {
    primary: 'var(--primary-color)',
    secondary: 'var(--secondary-color)',
    white: 'var(--white-color)'
  };

  const spinnerStyle = {
    width: sizeClass[size],
    height: sizeClass[size],
    border: `3px solid rgba(0, 0, 0, 0.1)`,
    borderTop: `3px solid ${colorClass[color]}`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    margin: '20px auto'
  };

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <div style={spinnerStyle}></div>
      <p style={{ color: 'var(--gray-color)', marginTop: '1rem' }}>
        Loading...
      </p>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default LoadingSpinner;
