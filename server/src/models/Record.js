import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['attendance','fee','class','subject','exam','result','assignment','announcement','expense','salary','timetable','material','quiz'] },
  title: { type: String, required: true, trim: true, maxlength: 180 },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  className: String,
  date: Date,
  status: String,
  amount: Number,
  description: { type: String, maxlength: 5000 },
  data: { type: mongoose.Schema.Types.Mixed, default: {} },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
schema.index({ type: 1, createdAt: -1 });
schema.index({ type: 1, student: 1, date: -1 });
export default mongoose.model('Record', schema);
