const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  type: { type: String, enum: ['Full-Time','Part-Time','Contract','Internship'], default: 'Full-Time' },
  location: { type: String, default: 'Remote' },
  description: { type: String, default: '' },
  tags: { type: [String], default: [] },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  active: { type: Boolean, default: true },
  salaryRange: { type: String, default: '' }
});

JobSchema.pre('save', function(next){ this.updatedAt = Date.now(); next(); });

module.exports = mongoose.model('Job', JobSchema);
