import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import RoleSwitch from '../components/RoleSwitch';
import '../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const UserRegister = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Add form submission logic here
    const fullName = e.target.firstName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post('http://localhost:3000/api/auth/user/register', {
      fullName: fullName,
      email,
      password
    }
    )
    console.log(response.data);

    navigate("/")
  };
  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={(e) => e.preventDefault()}>
        <RoleSwitch />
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


        <button className="btn"
          onSubmit={handleSubmit}>Create account</button>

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
