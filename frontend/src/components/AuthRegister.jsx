import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function Register({ onRegister }){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [role,setRole]=useState('user'); const [err,setErr]=useState('');
  const navigate = useNavigate();
  const submit = async (e)=>{ e.preventDefault(); try{ const res = await api.register({ name, email, password, role }); api.setToken(res.token); localStorage.setItem('token', res.token); localStorage.setItem('user', JSON.stringify(res.user)); onRegister && onRegister(res.user, res.token); navigate('/'); } catch(e){ setErr(e.response?.data?.error || e.message); } };
  return (
    <div className="card" style={{maxWidth:500, margin:'20px auto'}}>
      <h3>Register</h3>
      {err && <div style={{color:'red'}}>{err}</div>}
      <form onSubmit={submit}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <label className="small">Sign up as:
          <select value={role} onChange={e=>setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="company">Company</option>
          </select>
        </label>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
