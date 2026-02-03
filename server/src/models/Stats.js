import mongoose from 'mongoose';

const statsSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true
  },
  value: {
    type: Number,
    default: 0
  },
  label: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

statsSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Stats = mongoose.model('Stats', statsSchema);
export default Stats;
