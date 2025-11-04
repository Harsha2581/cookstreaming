import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import RoleSwitch from '../components/RoleSwitch';
import '../styles/auth.css';

const FoodPartnerRegister = () => {
  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={(e) => e.preventDefault()}>
        <RoleSwitch />
        <h2 className="auth-title">Partner sign up</h2>
        <p className="auth-sub">Create a food partner account</p>

        <label className="auth-label">Business name
          <input className="auth-input" type="text" placeholder="Tasty Bites" />
        </label>

        <label className="auth-label">Email
          <input className="auth-input" type="email" placeholder="partner@business.com" />
        </label>

        <label className="auth-label">Contact name
          <input className="auth-input" type="text" placeholder="John Smith" />
        </label>

        <label className="auth-label">Phone
          <input className="auth-input" type="tel" placeholder="+1 555 555 5555" />
        </label>

        <label className="auth-label">Address
          <input className="auth-input" type="text" placeholder="123 Main St, City, Country" />
        </label>

        <label className="auth-label">Password
          <input className="auth-input" type="password" placeholder="••••••••" />
        </label>

        <button className="btn">Create partner account</button>

        <div className="auth-footer">
          <div className="auth-links">
            <Link to="/food-partner/login">Already a partner? Sign in</Link>
            <Link to="/user/register">Register as normal user</Link>
          </div>
          <ThemeToggle />
        </div>
      </form>
    </div>
  );
};

export default FoodPartnerRegister;
