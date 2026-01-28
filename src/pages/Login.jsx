import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const response = await login(email, password);
      
      if (response.success) {
        navigate('/dashboard');
      } else {
        setError(response.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background: `
          radial-gradient(circle at top left, #60a5fa, transparent 40%),
          radial-gradient(circle at bottom right, #2563eb, transparent 40%),
          linear-gradient(135deg, #020617, #1e3a8a)
        `
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '430px',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(12px)',
          padding: '36px',
          borderRadius: '18px',
          boxShadow: '0 35px 70px rgba(0,0,0,0.35)'
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div
            style={{
              height: '60px',
              width: '60px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #2563eb, #1e40af)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '22px',
              fontWeight: '800',
              margin: '0 auto 14px'
            }}
          >
            GN
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#111827' }}>
            Admin Panel
          </h2>
          <p style={{ fontSize: '14px', color: '#6b7280' }}>
            Secure login for administrators
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '18px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600' }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              style={{
                width: '90%',
                marginTop: '8px',
                padding: '14px',
                borderRadius: '12px',
                border: '1px solid #d1d5db',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ marginBottom: '18px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600' }}>
              Password
            </label>
            <div style={{ position: 'relative', marginTop: '8px' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '90%',
                  padding: '14px',
                  borderRadius: '12px',
                  border: '1px solid #d1d5db',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#2563eb'
                }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </span>
            </div>
          </div>

          {/* Options */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '18px',
              fontSize: '13px'
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <input type="checkbox" />
              Remember me
            </label>
            <Link
              to="/forgot-password"
              style={{
                color: '#2563eb',
                cursor: 'pointer',
                textDecoration: 'none'
              }}
            >
              Forgot password?
            </Link>
          </div>

          {error && (
            <div
              style={{
                background: '#fee2e2',
                color: '#b91c1c',
                padding: '12px',
                borderRadius: '12px',
                fontSize: '13px',
                marginBottom: '18px',
                border: '1px solid #fecaca'
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: '12px',
              border: 'none',
              background: loading ? '#9ca3af' : 'linear-gradient(135deg, #2563eb, #1e40af)',
              color: '#fff',
              fontSize: '15px',
              fontWeight: '800',
              cursor: loading ? 'not-allowed' : 'pointer',
              letterSpacing: '0.5px'
            }}
          >
            {loading ? 'Signing In...' : 'SIGN IN'}
          </button>
        </form>

        {/* Footer */}
        <div
          style={{
            marginTop: '26px',
            textAlign: 'center',
            fontSize: '14px',
            color: '#6b7280'
          }}
        >
          Don't have an account?{' '}
          <Link
            to="/register"
            style={{
              color: '#2563eb',
              fontWeight: '600',
              textDecoration: 'none'
            }}
          >
            Sign Up
          </Link>
        </div>

        <div
          style={{
            marginTop: '16px',
            textAlign: 'center',
            fontSize: '12px',
            color: '#9ca3af'
          }}
        >
          © {new Date().getFullYear()} GetNaukri Admin • All rights reserved
        </div>
      </div>
    </div>
  );
};

export default Login;