import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WebsiteAnalyticsService from '../services/WebsiteAnalyticsService';

const ApiSettings = () => {
  const [apiKey, setApiKey] = useState('');
  const [connectionStatus, setConnectionStatus] = useState('unknown');
  const [testResult, setTestResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    // Load saved API key
    const savedApiKey = localStorage.getItem('analyticsApiKey');
    if (savedApiKey) {
      setApiKey(savedApiKey);
    }
  }, []);

  const handleSaveApiKey = () => {
    WebsiteAnalyticsService.setApiKey(apiKey);
    setTestResult({
      success: true,
      message: 'API key saved successfully!'
    });
  };

  const handleTestConnection = async () => {
    setLoading(true);
    setTestResult(null);
    
    try {
      const result = await WebsiteAnalyticsService.testConnection();
      setTestResult(result);
      setConnectionStatus(result.success ? 'connected' : 'disconnected');
    } catch (error) {
      setTestResult({
        success: false,
        message: 'Connection test failed',
        error: error.message
      });
      setConnectionStatus('disconnected');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return '#10b981';
      case 'disconnected': return '#ef4444';
      default: return '#9ca3af';
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'connected': return 'Connected';
      case 'disconnected': return 'Disconnected';
      default: return 'Unknown';
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: `
          radial-gradient(circle at top right, #bfdbfe, transparent 40%),
          radial-gradient(circle at bottom left, #93c5fd, transparent 40%),
          linear-gradient(180deg, #f8fafc, #eef2ff)
        `,
        padding: '24px'
      }}
    >
      {/* Header */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto 30px',
          background: '#ffffff',
          padding: '18px 24px',
          borderRadius: '14px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div>
          <h1 style={{ margin: 0, color: '#111827', fontWeight: 800 }}>
            API Settings
          </h1>
          <p style={{ margin: '4px 0 0', color: '#6b7280', fontSize: '14px' }}>
            Configure connection to getnaukri.co website analytics
          </p>
        </div>
        
        <button
          onClick={() => navigate('/dashboard')}
          style={{
            padding: '10px 18px',
            borderRadius: '10px',
            border: 'none',
            background: 'linear-gradient(135deg, #6b7280, #4b5563)',
            color: '#fff',
            cursor: 'pointer',
            fontWeight: 700
          }}
        >
          Back to Dashboard
        </button>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Connection Status Card */}
        <div
          style={{
            background: '#ffffff',
            padding: '24px',
            borderRadius: '14px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
            marginBottom: '24px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h2 style={{ margin: '0 0 8px', color: '#111827', fontSize: '20px' }}>
                Connection Status
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: getStatusColor()
                  }}
                />
                <span style={{ color: getStatusColor(), fontWeight: 600 }}>
                  {getStatusText()}
                </span>
              </div>
            </div>
            
            <button
              onClick={handleTestConnection}
              disabled={loading}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                background: loading ? '#f3f4f6' : '#ffffff',
                color: loading ? '#9ca3af' : '#374151',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              {loading ? (
                <>
                  <div style={{ 
                    width: '16px', 
                    height: '16px', 
                    border: '2px solid #e5e7eb', 
                    borderTop: '2px solid #374151', 
                    borderRadius: '50%', 
                    animation: 'spin 1s linear infinite' 
                  }} />
                  Testing...
                </>
              ) : (
                'Test Connection'
              )}
            </button>
          </div>
          
          {testResult && (
            <div
              style={{
                marginTop: '16px',
                padding: '12px',
                borderRadius: '8px',
                background: testResult.success ? '#d1fae5' : '#fee2e2',
                border: `1px solid ${testResult.success ? '#a7f3d0' : '#fecaca'}`,
                color: testResult.success ? '#065f46' : '#b91c1c'
              }}
            >
              {testResult.message}
              {testResult.error && (
                <div style={{ marginTop: '4px', fontSize: '12px' }}>
                  Error: {testResult.error}
                </div>
              )}
            </div>
          )}
        </div>

        {/* API Key Configuration */}
        <div
          style={{
            background: '#ffffff',
            padding: '24px',
            borderRadius: '14px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
            marginBottom: '24px'
          }}
        >
          <h2 style={{ margin: '0 0 16px', color: '#111827', fontSize: '20px' }}>
            API Configuration
          </h2>
          
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: 600, 
              color: '#374151' 
            }}>
              API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your API key from getnaukri.co"
              style={{
                width: '100%',
                maxWidth: '500px',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                fontSize: '14px',
                outline: 'none'
              }}
            />
            <p style={{ 
              marginTop: '8px', 
              fontSize: '12px', 
              color: '#6b7280',
              maxWidth: '500px'
            }}>
              You can find your API key in your getnaukri.co admin panel under Settings &gt; API Access
            </p>
          </div>
          
          <button
            onClick={handleSaveApiKey}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: 'none',
              background: 'linear-gradient(135deg, #2563eb, #1e40af)',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            Save API Key
          </button>
        </div>

        {/* Instructions */}
        <div
          style={{
            background: '#ffffff',
            padding: '24px',
            borderRadius: '14px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.08)'
          }}
        >
          <h2 style={{ margin: '0 0 16px', color: '#111827', fontSize: '20px' }}>
            Setup Instructions
          </h2>
          
          <ol style={{ 
            paddingLeft: '20px', 
            color: '#374151', 
            lineHeight: '1.6',
            maxWidth: '800px'
          }}>
            <li style={{ marginBottom: '12px' }}>
              <strong>Get API Key:</strong> Log into your getnaukri.co admin panel and navigate to Settings &gt; API Access to generate an API key
            </li>
            <li style={{ marginBottom: '12px' }}>
              <strong>Configure:</strong> Paste your API key in the field above and click "Save API Key"
            </li>
            <li style={{ marginBottom: '12px' }}>
              <strong>Test Connection:</strong> Click "Test Connection" to verify the connection is working
            </li>
            <li style={{ marginBottom: '12px' }}>
              <strong>Monitor Data:</strong> Once connected, your dashboard will show real-time analytics from getnaukri.co
            </li>
          </ol>
          
          <div style={{ 
            marginTop: '20px', 
            padding: '16px', 
            background: '#eff6ff', 
            borderRadius: '8px',
            border: '1px solid #dbeafe'
          }}>
            <h3 style={{ margin: '0 0 8px', color: '#1e40af' }}>Note</h3>
            <p style={{ margin: 0, color: '#374151', fontSize: '14px' }}>
              If you don't have an API key yet, contact your getnaukri.co administrator to enable API access for your account.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default ApiSettings;