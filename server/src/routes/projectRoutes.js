import express from 'express';
import { 
  getProjects, 
  getProject, 
  createProject, 
  updateProject, 
  deleteProject,
  toggleFeatured 
} from '../controllers/projectController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly, memberOrAdmin } from '../middleware/roleMiddleware.js';
import { projectValidator, mongoIdValidator } from '../utils/validators.js';

const router = express.Router();

// Public routes
router.get('/', getProjects);
router.get('/:id', mongoIdValidator, getProject);

// Member & Admin routes
router.post('/', protect, memberOrAdmin, projectValidator, createProject);
router.put('/:id', protect, memberOrAdmin, mongoIdValidator, updateProject);

// Admin only routes
router.delete('/:id', protect, adminOnly, mongoIdValidator, deleteProject);
router.put('/:id/featured', protect, adminOnly, mongoIdValidator, toggleFeatured);

export default router;
