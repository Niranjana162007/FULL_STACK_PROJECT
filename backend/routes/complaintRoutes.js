import express from 'express';
import {
  createComplaint,
  getMyComplaints,
  getComplaintById,
  trackComplaint,
  submitRating,
  getPublicAnalytics
} from '../controllers/complaintController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes (no auth needed)
router.get('/analytics/public', getPublicAnalytics);
router.get('/track/:complaintId', trackComplaint);

// Protected routes
router.post('/', protect, createComplaint);
router.get('/my-complaints', protect, getMyComplaints);
router.get('/:id', protect, getComplaintById);
router.put('/:complaintId/rating', protect, submitRating);

export default router;
