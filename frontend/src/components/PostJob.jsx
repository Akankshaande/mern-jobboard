import React, { useState } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function PostJob(){
  const [title,setTitle]=useState(''); const [company,setCompany]=useState(''); const [type,setType]=useState('Full-Time'); const [location,setLocation]=useState('Remote'); const [desc,setDesc]=useState(''); const [tags,setTags]=useState(''); const [salary,setSalary]=useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try{
      await api.createJob({ title, company, type, location, description: desc, tags: tags.split(',').map(t=>t.trim()).filter(Boolean), salaryRange: salary });
      alert('Job posted');
      navigate('/');
    } catch(e){ alert(e.response?.data?.error || e.message); }
  };

  return (
    <div className="card" style={{maxWidth:720, margin:'12px auto'}}>
      <h3>Post a Job</h3>
      <form onSubmit={submit}>
        <input placeholder="Job title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input placeholder="Company" value={company} onChange={e=>setCompany(e.target.value)} />
        <select value={type} onChange={e=>setType(e.target.value)}><option>Full-Time</option><option>Part-Time</option><option>Contract</option><option>Internship</option></select>
        <input placeholder="Location" value={location} onChange={e=>setLocation(e.target.value)} />
        <textarea placeholder="Job description" value={desc} onChange={e=>setDesc(e.target.value)} />
        <input placeholder="Tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} />
        <input placeholder="Salary Range" value={salary} onChange={e=>setSalary(e.target.value)} />
        <button type="submit">Post Job</button>
      </form>
    </div>
  );
}
