import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  getDashboardStats,
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  getAnalytics
} from '../controllers/admin.controller.js';

const router = express.Router();

router.get('/dashboard', authenticate, authorize('ADMIN'), getDashboardStats);
router.get('/analytics', authenticate, authorize('ADMIN'), getAnalytics);
router.get('/users', authenticate, authorize('ADMIN'), getUsers);
router.post('/users', authenticate, authorize('ADMIN'), createUser);
router.put('/users/:id', authenticate, authorize('ADMIN'), updateUser);
router.delete('/users/:id', authenticate, authorize('ADMIN'), deleteUser);

export default router;
