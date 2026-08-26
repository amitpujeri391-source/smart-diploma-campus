import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  markAttendance,
  getAttendance,
  editAttendance,
  getStudentAttendance,
  getAttendanceAnalytics
} from '../controllers/attendance.controller.js';

const router = express.Router();

router.post('/', authenticate, authorize('TEACHER'), markAttendance);
router.get('/', authenticate, getAttendance);
router.put('/:id', authenticate, authorize('TEACHER'), editAttendance);
router.get('/student/:studentId', authenticate, getStudentAttendance);
router.get('/analytics/all', authenticate, getAttendanceAnalytics);

export default router;
