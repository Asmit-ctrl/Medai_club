import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
  page: {
    type: String,
    enum: ['home', 'about', 'contact', 'events', 'projects', 'team', 'ai-showcase', 'global']
  },
  section: {
    type: String,
    required: true
  },
  key: {
    type: String
  },
  value: {
    type: mongoose.Schema.Types.Mixed
  },
  content: {
    type: mongoose.Schema.Types.Mixed
  },
  type: {
    type: String,
    enum: ['text', 'html', 'json', 'array', 'image', 'number', 'boolean', 'page'],
    default: 'text'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Compound index for quick lookup (make it sparse to allow null values)
contentSchema.index({ page: 1, section: 1, key: 1 }, { unique: true, sparse: true });
contentSchema.index({ section: 1 });

contentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Content = mongoose.model('Content', contentSchema);
export default Content;
