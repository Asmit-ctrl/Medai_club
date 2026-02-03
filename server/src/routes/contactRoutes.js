import express from 'express';
import { 
  submitContact,
  getContacts,
  getContact,
  updateContactStatus,
  replyToContact,
  deleteContact 
} from '../controllers/contactController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/roleMiddleware.js';
import { contactValidator, mongoIdValidator } from '../utils/validators.js';

const router = express.Router();

// Public routes
router.post('/', contactValidator, submitContact);

// Admin routes
router.get('/', protect, adminOnly, getContacts);
router.get('/:id', protect, adminOnly, mongoIdValidator, getContact);
router.put('/:id/status', protect, adminOnly, mongoIdValidator, updateContactStatus);
router.put('/:id/reply', protect, adminOnly, mongoIdValidator, replyToContact);
router.delete('/:id', protect, adminOnly, mongoIdValidator, deleteContact);

export default router;
