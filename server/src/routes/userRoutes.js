import express from 'express';
import { 
  getUsers, 
  getUser, 
  updateUserRole, 
  toggleUserStatus,
  deleteUser 
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/roleMiddleware.js';
import { mongoIdValidator } from '../utils/validators.js';

const router = express.Router();

// All routes require admin access
router.use(protect, adminOnly);

router.get('/', getUsers);
router.get('/:id', mongoIdValidator, getUser);
router.put('/:id/role', mongoIdValidator, updateUserRole);
router.put('/:id/status', mongoIdValidator, toggleUserStatus);
router.delete('/:id', mongoIdValidator, deleteUser);

export default router;
