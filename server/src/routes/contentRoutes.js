import express from 'express';
import { 
  getAllContent,
  getContentById,
  createContent,
  updateContentById,
  getPageContent,
  updateContent,
  bulkUpdateContent,
  deleteContent,
  getStats,
  updateStat,
  refreshStats,
  getDashboardSummary 
} from '../controllers/contentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public routes
router.get('/stats', getStats);

// Admin routes - must come before parameterized routes
router.get('/admin/dashboard', protect, adminOnly, getDashboardSummary);
router.get('/', protect, adminOnly, getAllContent);
router.post('/', protect, adminOnly, createContent);
router.put('/', protect, adminOnly, updateContent);
router.put('/bulk', protect, adminOnly, bulkUpdateContent);
router.get('/item/:id', protect, adminOnly, getContentById);
router.put('/:id', protect, adminOnly, updateContentById);
router.delete('/:id', protect, adminOnly, deleteContent);

// Stats management
router.put('/stats/:key', protect, adminOnly, updateStat);
router.post('/stats/refresh', protect, adminOnly, refreshStats);

// Page content - this must be last as it's a catch-all param route
router.get('/page/:page', getPageContent);

export default router;
