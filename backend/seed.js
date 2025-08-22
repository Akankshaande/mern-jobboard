// Seed script to create sample users and jobs
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
dotenv.config();
const User = require('./models/User');
const Job = require('./models/Job');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/jobboard';

async function seed(){
  await mongoose.connect(MONGO, { useNewUrlParser:true, useUnifiedTopology:true });
  console.log('Connected to mongo for seeding');

  // clear existing
  await User.deleteMany({});
  await Job.deleteMany({});

  const adminPass = await bcrypt.hash('admin123', 10);
  const companyPass = await bcrypt.hash('company123', 10);
  const userPass = await bcrypt.hash('user123', 10);

  const admin = await User.create({ name:'Admin', email:'admin@demo.com', passwordHash: adminPass, role:'admin' });
  const company = await User.create({ name:'Acme Corp', email:'hr@acme.com', passwordHash: companyPass, role:'company' });
  const user = await User.create({ name:'John Doe', email:'john@demo.com', passwordHash: userPass, role:'user' });

  const sampleJobs = [
    { title:'Frontend Engineer', company:'Acme Corp', type:'Full-Time', location:'Bengaluru, India', description:'Build beautiful UI with React. Strong HTML/CSS skills required.', tags:['React','Frontend','JavaScript'], postedBy: company._id, salaryRange:'₹8L-12L' },
    { title:'Backend Engineer (Node.js)', company:'Acme Corp', type:'Full-Time', location:'Remote', description:'Work on scalable APIs using Node.js and MongoDB.', tags:['Node','Backend','MongoDB'], postedBy: company._id, salaryRange:'₹10L-18L' },
    { title:'Data Analyst Intern', company:'DataSolve', type:'Internship', location:'Hyderabad, India', description:'Assist analytics team with dashboards and SQL.', tags:['SQL','Excel','Internship'], postedBy: company._id, salaryRange:'Stipend' },
    { title:'Fullstack Developer', company:'InnovateX', type:'Contract', location:'Mumbai, India', description:'Contract role for building MVP with React and Node.', tags:['Fullstack','React','Node'], postedBy: company._id, salaryRange:'₹15K/month' }
  ];

  for(const j of sampleJobs){
    await Job.create(j);
  }

  console.log('Seeding done. Accounts:');
  console.log('Admin -> email: admin@demo.com password: admin123');
  console.log('Company -> email: hr@acme.com password: company123');
  console.log('User -> email: john@demo.com password: user123');
  process.exit(0);
}

seed().catch(e=>{ console.error(e); process.exit(1); });
