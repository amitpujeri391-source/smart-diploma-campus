import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  createAssignment,
  getAssignments,
  updateAssignment,
  deleteAssignment,
  submitAssignment,
  getSubmissions,
  gradeSubmission
} from '../controllers/assignment.controller.js';

const router = express.Router();

router.post('/', authenticate, authorize('TEACHER'), createAssignment);
router.get('/', authenticate, getAssignments);
router.put('/:id', authenticate, authorize('TEACHER'), updateAssignment);
router.delete('/:id', authenticate, authorize('TEACHER'), deleteAssignment);

router.post('/submit/:assignmentId', authenticate, authorize('STUDENT'), submitAssignment);
router.get('/submissions/all', authenticate, getSubmissions);
router.put('/submissions/:submissionId/grade', authenticate, authorize('TEACHER'), gradeSubmission);

export default router;
