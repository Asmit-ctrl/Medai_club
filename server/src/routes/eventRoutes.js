import express from 'express';
import { 
  getEvents, 
  getEvent, 
  createEvent, 
  updateEvent, 
  deleteEvent,
  toggleFeatured 
} from '../controllers/eventController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly, memberOrAdmin } from '../middleware/roleMiddleware.js';
import { eventValidator, mongoIdValidator } from '../utils/validators.js';

const router = express.Router();

// Public routes
router.get('/', getEvents);
router.get('/:id', mongoIdValidator, getEvent);

// Member & Admin routes
router.post('/', protect, memberOrAdmin, eventValidator, createEvent);
router.put('/:id', protect, memberOrAdmin, mongoIdValidator, updateEvent);

// Admin only routes
router.delete('/:id', protect, adminOnly, mongoIdValidator, deleteEvent);
router.put('/:id/featured', protect, adminOnly, mongoIdValidator, toggleFeatured);

export default router;
