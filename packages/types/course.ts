export interface Course {
  id: number;
  title: string;
  description: string;
}

export interface CreateCourseDto {
  title: string;
  description: string;
}
