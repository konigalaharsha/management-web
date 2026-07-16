import mongoose from 'mongoose';

const ManagementSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, default: 'Admin' }
}, { collection: 'managements' });

const Management = mongoose.model('Management', ManagementSchema);
export default Management;
