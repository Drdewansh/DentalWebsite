import React, { useState } from 'react';
import { Lock, Mail, Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react';
import { api, setAdminToken } from '../../utils/api';

export default function AdminLogin({ onSuccess, onExitAdmin }) {
  const [email, setEmail] = useState('admin@draditisdental.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await api.login(email, password);
      setAdminToken(res.token);
      onSuccess(res.admin);
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please check email and password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="adm-login-page">
      <div className="adm-login-card">
        <button type="button" className="adm-back-site-link" onClick={onExitAdmin}>
          <ArrowLeft size={15} />
          <span>Back to Public Website</span>
        </button>

        <div className="adm-login-brand">
          <img src="/assets/clinic-logo.png" alt="Clinic Logo" className="adm-login-logo" />
          <div className="adm-login-badge">
            <ShieldCheck size={14} />
            <span>Doctor Admin Control Center</span>
          </div>
          <h1>Dr. Aditi&apos;s Clinic CMS</h1>
          <p>
            Log in to manage blogs, festival offers, website pages, treatments, images, and
            patient appointments.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="adm-login-form">
          <div className="adm-field">
            <label className="adm-label">Admin Email</label>
            <div className="adm-input-icon-wrap">
              <Mail size={16} />
              <input
                type="email"
                className="adm-input with-icon"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@draditisdental.com"
                required
              />
            </div>
          </div>

          <div className="adm-field">
            <label className="adm-label">Password</label>
            <div className="adm-input-icon-wrap">
              <Lock size={16} />
              <input
                type={showPassword ? 'text' : 'password'}
                className="adm-input with-icon with-right-btn"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
              />
              <button
                type="button"
                className="adm-eye-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && <div className="adm-error-banner">{error}</div>}

          <button type="submit" className="adm-btn adm-btn-primary adm-btn-full" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign In to Admin Panel'}
          </button>
        </form>

        <div className="adm-login-hint">
          Default starter login (configured in <code>.env</code>):{' '}
          <strong>admin@draditisdental.com</strong> / <strong>AditiDental@2026</strong>
        </div>
      </div>
    </div>
  );
}
