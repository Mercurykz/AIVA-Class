import type { Course as PrismaCourse } from '@prisma/client';

export type Course = PrismaCourse & {
  professor: {
    id: string;
    name: string;
  };
  _count: {
    enrollments: number;
    assignments: number;
    exams: number;
  };
};

