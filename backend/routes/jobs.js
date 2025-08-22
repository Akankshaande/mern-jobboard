const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const auth = require('../utils/authMiddleware');

// create job (company or admin)
router.post('/', auth, async (req, res) => {
  try {
    const { title, company, type, location, description, tags, salaryRange } = req.body;
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    // only company or admin can post
    if (!['company','admin'].includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
    const job = new Job({ title, company, type, location, description, tags, salaryRange, postedBy: req.user.id });
    await job.save();
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// list jobs with filters
router.get('/', async (req, res) => {
  try {
    const { q, type, location, tag, page=1, limit=20, active } = req.query;
    const filter = {};
    if (q) filter.$or = [{ title: { $regex: q, $options:'i' } }, { description: { $regex: q, $options:'i' } }, { company: { $regex: q, $options:'i' } }];
    if (type) filter.type = type;
    if (location) filter.location = location;
    if (tag) filter.tags = tag;
    if (active === 'true') filter.active = true;
    if (active === 'false') filter.active = false;

    const skip = (Math.max(1, parseInt(page)) - 1) * parseInt(limit);
    const jobs = await Job.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit));
    const total = await Job.countDocuments(filter);
    res.json({ jobs, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// get single job
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// admin: update or deactivate
router.put('/:id', auth, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
    const updates = req.body;
    const job = await Job.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// admin delete
router.delete('/:id', auth, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
    await Job.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
