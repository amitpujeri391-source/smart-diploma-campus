import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  createExam,
  getExams,
  updateExam,
  deleteExam,
  createQuestion,
  submitExamResult
} from '../controllers/exam.controller.js';

const router = express.Router();

router.post('/', authenticate, authorize('TEACHER'), createExam);
router.get('/', authenticate, getExams);
router.put('/:id', authenticate, authorize('TEACHER'), updateExam);
router.delete('/:id', authenticate, authorize('TEACHER'), deleteExam);

router.post('/:examId/questions', authenticate, authorize('TEACHER'), createQuestion);
router.post('/:examId/submit', authenticate, authorize('STUDENT'), submitExamResult);

export default router;
