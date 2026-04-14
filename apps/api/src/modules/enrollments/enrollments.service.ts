import { Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class EnrollmentsService {
  constructor(private prisma: PrismaService) {}

  async enroll(courseId: string, studentId: string) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course) {
      throw new BadRequestException('Curso não encontrado');
    }

    // Verificar se já matriculado
    const existing = await this.prisma.enrollment.findFirst({
      where: {
        courseId,
        studentId,
      },
    });

    if (existing) {
      throw new BadRequestException('Já matriculado neste curso');
    }

    return this.prisma.enrollment.create({
      data: {
        courseId,
        studentId,
        status: 'ACTIVE',
      },
      include: {
        course: {
          select: { id: true, title: true },
        },
        student: {
          select: { id: true, name: true },
        },
      },
    });
  }

  async getCourseStudents(courseId: string) {
    return this.prisma.enrollment.findMany({
      where: { courseId, status: 'ACTIVE' },
      include: {
        student: {
          select: { id: true, name: true, email: true },
        },
      },
    });
  }

  async dropEnrollment(courseId: string, studentId: string) {
    return this.prisma.enrollment.updateMany({
      where: {
        courseId,
        studentId,
      },
      data: {
        status: 'DROPPED',
      },
    });
  }
}
