import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  roll: { type: String, required: true, unique: true },
  rollNumber: { type: String },
  branch: { type: String },
  deptId: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  year: { type: String, required: true },
  yearBatch: { type: String },
  section: { type: String, required: true },
  phone: { type: String },
  phoneNumber: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  admissionType: { type: String },
  type: { type: String },
  parentDetails: { type: String },
  parentName: { type: String },
  parentNumber: { type: String },
  aadharNumber: { type: String },
  address: { type: String },
  photo: { type: String },
  image: { type: String },
  marks: { type: mongoose.Schema.Types.Mixed, default: {} },
  attendance: { type: mongoose.Schema.Types.Mixed, default: {} },
  fees: { type: mongoose.Schema.Types.Mixed, default: {} },
  // Chairman Dashboard Compatibility
  feeTotal: { type: Number, default: 0 },
  feePaid: { type: Number, default: 0 }
}, { timestamps: true, collection: 'students' });

const Student = mongoose.model('Student', StudentSchema);
export default Student;
