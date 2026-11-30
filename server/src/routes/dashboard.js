import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import Student from '../models/Student.js';
import User from '../models/User.js';
import Record from '../models/Record.js';
const router = Router();
router.get('/', protect, async (req, res, next) => {
  try {
    const [students, teachers, parents, attendance, fees, announcements] = await Promise.all([
      Student.countDocuments({ status: 'active' }),
      User.countDocuments({ role: 'teacher', active: true }),
      User.countDocuments({ role: 'parent', active: true }),
      Record.countDocuments({ type: 'attendance', status: 'present' }),
      Record.aggregate([{ $match: { type: 'fee' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
      Record.find({ type: 'announcement' }).sort({ createdAt: -1 }).limit(5)
    ]);
    res.json({ students, teachers, parents, presentAttendance: attendance, feeCollection: fees[0]?.total || 0, announcements });
  } catch (e) { next(e); }
});
export default router;
