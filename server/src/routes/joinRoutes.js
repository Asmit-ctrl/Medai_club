import express from 'express';
import { 
  submitJoinRequest,
  getJoinRequests,
  getJoinRequest,
  updateJoinRequestStatus,
  deleteJoinRequest 
} from '../controllers/joinRequestController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/roleMiddleware.js';
import { joinRequestValidator, mongoIdValidator } from '../utils/validators.js';

const router = express.Router();

// Public routes
router.post('/', joinRequestValidator, submitJoinRequest);

// Admin routes
router.get('/', protect, adminOnly, getJoinRequests);
router.get('/:id', protect, adminOnly, mongoIdValidator, getJoinRequest);
router.put('/:id/status', protect, adminOnly, mongoIdValidator, updateJoinRequestStatus);
router.delete('/:id', protect, adminOnly, mongoIdValidator, deleteJoinRequest);

export default router;
