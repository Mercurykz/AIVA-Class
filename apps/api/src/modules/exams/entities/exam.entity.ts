import type { Exam as PrismaExam } from '@prisma/client';

export type Exam = PrismaExam & {
  course: {
    id: string;
    title: string;
  };
  questionCount: number;
  attemptCount: number;
};

