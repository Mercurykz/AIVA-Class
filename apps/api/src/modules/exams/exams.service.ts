import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateExamDto } from './dto/create-exam.dto';
import { Exam } from './entities/exam.entity';

@Injectable()
export class ExamsService {
  constructor(private prisma: PrismaService) {}

  async findAllByCourse(courseId: string, userId: string) {
    return this.prisma.exam.findMany({
      where: { courseId },
      include: {
        course: {
          select: { id: true, title: true },
        },
      },
      orderBy: { availableFrom: 'asc' },
    });
  }

  async create(createExamDto: CreateExamDto, professorId: string) {
    const course = await this.prisma.course.findUnique({
      where: { id: createExamDto.courseId },
    });

    if (!course || course.professorId !== professorId) {
      throw new ForbiddenException('Não autorizado');
    }

    if (new Date(createExamDto.availableFrom) >= new Date(createExamDto.availableUntil)) {
      throw new BadRequestException('Datas inválidas');
    }

    return this.prisma.exam.create({
      data: createExamDto,
      include: {
        course: true,
      },
    });
  }

  async startAttempt(examId: string, studentId: string) {
    const exam = await this.prisma.exam.findUnique({
      where: { id: examId },
      include: { attempts: true },
    });

    if (!exam) throw new NotFoundException();

    if (exam.attempts.length >= exam.attemptLimit) {
      throw new BadRequestException('Limite de tentativas excedido');
    }

    // Verificar janela de tempo
    const now = new Date();
    if (now < new Date(exam.availableFrom) || now > new Date(exam.availableUntil)) {
      throw new BadRequestException('Prova fora do período disponível');
    }

    const attempt = await this.prisma.examAttempt.create({
      data: {
        examId,
        studentId,
        startedAt: now,
        status: 'IN_PROGRESS',
      },
      include: {
        exam: true,
      },
    });

    // Buscar perguntas (shuffle se ativado)
    const questions = await this.prisma.question.findMany({
      where: { examId },
      include: {
        options: true,
      },
      orderBy: { orderIndex: 'asc' },
    });

    if (exam.shuffleQuestions) {
      questions.sort(() => Math.random() - 0.5);
    }

    return { attempt, questions };
  }

  // ... outros métodos (submit, grade, etc.) em fases futuras
}

