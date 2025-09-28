import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import '../styles/auth.css';

const UserRegister = () => {
  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={(e) => e.preventDefault()}>
        <h2 className="auth-title">Create account</h2>
        <p className="auth-sub">Sign up to start watching & sharing food reels</p>

        <label className="auth-label">Full name
          <input className="auth-input" type="text" placeholder="Jane Doe" />
        </label>

        <label className="auth-label">Email
          <input className="auth-input" type="email" placeholder="you@example.com" />
        </label>

        <label className="auth-label">Password
          <input className="auth-input" type="password" placeholder="••••••••" />
        </label>

        <label className="auth-label">Confirm password
          <input className="auth-input" type="password" placeholder="••••••••" />
        </label>

        <button className="btn">Create account</button>

        <div className="auth-footer">
          <div className="auth-links">
            <Link to="/user/login">Already have an account?</Link>
            <Link to="/food-partner/register">Register as food partner</Link>
          </div>
          <ThemeToggle />
        </div>
      </form>
    </div>
  );
};

export default UserRegister;
