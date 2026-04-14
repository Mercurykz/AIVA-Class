export interface Assignment {
  id: number;
  title: string;
  description: string;
  dueDate: string;
}

export interface CreateAssignmentDto {
  title: string;
  description: string;
  dueDate: string;
}
