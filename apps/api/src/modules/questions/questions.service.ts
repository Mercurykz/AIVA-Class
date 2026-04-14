import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class QuestionsService {
  constructor(private prisma: PrismaService) {}

  async create(examId: string, data: any, professorId: string) {
    // Verificar se professor owns the exam course
    const exam = await this.prisma.exam.findUnique({
      where: { id: examId },
      include: { course: true },
    });

    if (!exam || exam.course.professorId !== professorId) {
      throw new NotFoundException('Exam não autorizado');
    }

    return this.prisma.question.create({
      data: {
        examId,
        ...data,
        orderIndex: (await this.prisma.question.count({ where: { examId } })) + 1,
      },
      include: {
        options: true,
      },
    });
  }

  async update(id: string, data: any) {
    return this.prisma.question.update({
      where: { id },
      data,
      include: {
        options: true,
      },
    });
  }

  async delete(id: string) {
    return this.prisma.question.delete({
      where: { id },
    });
  }
}
