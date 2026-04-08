import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalChecks: 0, fakeRatio: 0, realRatio: 0 });
  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard', 'reported', 'users'
  const [reportedNews, setReportedNews] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user.role !== 'ADMIN') {
      alert("Access Denied: You must be an Administrator to view this page.");
      navigate('/');
    } else {
      fetchStats();
    }
  }, [user, navigate]);

  const fetchStats = async () => {
    setStats({
      totalChecks: 1420,
      fakeRatio: 65,
      realRatio: 35
    });
  };

  const fetchReportedNews = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8080/api/admin/reported-news');
      setReportedNews(res.data || []);
    } catch (err) {
      // Mock data fallback
      setReportedNews([
        { id: '1', content: 'Aliens landed in NYC', flagReason: 'Misinformation', flaggedBy: 'user@example.com', flaggedDate: '2026-04-08' },
        { id: '2', content: 'Government conspiracy', flagReason: 'Unverified', flaggedBy: 'checker@example.com', flaggedDate: '2026-04-07' }
      ]);
    }
    setLoading(false);
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8080/api/admin/users');
      setUsers(res.data || []);
    } catch (err) {
      // Mock data fallback
      setUsers([
        { id: '1', email: 'demo@example.com', role: 'USER', registeredDate: '2026-04-01' },
        { id: '2', email: 'analyst@example.com', role: 'ANALYST', registeredDate: '2026-03-15' },
        { id: '3', email: 'admin@example.com', role: 'ADMIN', registeredDate: '2026-03-01' }
      ]);
    }
    setLoading(false);
  };

  const handleViewReportedNews = () => {
    setActiveView('reported');
    fetchReportedNews();
  };

  const handleManageUsers = () => {
    setActiveView('users');
    fetchUsers();
  };

  const handleBack = () => {
    setActiveView('dashboard');
  };

  if (!user || user.role !== 'ADMIN') return null;

  // Dashboard View
  if (activeView === 'dashboard') {
    return (
      <div style={{ width: '100%', maxWidth: '1000px' }}>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Admin Dashboard</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Total News Checks</h3>
            <p style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--text-light)' }}>{stats.totalChecks}</p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Fake vs Real Ratio</h3>
            <div style={{ display: 'flex', height: '2rem', borderRadius: '1rem', overflow: 'hidden', marginTop: '1rem' }}>
              <div style={{ width: `${stats.fakeRatio}%`, background: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                Fake {stats.fakeRatio}%
              </div>
              <div style={{ width: `${stats.realRatio}%`, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                Real {stats.realRatio}%
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ marginTop: '2rem', padding: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>System Management Actions</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>View the full logs of flagged news and manage User Roles (Analysts and standard Users).</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn-primary" onClick={handleViewReportedNews} style={{ background: 'var(--surface)', border: '1px solid var(--primary)'}}>View Reported News</button>
              <button className="btn-primary" onClick={handleManageUsers} style={{ background: 'var(--surface)', border: '1px solid var(--secondary)'}}>Manage Users Directory</button>
          </div>
        </div>
      </div>
    );
  }

  // Reported News View
  if (activeView === 'reported') {
    return (
      <div style={{ width: '100%', maxWidth: '1200px' }}>
        <button className="btn-primary" onClick={handleBack} style={{ marginBottom: '2rem' }}>← Back to Dashboard</button>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Reported News</h1>
        
        {loading && <p style={{ color: 'var(--text-muted)' }}>Loading...</p>}
        
        {reportedNews.length === 0 && !loading && <p style={{ color: 'var(--text-muted)' }}>No reported news.</p>}
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {reportedNews.map((news) => (
            <div key={news.id} className="glass-panel" style={{ padding: '1.5rem' }}>
              <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{news.content}</p>
              <p style={{ color: 'var(--danger)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Reason: {news.flagReason}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Flagged by: {news.flaggedBy} on {news.flaggedDate}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Users Directory View
  if (activeView === 'users') {
    return (
      <div style={{ width: '100%', maxWidth: '1200px' }}>
        <button className="btn-primary" onClick={handleBack} style={{ marginBottom: '2rem' }}>← Back to Dashboard</button>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Users Directory</h1>
        
        {loading && <p style={{ color: 'var(--text-muted)' }}>Loading...</p>}
        
        {users.length === 0 && !loading && <p style={{ color: 'var(--text-muted)' }}>No users found.</p>}
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--primary)' }}>
                <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--primary)' }}>Email</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--primary)' }}>Role</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--primary)' }}>Registered Date</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <td style={{ padding: '1rem', color: 'var(--text-light)' }}>{user.email}</td>
                  <td style={{ padding: '1rem', color: user.role === 'ADMIN' ? 'var(--primary)' : 'var(--text-light)' }}>{user.role}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{user.registeredDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
}

