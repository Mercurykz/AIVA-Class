import { Controller, Post, Param, Req, UseGuards } from '@nestjs/common';
import { EnrollmentsService } from './enrollments.service';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';

@Controller('courses/:courseId/enroll')
@UseGuards(JwtAuthGuard)
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Post()
  async enroll(@Param('courseId') courseId: string, @Req() req) {
    return this.enrollmentsService.enroll(courseId, req.user.sub);
  }
}
