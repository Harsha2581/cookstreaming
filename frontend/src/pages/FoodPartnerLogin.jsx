import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import '../styles/auth.css';

const FoodPartnerLogin = () => {
  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={(e) => e.preventDefault()}>
        <h2 className="auth-title">Partner sign in</h2>
        <p className="auth-sub">Access your partner dashboard</p>

        <label className="auth-label">Email
          <input className="auth-input" type="email" placeholder="partner@business.com" />
        </label>

        <label className="auth-label">Password
          <input className="auth-input" type="password" placeholder="••••••••" />
        </label>

        <button className="btn">Sign in</button>

        <div className="auth-footer">
          <div className="auth-links">
            <Link to="/food-partner/register">Register as food partner</Link>
            <Link to="/user/register">Register as normal user</Link>
          </div>
          <ThemeToggle />
        </div>
      </form>
    </div>
  );
};

export default FoodPartnerLogin;
