import React, { useState, useEffect } from 'react';
import { getActiveVisitors } from '../api/analytics';

const ActiveVisitorsCard = () => {
  const [activeData, setActiveData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getActiveVisitors();
        setActiveData(data);
        setError(null);
      } catch (err) {
        setError('Failed to load active visitor data');
        console.error('Error fetching active visitors:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div 
        style={{
          background: '#ffffff',
          padding: '24px',
          borderRadius: '14px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
          minHeight: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            border: '3px solid #e5e7eb', 
            borderTop: '3px solid #2563eb', 
            borderRadius: '50%', 
            animation: 'spin 1s linear infinite',
            margin: '0 auto 12px'
          }} />
          <span style={{ color: '#6b7280', fontSize: '14px' }}>Loading active visitors...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div 
        style={{
          background: '#ffffff',
          padding: '24px',
          borderRadius: '14px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
          minHeight: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            fontSize: '24px', 
            color: '#ef4444', 
            marginBottom: '8px'
          }}>
            ⚠️
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      style={{
        background: '#ffffff',
        padding: '24px',
        borderRadius: '14px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
        minHeight: '300px'
      }}
    >
      <h3 style={{ 
        margin: '0 0 20px', 
        color: '#111827', 
        fontSize: '18px',
        fontWeight: '700',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <span style={{ 
          display: 'inline-block', 
          width: '12px', 
          height: '12px', 
          borderRadius: '50%', 
          backgroundColor: '#10b981',
          boxShadow: '0 0 0 3px rgba(16, 185, 129, 0.3)',
          animation: 'pulse 2s infinite'
        }} />
        Active Visitors
      </h3>

      <div style={{ marginBottom: '24px' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '8px'
        }}>
          <span style={{ color: '#6b7280', fontSize: '14px' }}>Currently Online</span>
          <span style={{ 
            fontSize: '28px', 
            fontWeight: '800', 
            color: '#111827',
            background: 'linear-gradient(135deg, #2563eb, #1e40af)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            {activeData?.current || 0}
          </span>
        </div>
        <p style={{ 
          margin: '0', 
          color: '#9ca3af', 
          fontSize: '12px',
          lineHeight: '1.4'
        }}>
          People actively browsing your website right now
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{ 
          background: '#f8fafc', 
          padding: '12px', 
          borderRadius: '8px',
          borderLeft: '3px solid #2563eb'
        }}>
          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
            Today
          </div>
          <div style={{ fontSize: '16px', fontWeight: '700', color: '#111827' }}>
            {activeData?.today || 0}
          </div>
        </div>
        <div style={{ 
          background: '#f8fafc', 
          padding: '12px', 
          borderRadius: '8px',
          borderLeft: '3px solid #10b981'
        }}>
          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
            Yesterday
          </div>
          <div style={{ fontSize: '16px', fontWeight: '700', color: '#111827' }}>
            {activeData?.yesterday || 0}
          </div>
        </div>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '12px',
        marginBottom: '20px'
      }}>
        <div style={{ 
          background: '#f9fafb', 
          padding: '12px', 
          borderRadius: '8px',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
            Avg. Session
          </div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
            {activeData?.avgSession || '0m 0s'}
          </div>
        </div>
        <div style={{ 
          background: '#f9fafb', 
          padding: '12px', 
          borderRadius: '8px',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>
            Pages/Visit
          </div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
            {activeData?.pagesPerVisit || '0.0'}
          </div>
        </div>
      </div>

      {activeData?.locations && activeData.locations.length > 0 && (
        <div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
            Top Cities
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {activeData.locations.slice(0, 5).map((location, index) => (
              <div
                key={index}
                style={{
                  background: '#f1f5f9',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '500',
                  color: '#475569',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span style={{ 
                  display: 'inline-block', 
                  width: '6px', 
                  height: '6px', 
                  borderRadius: '50%', 
                  backgroundColor: '#2563eb'
                }} />
                {location.city}: {location.visitors}
              </div>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default ActiveVisitorsCard;