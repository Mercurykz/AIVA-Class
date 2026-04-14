import type { Assignment as PrismaAssignment } from '@prisma/client';

export type Assignment = PrismaAssignment & {
  course: {
    id: string;
    title: string;
  };
  submissions: {
    id: string;
    studentId: string;
    studentName: string;
    grade?: number;
  }[];
  _count: {
    submissions: number;
  };
};

