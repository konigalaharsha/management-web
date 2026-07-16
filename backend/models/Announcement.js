import mongoose from 'mongoose';

const AnnouncementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Holiday', 'Program', 'Exam', 'General'],
    default: 'General'
  },
  targetBranches: {
    type: [String],
    default: ['All']
  },
  targetYears: {
    type: [String],
    default: ['All']
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  collection: 'announcements'
});

const Announcement = mongoose.model('Announcement', AnnouncementSchema);
export default Announcement;
