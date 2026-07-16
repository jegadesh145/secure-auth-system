import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    verifiedUsers: 0,
  });

  useEffect(() => {
    // For admin users, fetch detailed stats
    if (user?.role === 'admin') {
      fetchAdminStats();
    }
  }, [user]);

  const fetchAdminStats = async () => {
    try {
      const response = await fetch('/api/admin/dashboard', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div className="mb-4">
        <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          Welcome back, {user?.name}!
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Here's what's happening with your account today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3" style={{ marginBottom: '40px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', fontWeight: '700', color: '#3b82f6' }}>
            {user?.role === 'admin' ? stats.totalUsers : '1'}
          </div>
          <div style={{ color: '#6b7280', marginTop: '8px', fontSize: '14px' }}>
            {user?.role === 'admin' ? 'Total Users' : 'Your Account'}
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', fontWeight: '700', color: '#10b981' }}>
            {user?.role === 'admin' ? stats.activeUsers : 'Active'}
          </div>
          <div style={{ color: '#6b7280', marginTop: '8px', fontSize: '14px' }}>
            {user?.role === 'admin' ? 'Active Users' : 'Account Status'}
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', fontWeight: '700', color: '#f59e0b' }}>
            {user?.role === 'admin' ? stats.verifiedUsers : (user?.isVerified ? 'Yes' : 'No')}
          </div>
          <div style={{ color: '#6b7280', marginTop: '8px', fontSize: '14px' }}>
            {user?.role === 'admin' ? 'Verified Users' : 'Email Verified'}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
          Quick Actions
        </h2>
        <div className="grid grid-cols-2" style={{ gap: '16px' }}>
          <Link to="/profile" className="card" style={{ 
            textDecoration: 'none', 
            color: 'inherit',
            transition: 'transform 0.2s',
            cursor: 'pointer'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>👤</div>
            <div style={{ fontWeight: '600', color: '#111827' }}>Update Profile</div>
            <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>
              Edit your profile information
            </div>
          </Link>

          <Link to="/profile" className="card" style={{ 
            textDecoration: 'none', 
            color: 'inherit',
            transition: 'transform 0.2s',
            cursor: 'pointer'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🔒</div>
            <div style={{ fontWeight: '600', color: '#111827' }}>Change Password</div>
            <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>
              Update your password
            </div>
          </Link>

          {user?.role === 'admin' && (
            <Link to="/admin" className="card" style={{ 
              textDecoration: 'none', 
              color: 'inherit',
              transition: 'transform 0.2s',
              cursor: 'pointer'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>⚙️</div>
              <div style={{ fontWeight: '600', color: '#111827' }}>Admin Dashboard</div>
              <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>
                Manage users and settings
              </div>
            </Link>
          )}

          <Link to="/profile" className="card" style={{ 
            textDecoration: 'none', 
            color: 'inherit',
            transition: 'transform 0.2s',
            cursor: 'pointer'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>📊</div>
            <div style={{ fontWeight: '600', color: '#111827' }}>View Profile</div>
            <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>
              See your profile details
            </div>
          </Link>
        </div>
      </div>

      {/* Account Information */}
      <div className="card" style={{ marginTop: '20px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
          Account Information
        </h2>
        <div style={{ display: 'grid', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
            <span style={{ color: '#6b7280' }}>Name</span>
            <span style={{ fontWeight: '500', color: '#111827' }}>{user?.name}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
            <span style={{ color: '#6b7280' }}>Email</span>
            <span style={{ fontWeight: '500', color: '#111827' }}>{user?.email}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
            <span style={{ color: '#6b7280' }}>Role</span>
            <span style={{ fontWeight: '500', color: '#111827', textTransform: 'capitalize' }}>{user?.role}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
            <span style={{ color: '#6b7280' }}>Account Status</span>
            <span style={{ 
              fontWeight: '500', 
              color: user?.isActive ? '#10b981' : '#ef4444',
              textTransform: 'capitalize'
            }}>
              {user?.isActive ? 'Active' : 'Inactive'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0' }}>
            <span style={{ color: '#6b7280' }}>Member Since</span>
            <span style={{ fontWeight: '500', color: '#111827' }}>
              {new Date(user?.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;