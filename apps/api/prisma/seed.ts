import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.course.createMany({
    data: [
      { title: 'Matemática Básica', description: 'Curso de matemática para iniciantes.' },
      { title: 'História Geral', description: 'Curso de história mundial.' },
    ],
  });
}

main().finally(() => prisma.$disconnect());
