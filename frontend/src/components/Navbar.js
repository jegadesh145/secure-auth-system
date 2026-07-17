import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/dashboard" className="navbar-brand">
          AuthSystem
        </Link>

        <ul className="navbar-nav">
          <li>
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/profile" className="nav-link">
              Profile
            </Link>
          </li>
          {user?.role === 'admin' && (
            <li>
              <Link to="/admin" className="nav-link">
                Admin
              </Link>
            </li>
          )}

          {/* User Dropdown */}
          <li className="dropdown">
            <div 
              className="dropdown-toggle"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {user?.profileImage ? (
                <img 
                  src={`${import.meta.env.VITE_API_URL}${user.profileImage}`} 
                  alt="Profile" 
                  className="profile-image"
                />
              ) : (
                <div className="profile-image" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  fontWeight: 'bold'
                }}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
              )}
              <span>{user?.name}</span>
              <span>▼</span>
            </div>

            {dropdownOpen && (
              <div className="dropdown-menu show">
                <div className="dropdown-item">
                  <strong>{user?.name}</strong>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>
                    {user?.email}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                    Role: {user?.role}
                  </div>
                </div>
                <div className="dropdown-divider"></div>
                <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  Profile
                </Link>
                {user?.role === 'admin' && (
                  <Link to="/admin" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    Admin Dashboard
                  </Link>
                )}
                <div className="dropdown-divider"></div>
                <div className="dropdown-item" onClick={handleLogout} style={{ cursor: 'pointer', color: '#ef4444' }}>
                  Logout
                </div>
              </div>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;