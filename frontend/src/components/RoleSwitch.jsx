import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const RoleSwitch = ({ className }) => {
    const location = useLocation();
    const isPartner = location.pathname.includes('/food-partner');

    return (
        <div className={`role-switch ${className || ''}`} role="tablist" aria-label="Switch role">
            <span className="rs-label">Switch:</span>
            <div className="rs-segment">
                <Link to="/user/register" className={`rs-btn ${!isPartner ? 'active' : ''}`}>User</Link>
                <Link to="/food-partner/register" className={`rs-btn ${isPartner ? 'active' : ''}`}>Food partner</Link>
            </div>
        </div>
    );
};

export default RoleSwitch;
