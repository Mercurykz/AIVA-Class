export class CreateExamDto {
  title!: string;
  description?: string;
  courseId!: string;
  availableFrom!: string;
  availableUntil!: string;
  durationMinutes!: number;
  attemptLimit!: number;
  shuffleQuestions!: boolean;
  showResultsAfterSubmission!: boolean;
  weight!: number;
}
