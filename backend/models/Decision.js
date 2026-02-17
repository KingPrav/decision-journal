import mongoose from 'mongoose';

const decisionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    reasoning: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      enum: ['career', 'finance', 'personal', 'health', 'relationships', 'other'],
      default: 'other',
      index: true,
    },
    expectedOutcome: {
      type: String,
      default: '',
    },
    confidence: {
      type: Number,
      required: [true, 'Confidence level is required'],
      min: 0,
      max: 100,
    },
    reviewDate: {
      type: Date,
      default: null,
      index: true,
    },
    actualOutcome: {
      type: String,
      default: null,
    },
    resultStatus: {
      type: String,
      enum: ['pending', 'correct', 'incorrect', 'partial'],
      default: 'pending',
    },
    reflection: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Decision', decisionSchema);
