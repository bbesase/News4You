import mongoose from 'mongoose';

const savedQuerySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  queryName: {
    type: String,
    required: [true, 'Query name is required'],
    trim: true
  },
  searchTerm: {
    type: String,
    default: ''
  },
  country: {
    type: String,
    default: 'us'
  },
  sortBy: {
    type: String,
    enum: ['publishedAt', 'relevancy', 'popularity'],
    default: 'publishedAt'
  },
  pageSize: {
    type: Number,
    default: 20,
    min: 1,
    max: 100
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

// Update the updatedAt field before saving
savedQuerySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('SavedQuery', savedQuerySchema);
