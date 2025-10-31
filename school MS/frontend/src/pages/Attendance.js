import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Attendance = ({ user }) => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await axios.get('/attendance');
      setAttendance(response.data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return '#28a745';
      case 'absent':
        return '#dc3545';
      case 'late':
        return '#ffc107';
      case 'excused':
        return '#17a2b8';
      default:
        return '#666';
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>
          <i className="fas fa-clipboard-check"></i> Attendance
        </h1>
        {(user.role === 'teacher' || user.role === 'admin') && (
          <button className="btn btn-primary">
            <i className="fas fa-plus"></i> Mark Attendance
          </button>
        )}
      </div>
      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Student</th>
                <th>Course</th>
                <th>Status</th>
                <th>Remarks</th>
                {(user.role === 'teacher' || user.role === 'admin') && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {attendance.map((record) => (
                <tr key={record._id}>
                  <td>{new Date(record.date).toLocaleDateString()}</td>
                  <td>
                    {record.student?.user?.name} ({record.student?.studentId})
                  </td>
                  <td>
                    {record.course?.courseCode} - {record.course?.courseName}
                  </td>
                  <td>
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: '12px',
                        backgroundColor: getStatusColor(record.status),
                        color: 'white',
                        fontWeight: '500'
                      }}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td>{record.remarks || '-'}</td>
                  {(user.role === 'teacher' || user.role === 'admin') && (
                    <td>
                      <button className="btn btn-secondary" style={{ padding: '4px 8px' }}>
                        <i className="fas fa-edit"></i>
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;

