import mongoose from 'mongoose';

const timelineSchema = new mongoose.Schema({
  status:    { type: String, required: true },
  date:      { type: Date, default: null },
  completed: { type: Boolean, default: false },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

const complaintSchema = new mongoose.Schema({
  complaintId: {
    type: String,
    unique: true,
    sparse: true   // allows null during pre-save before it's set
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name:     { type: String, required: [true, 'Name is required'] },
  phone:    { type: String, required: [true, 'Phone is required'] },
  email:    { type: String, required: [true, 'Email is required'] },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Road Maintenance', 'Water Supply', 'Electricity',
      'Sanitation', 'Traffic', 'Drainage',
      'Public Transport', 'Noise Pollution', 'Other'
    ]
  },
  description: { type: String, required: [true, 'Description is required'] },
  location:    { type: String, required: [true, 'Location is required'] },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['Pending', 'Reviewing', 'In Progress', 'Resolved', 'Rejected'],
    default: 'Pending'
  },
  assignedOfficer: { type: String, default: null },
  attachments: [{ url: String, publicId: String, filename: String }],
  timeline: [timelineSchema],
  rating:   { type: Number, min: 1, max: 5, default: null },
  feedback: { type: String, default: null },
  resolutionProof: { url: { type: String, default: null }, caption: { type: String, default: null } },
  estimatedResolution: { type: Date, default: null },
  resolvedAt:          { type: Date, default: null },
  createdAt:           { type: Date, default: Date.now },
  updatedAt:           { type: Date, default: Date.now }
});

// Auto-generate complaintId and initialize timeline
complaintSchema.pre('save', async function (next) {
  try {
    if (!this.complaintId) {
      // Format: CMP + YYYYMMDD + 4-digit random
      const now = new Date();
      const datePart = now.getFullYear().toString() +
        String(now.getMonth() + 1).padStart(2, '0') +
        String(now.getDate()).padStart(2, '0');
      const rand = String(Math.floor(Math.random() * 9000) + 1000);
      this.complaintId = `CMP${datePart}${rand}`;
    }

    if (!this.timeline || this.timeline.length === 0) {
      this.timeline = [
        { status: 'Submitted',   date: new Date(), completed: true  },
        { status: 'Reviewing',   date: null,       completed: false },
        { status: 'In Progress', date: null,       completed: false },
        { status: 'Resolved',    date: null,       completed: false }
      ];
    }

    this.updatedAt = new Date();
    next();
  } catch (err) {
    next(err);
  }
});

const Complaint = mongoose.model('Complaint', complaintSchema);
export default Complaint;
