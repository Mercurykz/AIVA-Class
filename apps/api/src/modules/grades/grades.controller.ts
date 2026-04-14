import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { GradesService } from './grades.service';
import { JwtAuthGuard } from '../../../guards/jwt-auth.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import type { Role } from '@prisma/client';

@Controller('grades')
@UseGuards(JwtAuthGuard)
export class GradesController {
  constructor(private readonly gradesService: GradesService) {}

  @Get('courses/:courseId')
  @Roles('PROFESSOR', 'ADMIN' as Role)
  async getCourseGrades(@Param('courseId') courseId: string) {
    return this.gradesService.getCourseGrades(courseId);
  }

  @Get('student/:studentId')
  async getStudentGrades(@Param('studentId') studentId: string) {
    return this.gradesService.getStudentGrades(studentId);
  }
}

