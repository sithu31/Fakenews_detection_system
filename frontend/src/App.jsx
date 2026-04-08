import React, { useContext } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Checker from './pages/Checker';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';
import { AuthContext } from './context/AuthContext';

function Navbar() {
  const { user, logoutAction } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAction();
    navigate('/login');
  };

  return (
    <nav className="nav-header">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h2 className="gradient-text" style={{ margin: 0 }}>Fake News AI</h2>
      </Link>
      <div className="nav-links" style={{ display: 'flex', alignItems: 'center' }}>
        <Link to="/">Detector</Link>
        {user && user.role === 'ADMIN' && <Link to="/admin">Admin Dashboard</Link>}
        
        {user ? (
          <div style={{ marginLeft: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Hi, {user.name}</span>
            <button 
              onClick={handleLogout} 
              style={{ background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)', padding: '0.4rem 1rem', borderRadius: '4px', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" style={{ marginLeft: '2rem', padding: '0.4rem 1rem', background: 'var(--primary)', borderRadius: '4px', color: 'white' }}>Login</Link>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Checker />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
