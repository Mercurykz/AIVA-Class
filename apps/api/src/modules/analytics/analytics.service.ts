import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async courseAnalytics(courseId: string) {
    const stats = await this.prisma.$transaction([
      this.prisma.submission.count({ where: { assignment: { courseId } } }),
      this.prisma.examAttempt.count({ where: { exam: { courseId } } }),
      this.prisma.gradebookEntry.aggregate({
        where: { courseId },
        _avg: { score: true },
        _count: true,
      }),
    ]);

    return {
      courseId,
      submissions: stats[0],
      examAttempts: stats[1],
      gradesAvg: stats[2]._avg?.score,
      gradesCount: stats[2]._count,
    };
  }

  async studentAnalytics(studentId: string) {
    const enrollments = await this.prisma.enrollment.findMany({
      where: { studentId },
      include: {
        course: {
          include: {
            gradebookEntry: {
              where: { studentId },
            },
          },
        },
      },
    });

    return {
      studentId,
      courses: enrollments.map(e => ({
        course: e.course,
        average: e.course.gradebookEntry.reduce((sum, g) => sum + g.score, 0) / e.course.gradebookEntry.length || 0,
      })),
    };
  }
}

