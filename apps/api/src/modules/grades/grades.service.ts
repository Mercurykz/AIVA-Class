import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class GradesService {
  constructor(private prisma: PrismaService) {}


  async getCourseGrades(courseId: string) {
    const gradebook = await this.prisma.gradebookEntry.groupBy({
      by: ['studentId'],
      where: { courseId },
_avg: {
        score: true,
      },
    });
    
    return {
      courseId,
      students: gradebook,
    };
  }

  async getStudentGrades(studentId: string) {
    const grades = await this.prisma.gradebookEntry.findMany({
      where: { studentId },
      include: {
        course: true,
      },
    });
    return grades;
  }
}

