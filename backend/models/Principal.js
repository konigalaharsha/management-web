import mongoose from 'mongoose';

const PrincipalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  password: { type: String },
  phone: { type: String },
  role: { type: String },
  qual: { type: String },
  desc: { type: String },
  image: { type: String },
  photo: { type: String, default: null },
  position: { type: String, default: 'Principal' },
  salaryHistory: [{
    month: String,
    amount: Number,
    status: { type: String, enum: ['Paid', 'Pending'], default: 'Pending' }
  }]
}, { timestamps: true, collection: 'principals' });

const Principal = mongoose.model('Principal', PrincipalSchema);
export default Principal;
