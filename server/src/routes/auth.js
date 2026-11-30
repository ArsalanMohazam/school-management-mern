import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
const router = Router();
const issue = (user) => jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
router.post('/login', [body('email').isEmail().normalizeEmail(), body('password').isLength({ min: 8 })], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: 'Invalid login details', errors: errors.array() });
    const user = await User.findOne({ email: req.body.email }).select('+password');
    if (!user || !await user.comparePassword(req.body.password)) return res.status(401).json({ message: 'Email or password is incorrect' });
    const token = issue(user);
    res.cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 86400000 });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (e) { next(e); }
});
router.post('/logout', (req, res) => { res.clearCookie('token'); res.json({ message: 'Logged out' }); });
router.get('/me', protect, (req, res) => res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } }));
export default router;
