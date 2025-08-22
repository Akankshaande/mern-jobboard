import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';

export default function JobDetail(){
  const { id } = useParams();
  const [job,setJob] = useState(null);
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [cover,setCover]=useState(''); const fileRef = useRef();

  useEffect(()=>{ load(); }, []);
  const load = async ()=>{ const res = await api.getJob(id); setJob(res); };

  const apply = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('name', name);
    fd.append('email', email);
    fd.append('coverLetter', cover);
    const file = fileRef.current.files[0];
    if (!file) return alert('Attach resume (PDF)');
    fd.append('resume', file);
    await api.apply(id, fd);
    alert('Application submitted');
    fileRef.current.value='';
    setName(''); setEmail(''); setCover('');
  };

  if (!job) return <div>Loading...</div>;
  return (
    <div>
      <div className="card">
        <h2>{job.title}</h2>
        <div className="small">{job.company} • {job.location} • {job.type}</div>
        <div className="small">Salary: {job.salaryRange}</div>
        <p style={{marginTop:12}}>{job.description}</p>
      </div>

      <div className="card" style={{maxWidth:640, marginTop:12}}>
        <h3>Apply for this job</h3>
        <form onSubmit={apply}>
          <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <textarea placeholder="Cover letter (optional)" value={cover} onChange={e=>setCover(e.target.value)} />
          <input type="file" ref={fileRef} accept=".pdf,.doc,.docx" />
          <button type="submit">Submit Application</button>
        </form>
      </div>
    </div>
  );
}
