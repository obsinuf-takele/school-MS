import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    courses: 0,
    attendance: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [studentsRes, teachersRes, coursesRes, attendanceRes] = await Promise.all([
        axios.get('/students'),
        axios.get('/teachers'),
        axios.get('/courses'),
        axios.get('/attendance')
      ]);

      setStats({
        students: studentsRes.data.length,
        teachers: teachersRes.data.length,
        courses: coursesRes.data.length,
        attendance: attendanceRes.data.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '20px' }}>
        <i className="fas fa-tachometer-alt"></i> Dashboard
      </h1>
      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-card-icon students">
            <i className="fas fa-user-graduate"></i>
          </div>
          <div className="stat-card-content">
            <h3>{stats.students}</h3>
            <p>Total Students</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon teachers">
            <i className="fas fa-chalkboard-teacher"></i>
          </div>
          <div className="stat-card-content">
            <h3>{stats.teachers}</h3>
            <p>Total Teachers</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon courses">
            <i className="fas fa-book"></i>
          </div>
          <div className="stat-card-content">
            <h3>{stats.courses}</h3>
            <p>Total Courses</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon attendance">
            <i className="fas fa-clipboard-check"></i>
          </div>
          <div className="stat-card-content">
            <h3>{stats.attendance}</h3>
            <p>Attendance Records</p>
          </div>
        </div>
      </div>
      <div className="card">
        <h2>Welcome, {user.name}!</h2>
        <p>You are logged in as <strong>{user.role}</strong></p>
        <p>Use the navigation menu above to access different sections of the system.</p>
      </div>
    </div>
  );
};

export default Dashboard;

