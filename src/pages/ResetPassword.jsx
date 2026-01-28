import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { token } = useParams();
  const navigate = useNavigate();
  const { resetPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await resetPassword(token, password);
      
      if (response.success) {
        setMessage(response.message);
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError(response.message || 'Failed to reset password');
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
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
            Reset Password
          </h2>
          <p style={{ fontSize: '14px', color: '#6b7280' }}>
            Enter your new password
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '18px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600' }}>
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              required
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
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              required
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

          {message && (
            <div
              style={{
                background: '#d1fae5',
                color: '#065f46',
                padding: '12px',
                borderRadius: '12px',
                fontSize: '13px',
                marginBottom: '18px',
                border: '1px solid #a7f3d0'
              }}
            >
              {message}
            </div>
          )}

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
            {loading ? 'Updating...' : 'RESET PASSWORD'}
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
          <Link
            to="/login"
            style={{
              color: '#2563eb',
              fontWeight: '600',
              textDecoration: 'none'
            }}
          >
            Back to Login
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

export default ResetPassword;