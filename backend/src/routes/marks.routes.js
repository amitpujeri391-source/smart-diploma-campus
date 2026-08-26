import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  recordMarks,
  getMarks,
  updateMarks,
  getStudentMarks
} from '../controllers/marks.controller.js';

const router = express.Router();

router.post('/', authenticate, authorize('TEACHER'), recordMarks);
router.get('/', authenticate, getMarks);
router.put('/:id', authenticate, authorize('TEACHER'), updateMarks);
router.get('/student/:studentId', authenticate, getStudentMarks);

export default router;
