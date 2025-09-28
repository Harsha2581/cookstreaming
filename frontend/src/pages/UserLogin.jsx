import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import '../styles/auth.css';

const UserLogin = () => {
  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={(e) => e.preventDefault()}>
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-sub">Log in to continue</p>

        <label className="auth-label">Email
          <input className="auth-input" type="email" placeholder="you@example.com" />
        </label>

        <label className="auth-label">Password
          <input className="auth-input" type="password" placeholder="••••••••" />
        </label>

        <div className="auth-row">
          <label className="checkbox">
            <input type="checkbox" /> Remember me
          </label>
        </div>

        <button className="btn">Sign in</button>

        <div className="auth-footer">
          <div className="auth-links">
            <Link to="/user/register">Register as normal user</Link>
            <Link to="/food-partner/register">Register as food partner</Link>
          </div>
          <ThemeToggle />
        </div>
      </form>
    </div>
  );
};

export default UserLogin;
