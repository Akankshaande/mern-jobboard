import React, { useEffect, useState } from 'react';
import api from '../utils/api';

export default function AdminPanel(){
  const [jobs, setJobs] = useState([]);
  useEffect(()=>{ load(); }, []);
  const load = async ()=>{ const res = await api.getJobs({}); setJobs(res.jobs); };
  const remove = async (id)=>{ if (!confirm('Delete job?')) return; await api.deleteJob(id); load(); };
  const toggleActive = async (id, val)=>{ await api.updateJob(id, { active: val }); load(); };

  return (
    <div>
      <h3>Admin Panel</h3>
      <div className="card">
        <h4>Jobs</h4>
        {jobs.map(j=>(
          <div key={j._id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 0', borderBottom:'1px solid #eee'}}>
            <div>
              <strong>{j.title}</strong> <div className="small">{j.company} • {j.location}</div>
            </div>
            <div>
              <button onClick={()=>toggleActive(j._id, !j.active)}>{j.active ? 'Deactivate' : 'Activate'}</button>
              <button onClick={()=>remove(j._id)} style={{marginLeft:8}}>Delete</button>
              <a style={{marginLeft:8}} href={`/api/applications/job/${j._id}`} target="_blank" rel="noreferrer">View Applications (raw)</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
