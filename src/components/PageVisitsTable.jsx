import React from 'react';

const PageVisitsTable = ({ data }) => {
  return (
    <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginBottom: '20px' }}>Page Visits</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #eee', textAlign: 'left' }}>
            <th style={{ padding: '12px' }}>Page</th>
            <th style={{ padding: '12px' }}>Visits</th>

            <th style={{ padding: '12px' }}>Bounce Rate</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #f5f5f5' }}>
              <td style={{ padding: '12px' }}>
                <a
                  href={row.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#0066cc', textDecoration: 'none', fontWeight: '500' }}
                  onMouseOver={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseOut={(e) => e.target.style.textDecoration = 'none'}
                >
                  {row.page}
                </a>
              </td>
              <td style={{ padding: '12px' }}>{row.visits}</td>

              <td style={{ padding: '12px' }}>{row.bounce}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ); 
};

export default PageVisitsTable;
