import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Student from '../models/Student.js';
import { protect, allow } from '../middleware/auth.js';
const router = Router();
router.use(protect);
router.get('/', async (req, res, next) => {
  try {
    let filter = {};
    if (req.user.role === 'student') filter.user = req.user._id;
    if (req.user.role === 'parent') filter.parent = req.user._id;
    res.json(await Student.find(filter).populate('parent', 'name email').sort({ name: 1 }));
  } catch (e) { next(e); }
});
router.post('/', allow('admin'), [body('admissionNo').trim().notEmpty(), body('name').trim().notEmpty(), body('className').trim().notEmpty()], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: 'Required fields are missing', errors: errors.array() });
    res.status(201).json(await Student.create(req.body));
  } catch (e) { next(e); }
});
router.patch('/:id', allow('admin'), async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (e) { next(e); }
});
router.delete('/:id', allow('admin'), async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (e) { next(e); }
});
export default router;
