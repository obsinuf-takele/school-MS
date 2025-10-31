import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Teachers = ({ user }) => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const response = await axios.get('/teachers');
      setTeachers(response.data);
    } catch (error) {
      console.error('Error fetching teachers:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>
          <i className="fas fa-chalkboard-teacher"></i> Teachers
        </h1>
        {user.role === 'admin' && (
          <button className="btn btn-primary">
            <i className="fas fa-plus"></i> Add Teacher
          </button>
        )}
      </div>
      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Teacher ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Specialization</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher._id}>
                  <td>{teacher.teacherId}</td>
                  <td>{teacher.user?.name}</td>
                  <td>{teacher.user?.email}</td>
                  <td>{teacher.department}</td>
                  <td>{teacher.specialization || '-'}</td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: '4px 8px' }}>
                      <i className="fas fa-edit"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Teachers;

