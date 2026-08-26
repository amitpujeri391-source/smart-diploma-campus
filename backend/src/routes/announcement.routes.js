import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  createAnnouncement,
  getAnnouncements,
  updateAnnouncement,
  deleteAnnouncement
} from '../controllers/announcement.controller.js';

const router = express.Router();

router.post('/', authenticate, authorize('ADMIN', 'TEACHER'), createAnnouncement);
router.get('/', authenticate, getAnnouncements);
router.put('/:id', authenticate, authorize('ADMIN', 'TEACHER'), updateAnnouncement);
router.delete('/:id', authenticate, authorize('ADMIN', 'TEACHER'), deleteAnnouncement);

export default router;
