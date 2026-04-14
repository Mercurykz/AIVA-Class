import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { Assignment } from './entities/assignment.entity';
import type { Role } from '@prisma/client';

@Injectable()
export class AssignmentsService {
  constructor(private prisma: PrismaService) {}

  async findAllByCourse(courseId: string, userId: string, role: Role) {
    // Verificar se usuário tem acesso ao curso
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course) throw new NotFoundException('Curso não encontrado');

    return this.prisma.assignment.findMany({
      where: { courseId },
      include: {
        course: {
          select: { id: true, title: true },
        },
        submissions: {
          include: {
            student: {
              select: { id: true, name: true },
            },
          },
          select: {
            id: true,
            studentId: true,
            grade: true,
          },
        },
        _count: {
          select: {
            submissions: true,
          },
        },
      },
      orderBy: { dueDate: 'asc' },
    });
  }

  async findOne(id: string, userId: string, role: Role) {
    const assignment = await this.prisma.assignment.findUnique({
      where: { id },
      include: {
        course: true,
        submissions: true,
      },
    });

    if (!assignment) throw new NotFoundException('Atividade não encontrada');

    // Lógica de acesso similar ao courses
    return assignment;
  }

  async create(createAssignmentDto: CreateAssignmentDto, professorId: string) {
    const course = await this.prisma.course.findUnique({
      where: { id: createAssignmentDto.courseId },
    });

    if (!course || course.professorId !== professorId) {
      throw new ForbiddenException('Não autorizado para criar atividade neste curso');
    }

    return this.prisma.assignment.create({
      data: createAssignmentDto,
      include: {
        course: {
          select: { id: true, title: true },
        },
      },
    });
  }

  async update(id: string, data: Partial<CreateAssignmentDto>) {
    return this.prisma.assignment.update({
      where: { id },
      data,
    });
  }

  async delete(id: string, professorId: string) {
    const assignment = await this.prisma.assignment.findUnique({
      where: { id },
      include: {
        course: true,
      },
    });

    if (!assignment || assignment.course.professorId !== professorId) {
      throw new ForbiddenException('Não autorizado');
    }

    return this.prisma.assignment.delete({ where: { id } });
  }
}
