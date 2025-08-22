const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Application = require('../models/Application');
const Job = require('../models/Job');

const storage = multer.diskStorage({
  destination: function(req, file, cb){
    const dir = path.join(__dirname, '..', 'uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: function(req, file, cb){
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + Math.round(Math.random()*1E9) + ext);
  }
});
const upload = multer({ storage });

// apply to a job with resume upload (public)
router.post('/:jobId/apply', upload.single('resume'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (!req.file) return res.status(400).json({ error: 'Resume required' });
    const { name, email, coverLetter } = req.body;
    const resumeUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    const appDoc = new Application({ job: job._id, applicantName: name, email, resumeUrl, coverLetter });
    await appDoc.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// admin: list applications for a job
router.get('/job/:jobId', async (req, res) => {
  try {
    const apps = await Application.find({ job: req.params.jobId }).sort({ createdAt: -1 });
    res.json({ applications: apps });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
