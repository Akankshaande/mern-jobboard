import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { Link } from 'react-router-dom';

export default function JobsPage(){
  const [jobs,setJobs]=useState([]); const [featured,setFeatured]=useState([]); const [q,setQ]=useState(''); const [type,setType]=useState(''); const [location,setLocation]=useState('');
  useEffect(()=>{ load(); loadFeatured(); }, []);
  const load = async ()=>{ const res = await api.getJobs({ q, type, location, active: 'true' }); setJobs(res.jobs); };
  const loadFeatured = async ()=>{ const res = await api.getJobs({ page:1, limit:4, active:'true' }); setFeatured(res.jobs.slice(0,4)); };
  return (
    <div>
      <div className="hero card">
        <div className="search">
          <h2>Find your next opportunity</h2>
          <div style={{display:'flex', gap:8}}>
            <input placeholder="Job title, keywords, or company" value={q} onChange={e=>setQ(e.target.value)} />
            <input placeholder="Location" value={location} onChange={e=>setLocation(e.target.value)} />
            <select value={type} onChange={e=>setType(e.target.value)}>
              <option value="">Any</option><option>Full-Time</option><option>Part-Time</option><option>Contract</option><option>Internship</option>
            </select>
            <button onClick={load}>Search</button>
          </div>
        </div>
        <aside style={{width:320}}>
          <h4>Featured jobs</h4>
          {featured.map(f=>(
            <div key={f._id} className="card featured" style={{marginBottom:8}}>
              <strong>{f.title}</strong>
              <div className="small">{f.company} • {f.location}</div>
              <div className="small">{f.salaryRange}</div>
            </div>
          ))}
        </aside>
      </div>

      <div className="jobs-grid">
        <div>
          <div className="card">
            <h3>Jobs</h3>
            <div className="job-list">
              {jobs.map(j => (
                <div key={j._id} className="job-item">
                  <h4><Link to={'/job/'+j._id}>{j.title}</Link></h4>
                  <div className="small">{j.company} • {j.location} • {j.type} • {j.salaryRange}</div>
                  <p>{j.description.slice(0,160)}...</p>
                </div>
              ))}
              {jobs.length===0 && <p>No jobs found.</p>}
            </div>
          </div>
        </div>
        <aside className="card">
          <h4>Quick Filters</h4>
          <p className="small">Use search and filters to narrow down jobs.</p>
        </aside>
      </div>
    </div>
  );
}
