import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  getEmails,
  getEmailStats
} from '../controllers/email.controller.js';

const router = express.Router();

router.get('/', authenticate, authorize('ADMIN'), getEmails);
router.get('/stats', authenticate, authorize('ADMIN'), getEmailStats);

export default router;
