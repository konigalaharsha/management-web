import mongoose from 'mongoose';

const SalaryRecordSchema = new mongoose.Schema({
  month: { type: String, required: true },
  amount: { type: Number, default: 0 },
  status: { type: String, enum: ['Paid', 'Pending'], default: 'Pending' }
});

const FacultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  password: { type: String },
  phone: { type: String },
  qualification: { type: String },
  role: { type: String },
  section: { type: String },
  allotYear: { type: String },
  description: { type: String },
  photo: { type: String, default: null },
  photoURL: { type: String },
  deptId: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  department: { type: String }, // For backward compatibility/manual entry
  position: { type: String }, // Maps to role for frontend display
  salaryHistory: [SalaryRecordSchema],
  joinedAt: { type: Date }
}, { timestamps: true, collection: 'faculties' });

const Faculty = mongoose.model('Faculty', FacultySchema);
export default Faculty;
