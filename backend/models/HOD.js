import mongoose from 'mongoose';

const HODSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  password: { type: String },
  phone: { type: String },
  designation: { type: String },
  details: { type: String },
  image: { type: String },
  deptId: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  photo: { type: String, default: null },
  position: { type: String, default: 'Head of Department' },
  department: { type: String },
  salaryHistory: [{
    month: String,
    amount: Number,
    status: { type: String, enum: ['Paid', 'Pending'], default: 'Pending' }
  }]
}, { timestamps: true, collection: 'hods' });

const HOD = mongoose.model('HOD', HODSchema);
export default HOD;
