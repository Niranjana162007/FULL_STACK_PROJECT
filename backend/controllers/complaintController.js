import Complaint from '../models/Complaint.js';

// @desc    Create new complaint
// @route   POST /api/complaints
// @access  Private
export const createComplaint = async (req, res) => {
  try {
    const { name, phone, email, category, description, location, priority } = req.body;

    if (!name || !phone || !email || !category || !description || !location) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const complaint = await Complaint.create({
      user: req.user._id,
      name,
      phone,
      email,
      category,
      description,
      location,
      priority: priority || 'Medium'
    });

    res.status(201).json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all complaints for logged-in user
// @route   GET /api/complaints/my-complaints
// @access  Private
export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ success: true, count: complaints.length, complaints });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single complaint by MongoDB _id
// @route   GET /api/complaints/:id
// @access  Private
export const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate('user', 'name email phone');

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    // Check if user owns this complaint or is admin
    if (complaint.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this complaint' });
    }

    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Track complaint by complaintId (public — no auth required)
// @route   GET /api/complaints/track/:complaintId
// @access  Public
export const trackComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      complaintId: req.params.complaintId.trim().toUpperCase()
    }).select('-user');

    // Also try case-insensitive search if exact match fails
    const result = complaint || await Complaint.findOne({
      complaintId: { $regex: new RegExp(`^${req.params.complaintId.trim()}$`, 'i') }
    }).select('-user');

    if (!result) {
      return res.status(404).json({ message: 'Complaint not found. Please check the ID and try again.' });
    }

    res.json({ success: true, complaint: result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit rating for resolved complaint
// @route   PUT /api/complaints/:complaintId/rating
// @access  Private
export const submitRating = async (req, res) => {
  try {
    const { rating, feedback } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const complaint = await Complaint.findOne({ complaintId: req.params.complaintId });

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (complaint.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to rate this complaint' });
    }

    if (complaint.status !== 'Resolved') {
      return res.status(400).json({ message: 'Can only rate resolved complaints' });
    }

    if (complaint.rating) {
      return res.status(400).json({ message: 'You have already rated this complaint' });
    }

    complaint.rating = rating;
    complaint.feedback = feedback || null;
    await complaint.save();

    res.json({ success: true, message: 'Rating submitted successfully', complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get public analytics
// @route   GET /api/complaints/analytics/public
// @access  Public
export const getPublicAnalytics = async (req, res) => {
  try {
    const [totalComplaints, resolvedComplaints, highPriorityActive, resolvedWithTime, categoryDistribution, statusDistribution] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: 'Resolved' }),
      Complaint.countDocuments({ priority: 'High', status: { $ne: 'Resolved' } }),
      Complaint.find({ status: 'Resolved', resolvedAt: { $exists: true, $ne: null } }),
      Complaint.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $project: { category: '$_id', count: 1, _id: 0 } },
        { $sort: { count: -1 } }
      ]),
      Complaint.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
        { $project: { status: '$_id', count: 1, _id: 0 } }
      ])
    ]);

    let avgResolutionTime = '0';
    if (resolvedWithTime.length > 0) {
      const totalMs = resolvedWithTime.reduce((acc, c) => acc + (c.resolvedAt - c.createdAt), 0);
      avgResolutionTime = (totalMs / resolvedWithTime.length / (1000 * 60 * 60 * 24)).toFixed(1);
    }

    res.json({
      success: true,
      analytics: {
        totalComplaints,
        resolvedPercentage: totalComplaints > 0 ? Math.round((resolvedComplaints / totalComplaints) * 100) : 0,
        avgResolutionTime: `${avgResolutionTime} days`,
        highPriorityCount: highPriorityActive,
        categoryDistribution,
        statusDistribution
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
