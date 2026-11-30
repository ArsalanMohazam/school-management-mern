import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  admissionNo: { type: String, required: true, unique: true, trim: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true, trim: true },
  className: { type: String, required: true, index: true },
  section: { type: String, default: 'A' },
  rollNo: String,
  parent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  dateOfBirth: Date,
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });
schema.index({ className: 1, section: 1 });
export default mongoose.model('Student', schema);
