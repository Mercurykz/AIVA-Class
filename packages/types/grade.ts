export interface Grade {
  id: number;
  value: number;
  studentId: number;
  assignmentId: number;
}

export interface CreateGradeDto {
  value: number;
  studentId: number;
  assignmentId: number;
}
