import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import JobsPage from './components/JobsPage';
import JobDetail from './components/JobDetail';
import PostJob from './components/PostJob';
import AdminPanel from './components/AdminPanel';
import Login from './components/AuthLogin';
import Register from './components/AuthRegister';
import api from './utils/api';

export default function App(){
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) { api.setToken(token); const u = localStorage.getItem('user'); if (u) setUser(JSON.parse(u)); }
  }, []);

  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); api.setToken(null); setUser(null); navigate('/'); }

  return (
    <div>
      <header className="topbar">
        <div className="logo"><Link to="/">JobBoard</Link></div>
        <nav>
          <Link to="/">Jobs</Link>
          {user && user.role==='company' && <Link to="/post">Post Job</Link>}
          {user && user.role==='admin' && <Link to="/admin">Admin</Link>}
          {user ? <>
            <span className="welcome">Hi, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </> : <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>}
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<JobsPage />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/post" element={<PostJob />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/login" element={<Login onLogin={(u,t)=>{setUser(u); localStorage.setItem('token', t); localStorage.setItem('user', JSON.stringify(u)); api.setToken(t);}} />} />
          <Route path="/register" element={<Register onRegister={(u,t)=>{setUser(u); localStorage.setItem('token', t); localStorage.setItem('user', JSON.stringify(u)); api.setToken(t);}} />} />
        </Routes>
      </main>
    </div>
  );
}
