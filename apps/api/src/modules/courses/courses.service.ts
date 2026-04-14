import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { Course } from './entities/course.entity';
import type { Role } from '@prisma/client';
import type { Enrollment } from '@prisma/client';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: string, role: Role): Promise<Course[]> {
    if (role === 'STUDENT') {
      // Alunos veem só cursos matriculados
      return this.prisma.course.findMany({
        where: {
          enrollments: {
            some: {
              studentId: userId,
              status: 'ACTIVE',
            },
          },
        },
        include: {
          professor: {
            select: { id: true, name: true },
          },
          _count: {
            select: {
              enrollments: true,
              assignments: true,
              exams: true,
            },
          },
        },
      });
    }

    // Professors veem todos ou só seus
    return this.prisma.course.findMany({
      where: role === 'PROFESSOR' ? { professorId: userId } : {},
      include: {
        professor: {
          select: { id: true, name: true },
        },
        _count: {
          select: {
            enrollments: true,
            assignments: true,
            exams: true,
          },
        },
      },
    });
  }

  async findOne(id: string, userId: string, role: Role): Promise<Course> {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        professor: {
          select: { id: true, name: true },
        },
        enrollments: {
          include: {
            student: {
              select: { id: true, name: true, email: true },
            },
          },
        },
        _count: {
          select: {
            enrollments: true,
            assignments: true,
            exams: true,
          },
        },
      },
    });

    if (!course) throw new NotFoundException('Curso não encontrado');

    if (role === 'STUDENT' && !course.enrollments.some((e: Enrollment) => e.studentId === userId)) {
      throw new ForbiddenException('Acesso negado ao curso');
    }

    return course;
  }

  async create(createCourseDto: CreateCourseDto, professorId: string): Promise<Course> {
    return this.prisma.course.create({
      data: {
        ...createCourseDto,
        professorId,
      },
      include: {
        professor: {
          select: { id: true, name: true },
        },
        _count: true,
      },
    });
  }

  async update(id: string, data: Partial<CreateCourseDto>): Promise<Course> {
    return this.prisma.course.update({
      where: { id },
      data,
      include: {
        professor: true,
        _count: true,
      },
    });
  }

  async delete(id: string, professorId: string): Promise<Course> {
    const course = await this.prisma.course.findUnique({ where: { id } });
    if (!course || course.professorId !== professorId) {
      throw new ForbiddenException('Não autorizado para deletar este curso');
    }

    return this.prisma.course.delete({ where: { id } });
  }
}
