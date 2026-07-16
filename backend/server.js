import dns from 'node:dns/promises';
dns.setServers(['1.1.1.1', '8.8.8.8']);

import express from 'express';
import cors from 'cors';
import compression from 'compression';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from './config/db.js';
import Student from './models/Student.js';
import Faculty from './models/Faculty.js';
import Principal from './models/Principal.js';
import HOD from './models/HOD.js';
import Management from './models/Management.js';
import Department from './models/Department.js';
import Announcement from './models/Announcement.js';

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(compression());
app.use(express.json({ limit: '100mb', extended: true }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));

// --- Authentication Routes ---

// Management Login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await Management.findOne({ 
      $or: [
        { email: { $regex: new RegExp(`^${email}$`, 'i') } },
        { username: { $regex: new RegExp(`^${email}$`, 'i') } }
      ]
    });

    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (isMatch) {
        return res.json({ 
          success: true, 
          message: 'Logged in as Administrator', 
          user: { 
            username: user.username, 
            email: user.email, 
            role: user.role || 'Administrator' 
          } 
        });
      }
    }
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Student Login
app.post('/api/auth/student/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const student = await Student.findOne({ email: { $regex: new RegExp(`^${email}$`, 'i') } });

    if (student) {
      // In a real app, use bcrypt. For now, check plain text if not hashed, or bcrypt if hashed.
      // Assuming management creates students with plain passwords for now, or we hash them later.
      const isMatch = student.password === password; 
      // Note: If you hash student passwords in the management dashboard, use:
      // const isMatch = await bcrypt.compare(password, student.password);

      if (isMatch) {
        return res.json({ 
          success: true, 
          message: 'Logged in as Student', 
          user: { 
            id: student._id,
            name: student.name, 
            email: student.email, 
            role: 'Student' 
          } 
        });
      }
    }
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  } catch (error) {
    console.error('Student login error:', error);
    res.status(500).json({ error: 'Server error during student login' });
  }
});

// Student Signup Route
app.post('/api/auth/student/signup', async (req, res) => {
  const { email, password, name } = req.body;
  try {
    const existingStudent = await Student.findOne({ email: { $regex: new RegExp(`^${email}$`, 'i') } });

    if (existingStudent) {
      return res.status(400).json({ success: false, message: 'Student already exists' });
    }

    // In a real app, hash the password. For now, we use plain text to match management-created students.
    const newStudent = new Student({
      email,
      password,
      name,
      roll: 'TEMP-' + Date.now(), // Temporary roll number until assigned by admin
      deptId: new mongoose.Types.ObjectId(), // Placeholder
      year: '1st Year',
      section: 'A'
    });

    await newStudent.save();
    res.status(201).json({ success: true, message: 'Student created successfully' });
  } catch (error) {
    console.error('Student signup error:', error);
    res.status(500).json({ error: 'Server error during student signup' });
  }
});

// Signup Route (Management)
app.post('/api/auth/signup', async (req, res) => {
  const { email, password, username } = req.body;
  try {
    const existingUser = await Management.findOne({ 
      $or: [
        { email: { $regex: new RegExp(`^${email}$`, 'i') } },
        { username: { $regex: new RegExp(`^${username}$`, 'i') } }
      ]
    });

    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new Management({
      email,
      password: hashedPassword,
      username: username || email,
      role: 'Administrator'
    });

    await newUser.save();
    res.status(201).json({ success: true, message: 'User created successfully' });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Server error during signup' });
  }
});

// --- Student Dashboard API (for logged-in student) ---

app.get('/api/student/profile', async (req, res) => {
  // In a real app, get ID from JWT. For now, we expect email in query or header for demo.
  const email = req.headers['x-student-email'] || req.query.email;
  try {
    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/student/marks', async (req, res) => {
  const email = req.headers['x-student-email'] || req.query.email;
  try {
    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student.marks || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/student/attendance', async (req, res) => {
  const email = req.headers['x-student-email'] || req.query.email;
  try {
    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student.attendance || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/student/fees', async (req, res) => {
  const email = req.headers['x-student-email'] || req.query.email;
  try {
    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student.fees || []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Management Dashboard API ---

// Students CRUD
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find().select('-marks -attendance -fees');
    res.json(students.map(s => ({ ...s.toObject(), id: s._id.toString() })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json({ ...student.toObject(), id: student._id.toString() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/students', async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json({ ...newStudent.toObject(), id: newStudent._id.toString() });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    
    const updateData = { ...req.body };
    delete updateData._id;
    delete updateData.id;
    
    Object.assign(student, updateData);
    student.markModified('fees');
    student.markModified('marks');
    student.markModified('attendance');
    
    await student.save();
    res.json({ ...student.toObject(), id: student._id.toString() });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Faculty/HOD/Principal
app.get('/api/faculty', async (req, res) => {
  try {
    const faculty = await Faculty.find().select('-salaryHistory');
    res.json(faculty.map(f => ({ ...f.toObject(), id: f._id.toString() })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/principals', async (req, res) => {
  try {
    const principals = await Principal.find().select('-salaryHistory');
    res.json(principals.map(p => ({ ...p.toObject(), id: p._id.toString() })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/hods', async (req, res) => {
  try {
    const hods = await HOD.find().select('-salaryHistory');
    res.json(hods.map(h => ({ ...h.toObject(), id: h._id.toString() })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/departments', async (req, res) => {
  try {
    const departments = await Department.find();
    res.json(departments.map(d => ({ ...d.toObject(), id: d._id.toString() })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Announcements API ---
app.get('/api/announcements', async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ date: -1 });
    res.json(announcements.map(a => ({ ...a.toObject(), id: a._id.toString() })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/announcements', async (req, res) => {
  try {
    const newAnnouncement = new Announcement(req.body);
    await newAnnouncement.save();
    res.status(201).json({ ...newAnnouncement.toObject(), id: newAnnouncement._id.toString() });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/announcements/:id', async (req, res) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
