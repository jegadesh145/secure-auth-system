import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    verifiedUsers: 0,
    unverifiedUsers: 0,
    adminUsers: 0,
    regularUsers: 0,
    recentUsers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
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
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '5px solid #e5e7eb',
          borderTop: '5px solid #3b82f6',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div className="mb-4">
        <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          Admin Dashboard
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Overview of your application statistics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4" style={{ marginBottom: '40px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: '700', color: '#3b82f6' }}>
            {stats.totalUsers}
          </div>
          <div style={{ color: '#6b7280', marginTop: '8px', fontSize: '14px' }}>
            Total Users
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: '700', color: '#10b981' }}>
            {stats.activeUsers}
          </div>
          <div style={{ color: '#6b7280', marginTop: '8px', fontSize: '14px' }}>
            Active Users
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: '700', color: '#f59e0b' }}>
            {stats.verifiedUsers}
          </div>
          <div style={{ color: '#6b7280', marginTop: '8px', fontSize: '14px' }}>
            Verified Users
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: '700', color: '#8b5cf6' }}>
            {stats.recentUsers}
          </div>
          <div style={{ color: '#6b7280', marginTop: '8px', fontSize: '14px' }}>
            New Users (7 days)
          </div>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="grid grid-cols-2" style={{ marginBottom: '40px' }}>
        <div className="card">
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
            User Status
          </h2>
          <div style={{ display: 'grid', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
              <span style={{ color: '#6b7280' }}>Active Users</span>
              <span style={{ fontWeight: '600', color: '#10b981' }}>{stats.activeUsers}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
              <span style={{ color: '#6b7280' }}>Inactive Users</span>
              <span style={{ fontWeight: '600', color: '#ef4444' }}>{stats.inactiveUsers}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0' }}>
              <span style={{ color: '#6b7280' }}>Total</span>
              <span style={{ fontWeight: '600', color: '#111827' }}>{stats.totalUsers}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
            User Roles
          </h2>
          <div style={{ display: 'grid', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
              <span style={{ color: '#6b7280' }}>Regular Users</span>
              <span style={{ fontWeight: '600', color: '#3b82f6' }}>{stats.regularUsers}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
              <span style={{ color: '#6b7280' }}>Admin Users</span>
              <span style={{ fontWeight: '600', color: '#8b5cf6' }}>{stats.adminUsers}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0' }}>
              <span style={{ color: '#6b7280' }}>Verified Users</span>
              <span style={{ fontWeight: '600', color: '#10b981' }}>{stats.verifiedUsers}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#111827' }}>
          Quick Actions
        </h2>
        <div className="grid grid-cols-3" style={{ gap: '16px' }}>
          <Link to="/admin/users" className="card" style={{ 
            textDecoration: 'none', 
            color: 'inherit',
            cursor: 'pointer'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>👥</div>
            <div style={{ fontWeight: '600', color: '#111827', marginBottom: '4px' }}>Manage Users</div>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>
              View, edit, and manage all users
            </div>
          </Link>

          <div className="card" style={{ cursor: 'pointer' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>📊</div>
            <div style={{ fontWeight: '600', color: '#111827', marginBottom: '4px' }}>View Reports</div>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>
              Detailed analytics and reports
            </div>
          </div>

          <div className="card" style={{ cursor: 'pointer' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>⚙️</div>
            <div style={{ fontWeight: '600', color: '#111827', marginBottom: '4px' }}>Settings</div>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>
              Configure system settings
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;