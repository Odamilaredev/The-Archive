import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

export default function AuthPage() {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        if (!form.name.trim()) throw new Error('Please enter your name.');
        await signup(form.name, form.email, form.password);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page lagoon-bg">
      <div className="auth-visual">
        <div className="auth-visual-inner">
          <img src="/logo.png" alt="The Archive" className="auth-logo" />
          <h1 className="auth-brand">The Archive</h1>
          <p className="auth-tagline">A calm lagoon for curious minds.</p>
          <div className="auth-features">
            {['Interactive Math Tools', '3D Molecular Viewer', 'Curated STEM Articles', 'Practice Problem Sets'].map(f => (
              <div key={f} className="auth-feature-item">
                <span className="auth-feature-dot" />
                {f}
              </div>
            ))}
          </div>
        </div>
        <div className="auth-wave-wrap">
          <div className="auth-wave" />
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-card fade-up">
          <div className="auth-tabs">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError(''); }}>Sign In</button>
            <button className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setError(''); }}>Create Account</button>
          </div>

          <h2 className="auth-title">{mode === 'login' ? 'Welcome back' : 'Join The Archive'}</h2>
          <p className="auth-subtitle">{mode === 'login' ? 'Continue your STEM journey.' : 'Begin exploring science and mathematics.'}</p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handle} className="auth-form">
            {mode === 'signup' && (
              <div className="field-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Ada Lovelace"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
            )}
            <div className="field-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div className="field-group">
              <label>Password</label>
              <input
                type="password"
                placeholder={mode === 'signup' ? 'At least 6 characters' : 'Your password'}
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                minLength={mode === 'signup' ? 6 : 1}
                required
              />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Loading...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className="auth-switch">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <span onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}>
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
