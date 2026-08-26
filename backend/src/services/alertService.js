import { prisma } from '../index.js';
import { sendEmail } from '../utils/email.js';

export const checkLowAttendance = async () => {
  try {
    const students = await prisma.student.findMany({
      include: { user: true, attendanceRecords: true }
    });

    for (const student of students) {
      const present = student.attendanceRecords.filter(a => a.status === 'PRESENT').length;
      const total = student.attendanceRecords.length;
      
      if (total > 0) {
        const percentage = (present / total) * 100;
        
        if (percentage < 75) {
          // Send notification to student
          await prisma.notification.create({
            data: {
              userId: student.userId,
              type: 'LOW_ATTENDANCE',
              title: 'Low Attendance Alert',
              message: `Your attendance is ${percentage.toFixed(2)}%. Please attend classes.`
            }
          });

          // Send email to parents
          const parents = await prisma.parentStudent.findMany({
            where: { studentId: student.id },
            include: { parent: { include: { user: true } } }
          });

          for (const link of parents) {
            await sendEmail(
              link.parent.user.email,
              'LOW_ATTENDANCE',
              [student.user.firstName, percentage.toFixed(2)]
            );
          }
        }
      }
    }
  } catch (error) {
    console.error('Error checking attendance:', error);
  }
};

export const checkLowMarks = async () => {
  try {
    const marksList = await prisma.marks.findMany({
      include: {
        student: { include: { user: true } },
        subject: true
      }
    });

    for (const marks of marksList) {
      if (marks.marksObtained < 40) {
        // Send notification
        await prisma.notification.create({
          data: {
            userId: marks.student.userId,
            type: 'LOW_MARKS',
            title: 'Low Marks Alert',
            message: `You scored ${marks.marksObtained} in ${marks.subject.name}`
          }
        });

        // Send email to parents
        const parents = await prisma.parentStudent.findMany({
          where: { studentId: marks.student.id },
          include: { parent: { include: { user: true } } }
        });

        for (const link of parents) {
          await sendEmail(
            link.parent.user.email,
            'LOW_MARKS',
            [marks.student.user.firstName, marks.subject.name, marks.marksObtained]
          );
        }
      }
    }
  } catch (error) {
    console.error('Error checking marks:', error);
  }
};
