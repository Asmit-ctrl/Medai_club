import mongoose from 'mongoose';

const joinRequestSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide your name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide your email'],
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  phone: {
    type: String,
    default: ''
  },
  college: {
    type: String,
    required: [true, 'Please provide your college name']
  },
  course: {
    type: String,
    required: [true, 'Please provide your course']
  },
  year: {
    type: String,
    required: [true, 'Please provide your year']
  },
  interests: [{
    type: String
  }],
  experience: {
    type: String,
    default: ''
  },
  motivation: {
    type: String,
    required: [true, 'Please tell us why you want to join']
  },
  skills: [{
    type: String
  }],
  linkedIn: {
    type: String,
    default: ''
  },
  github: {
    type: String,
    default: ''
  },
  portfolio: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'interviewed'],
    default: 'pending'
  },
  adminNotes: {
    type: String,
    default: ''
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const JoinRequest = mongoose.model('JoinRequest', joinRequestSchema);
export default JoinRequest;
