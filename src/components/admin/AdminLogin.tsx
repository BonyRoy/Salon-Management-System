import { useState } from 'react';
import type { FormEvent } from 'react';
import { toast } from 'react-toastify';
import { useAdminAuth, wasRememberMeEnabled } from '../../context/AdminAuthContext';
import './AdminLogin.css';

const AdminLogin = () => {
  const { login } = useAdminAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(() => wasRememberMeEnabled());

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = login(username, password, rememberMe);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success(`Welcome, ${username.trim()}!`);
  };

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <p className="admin-login-eyebrow">Kiss My Nails</p>
        <h1 className="admin-login-title">Admin Login</h1>
        <p className="admin-login-hint">Sign in to manage studio operations.</p>

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label className="admin-login-field">
            <span>Username</span>
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              required
            />
          </label>

          <label className="admin-login-field">
            <span>Password</span>
            <div className="admin-login-password-row">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="admin-login-toggle"
                onClick={() => setShowPassword((current) => !current)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>

          <label className="admin-login-remember">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span>Remember me</span>
          </label>

          <button type="submit" className="btn btn-primary admin-login-submit">
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
