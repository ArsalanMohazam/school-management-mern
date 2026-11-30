import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Record from '../models/Record.js';
import Student from '../models/Student.js';
import { protect, allow } from '../middleware/auth.js';
const router = Router();
router.use(protect);
router.get('/', async (req, res, next) => {
  try {
    const { type, limit = 100 } = req.query;
    const filter = type ? { type } : {};
    if (req.user.role === 'student') {
      const student = await Student.findOne({ user: req.user._id });
      filter.student = student?._id || null;
    }
    if (req.user.role === 'parent') {
      const children = await Student.find({ parent: req.user._id }).select('_id');
      filter.student = { $in: children.map(s => s._id) };
    }
    res.json(await Record.find(filter).populate('student', 'name admissionNo className').sort({ createdAt: -1 }).limit(Math.min(Number(limit) || 100, 250)));
  } catch (e) { next(e); }
});
router.post('/', allow('admin','teacher'), [body('type').isIn(['attendance','fee','class','subject','exam','result','assignment','announcement','expense','salary','timetable','material','quiz']), body('title').trim().notEmpty().isLength({ max: 180 })], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: 'Validation failed', errors: errors.array() });
    const record = await Record.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(record);
  } catch (e) { next(e); }
});
router.patch('/:id', allow('admin','teacher'), async (req, res, next) => {
  try {
    const record = await Record.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json(record);
  } catch (e) { next(e); }
});
router.delete('/:id', allow('admin'), async (req, res, next) => {
  try {
    const record = await Record.findByIdAndDelete(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json({ message: 'Record deleted' });
  } catch (e) { next(e); }
});
export default router;
