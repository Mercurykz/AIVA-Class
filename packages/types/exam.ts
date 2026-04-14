export interface Exam {
  id: number;
  title: string;
  description: string;
  date: string;
}

export interface CreateExamDto {
  title: string;
  description: string;
  date: string;
}
