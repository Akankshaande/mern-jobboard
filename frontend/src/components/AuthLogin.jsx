import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function Login({ onLogin }){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [err,setErr]=useState('');
  const navigate = useNavigate();
  const submit = async (e)=>{ e.preventDefault(); try{ const res = await api.login({ email, password }); api.setToken(res.token); localStorage.setItem('token', res.token); localStorage.setItem('user', JSON.stringify(res.user)); onLogin && onLogin(res.user, res.token); navigate('/'); } catch(e){ setErr(e.response?.data?.error || e.message); } };
  return (
    <div className="card" style={{maxWidth:420, margin:'20px auto'}}>
      <h3>Login</h3>
      {err && <div style={{color:'red'}}>{err}</div>}
      <form onSubmit={submit}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
