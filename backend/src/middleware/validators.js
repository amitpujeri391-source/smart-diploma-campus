import { prisma } from '../index.js';

export const validateUserExists = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    req.targetUser = user;
    next();
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const validateStudentExists = async (req, res, next) => {
  try {
    const student = await prisma.student.findUnique({
      where: { id: req.params.studentId },
      include: { user: true }
    });

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    req.student = student;
    next();
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
