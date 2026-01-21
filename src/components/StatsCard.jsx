import React from 'react';

const StatsCard = ({ title, value, icon }) => {
  return (
    <div style={{
      background: 'white',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      minWidth: '200px'
    }}>
      <h3 style={{ margin: '0 0 10px 0', color: '#666', fontSize: '14px' }}>{title}</h3>
      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>{value}</div>
    </div>
  );
};

export default StatsCard;
