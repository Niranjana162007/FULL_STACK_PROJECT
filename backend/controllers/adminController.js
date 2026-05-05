import Complaint from '../models/Complaint.js';
import User from '../models/User.js';

// @desc    Get all complaints (Admin) with search + pagination
// @route   GET /api/admin/complaints
// @access  Private/Admin
export const getAllComplaints = async (req, res) => {
  try {
    const { status, priority, category, search, page = 1, limit = 50 } = req.query;

    const query = {};
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (category) query.category = category;
    if (search) {
      query.$or = [
        { complaintId: { $regex: search, $options: 'i' } },
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await Complaint.countDocuments(query);
    const complaints = await Complaint.find(query)
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    res.json({
      success: true,
      complaints,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update complaint status (Admin)
// @route   PUT /api/admin/complaints/:id/status
// @access  Private/Admin
export const updateComplaintStatus = async (req, res) => {
  try {
    const { status, assignedOfficer, resolutionProofUrl, resolutionProofCaption } = req.body;

    if (status === 'Resolved' && !resolutionProofUrl) {
      return res.status(400).json({ success: false, message: 'Proof of resolution photo is required' });
    }

    const complaint = await Complaint.findOne({ complaintId: req.params.id });
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    complaint.status = status;
    if (assignedOfficer !== undefined) complaint.assignedOfficer = assignedOfficer;

    if (status === 'Resolved') {
      complaint.resolvedAt = new Date();
      complaint.resolutionProof = {
        url: resolutionProofUrl,
        caption: resolutionProofCaption || 'Issue resolved'
      };
    }

    // Update timeline
    const timelineIndex = complaint.timeline.findIndex(t => t.status === status);
    if (timelineIndex !== -1) {
      complaint.timeline[timelineIndex].completed = true;
      complaint.timeline[timelineIndex].date = new Date();
      complaint.timeline[timelineIndex].updatedBy = req.user._id;
    }

    await complaint.save();

    res.json({ success: true, message: 'Status updated successfully', complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update complaint priority (Admin)
// @route   PUT /api/admin/complaints/:id/priority
// @access  Private/Admin
export const updateComplaintPriority = async (req, res) => {
  try {
    const { priority } = req.body;
    const complaint = await Complaint.findOne({ complaintId: req.params.id });
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }
    complaint.priority = priority;
    await complaint.save();
    res.json({ success: true, message: 'Priority updated successfully', complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete complaint (Admin)
// @route   DELETE /api/admin/complaints/:id
// @access  Private/Admin
export const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ complaintId: req.params.id });
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }
    await complaint.deleteOne();
    res.json({ success: true, message: 'Complaint deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/dashboard/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalComplaints,
      pendingComplaints,
      reviewingComplaints,
      inProgressComplaints,
      resolvedComplaints,
      rejectedComplaints,
      highPriorityComplaints,
      totalUsers,
      recentComplaints,
      categoryStats,
      priorityStats,
      monthlyTrend
    ] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: 'Pending' }),
      Complaint.countDocuments({ status: 'Reviewing' }),
      Complaint.countDocuments({ status: 'In Progress' }),
      Complaint.countDocuments({ status: 'Resolved' }),
      Complaint.countDocuments({ status: 'Rejected' }),
      Complaint.countDocuments({ priority: 'High', status: { $ne: 'Resolved' } }),
      User.countDocuments({ role: 'user' }),
      Complaint.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(5),
      Complaint.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $project: { category: '$_id', count: 1, _id: 0 } },
        { $sort: { count: -1 } }
      ]),
      Complaint.aggregate([
        { $group: { _id: '$priority', count: { $sum: 1 } } },
        { $project: { priority: '$_id', count: 1, _id: 0 } }
      ]),
      Complaint.aggregate([
        { $match: { createdAt: { $gte: new Date(Date.now() - 6 * 30 * 24 * 60 * 60 * 1000) } } },
        { $group: { _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } }, count: { $sum: 1 } } },
        { $sort: { '_id.year': 1, '_id.month': 1 } }
      ])
    ]);

    res.json({
      success: true,
      stats: {
        totalComplaints,
        pendingComplaints,
        reviewingComplaints,
        inProgressComplaints,
        resolvedComplaints,
        rejectedComplaints,
        highPriorityComplaints,
        totalUsers,
        recentComplaints,
        categoryStats,
        priorityStats,
        monthlyTrend
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all users (Admin)
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' })
      .select('-password')
      .sort({ createdAt: -1 });

    // Attach complaint count per user
    const usersWithCount = await Promise.all(
      users.map(async (u) => {
        const count = await Complaint.countDocuments({ user: u._id });
        return { ...u.toObject(), complaintCount: count };
      })
    );

    res.json({ success: true, count: users.length, users: usersWithCount });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Toggle user active status (Admin)
// @route   PUT /api/admin/users/:id/toggle
// @access  Private/Admin
export const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}`, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
