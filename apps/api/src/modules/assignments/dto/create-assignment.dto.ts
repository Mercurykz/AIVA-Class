export class CreateAssignmentDto {
  title!: string;
  description?: string;
  dueDate!: string;
  courseId!: string;
  maxScore!: number;
  allowLateSubmission!: boolean;
}
