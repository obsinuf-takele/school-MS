import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, logout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <i className="fas fa-school"></i>
        School Management System
      </div>
      <div className="navbar-menu">
        <Link to="/dashboard">
          <i className="fas fa-home"></i> Dashboard
        </Link>
        {user.role === 'admin' || user.role === 'teacher' ? (
          <>
            <Link to="/students">
              <i className="fas fa-user-graduate"></i> Students
            </Link>
            <Link to="/teachers">
              <i className="fas fa-chalkboard-teacher"></i> Teachers
            </Link>
            <Link to="/courses">
              <i className="fas fa-book"></i> Courses
            </Link>
            <Link to="/attendance">
              <i className="fas fa-clipboard-check"></i> Attendance
            </Link>
          </>
        ) : (
          <>
            <Link to="/courses">
              <i className="fas fa-book"></i> My Courses
            </Link>
            <Link to="/attendance">
              <i className="fas fa-clipboard-check"></i> My Attendance
            </Link>
          </>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span>Welcome, {user.name}</span>
          <span style={{ padding: '4px 12px', background: 'rgba(255,255,255,0.2)', borderRadius: '12px' }}>
            {user.role}
          </span>
          <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '8px 16px' }}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

