import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide project title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide project description']
  },
  shortDescription: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ''
  },
  images: [{
    type: String
  }],
  tags: [{
    type: String,
    trim: true
  }],
  technologies: [{
    type: String,
    trim: true
  }],
  githubLink: {
    type: String,
    default: ''
  },
  demoLink: {
    type: String,
    default: ''
  },
  documentationLink: {
    type: String,
    default: ''
  },
  teamMembers: [{
    name: String,
    role: String
  }],
  status: {
    type: String,
    enum: ['planning', 'in-progress', 'completed', 'on-hold'],
    default: 'in-progress'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

projectSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for tag filtering
projectSchema.index({ tags: 1 });

const Project = mongoose.model('Project', projectSchema);
export default Project;
