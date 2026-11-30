import 'dotenv/config';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Student from './models/Student.js';
import Record from './models/Record.js';

await connectDB();
await Promise.all([User.deleteMany({}), Student.deleteMany({}), Record.deleteMany({})]);
const users = await User.create([
  { name: 'System Administrator', email: 'admin@school.local', password: 'School@123', role: 'admin' },
  { name: 'Demo Teacher', email: 'teacher@school.local', password: 'School@123', role: 'teacher' },
  { name: 'Demo Student', email: 'student@school.local', password: 'School@123', role: 'student' },
  { name: 'Demo Parent', email: 'parent@school.local', password: 'School@123', role: 'parent' }
]);
const student = await Student.create({ admissionNo: 'ADM-1001', user: users[2]._id, name: 'Demo Student', className: 'Grade 8', section: 'A', rollNo: '08', parent: users[3]._id });
users[3].linkedStudents = [student._id]; await users[3].save();
await Record.create([
  { type: 'attendance', title: 'Daily attendance', student: student._id, className: 'Grade 8', date: new Date(), status: 'present', createdBy: users[1]._id },
  { type: 'fee', title: 'November tuition fee', student: student._id, amount: 5000, status: 'paid', createdBy: users[0]._id },
  { type: 'announcement', title: 'Welcome to the new term', description: 'Classes begin Monday. Please check your timetable.', createdBy: users[0]._id },
  { type: 'subject', title: 'Mathematics', className: 'Grade 8', createdBy: users[0]._id },
  { type: 'class', title: 'Grade 8 - Section A', createdBy: users[0]._id }
]);
console.log('Seed complete. Demo password: School@123');
process.exit(0);
