import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
const instance = axios.create({ baseURL: API_BASE });

export default {
  setToken: (t)=>{ if (t) instance.defaults.headers.common['Authorization'] = 'Bearer ' + t; else delete instance.defaults.headers.common['Authorization']; },
  register: async (payload)=> (await instance.post('/api/auth/register', payload)).data,
  login: async (payload)=> (await instance.post('/api/auth/login', payload)).data,
  createJob: async (payload)=> (await instance.post('/api/jobs', payload)).data,
  getJobs: async (params)=> (await instance.get('/api/jobs', { params })).data,
  getJob: async (id)=> (await instance.get('/api/jobs/'+id)).data,
  updateJob: async (id, payload)=> (await instance.put('/api/jobs/'+id, payload)).data,
  deleteJob: async (id)=> (await instance.delete('/api/jobs/'+id)).data,
  apply: async (jobId, formData)=> (await instance.post('/api/applications/'+jobId+'/apply', formData, { headers: { 'Content-Type': 'multipart/form-data' } })).data
};
