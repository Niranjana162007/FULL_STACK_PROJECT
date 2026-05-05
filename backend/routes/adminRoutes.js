import express from 'express';
import {
  getAllComplaints,
  updateComplaintStatus,
  updateComplaintPriority,
  deleteComplaint,
  getDashboardStats,
  getAllUsers,
  toggleUserStatus
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(admin);

router.get('/complaints', getAllComplaints);
router.put('/complaints/:id/status', updateComplaintStatus);
router.put('/complaints/:id/priority', updateComplaintPriority);
router.delete('/complaints/:id', deleteComplaint);
router.get('/dashboard/stats', getDashboardStats);
router.get('/users', getAllUsers);
router.put('/users/:id/toggle', toggleUserStatus);

export default router;
