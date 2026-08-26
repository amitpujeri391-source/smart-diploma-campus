import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent
} from '../controllers/event.controller.js';

const router = express.Router();

router.post('/', authenticate, authorize('ADMIN'), createEvent);
router.get('/', authenticate, getEvents);
router.put('/:id', authenticate, authorize('ADMIN'), updateEvent);
router.delete('/:id', authenticate, authorize('ADMIN'), deleteEvent);

export default router;
