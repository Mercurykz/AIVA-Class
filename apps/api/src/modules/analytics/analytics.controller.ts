import { Controller, Get, Param } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('courses/:courseId')
  async courseAnalytics(@Param('courseId') courseId: string) {
    return this.analyticsService.courseAnalytics(courseId);
  }

  @Get('students/:studentId')
async studentAnalytics(@Param('studentId') studentId: string) {
    return this.analyticsService.studentAnalytics(studentId);
  }
}
