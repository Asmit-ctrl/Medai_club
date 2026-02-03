import express from 'express';
import { 
  getTeamMembers, 
  getTeamMember, 
  createTeamMember, 
  updateTeamMember, 
  deleteTeamMember,
  reorderTeamMembers 
} from '../controllers/teamController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/roleMiddleware.js';
import { teamMemberValidator, mongoIdValidator } from '../utils/validators.js';

const router = express.Router();

// Public routes
router.get('/', getTeamMembers);
router.get('/:id', mongoIdValidator, getTeamMember);

// Admin routes
router.post('/', protect, adminOnly, teamMemberValidator, createTeamMember);
router.put('/reorder', protect, adminOnly, reorderTeamMembers);
router.put('/:id', protect, adminOnly, mongoIdValidator, updateTeamMember);
router.delete('/:id', protect, adminOnly, mongoIdValidator, deleteTeamMember);

export default router;
