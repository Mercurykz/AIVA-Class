import { Controller, Get, Post, Body, Param, UseGuards, Req } from '@nestjs/common';
import { ExamsService } from './exams.service';
import { CreateExamDto } from './dto/create-exam.dto';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@Controller('courses/:courseId/exams')
@UseGuards(JwtAuthGuard)
export class ExamsController {
  constructor(private readonly examsService: ExamsService) {}

  @Get()
  async findAll(@Param('courseId') courseId: string, @Req() req) {
    return this.examsService.findAllByCourse(courseId, req.user.sub);
  }

  @Post()
  @Roles('PROFESSOR', 'ADMIN')
  async create(@Body() createExamDto: CreateExamDto, @Req() req) {
    return this.examsService.create(createExamDto, req.user.sub);
  }

  @Post(':examId/start')
  async startAttempt(@Param('examId') examId: string, @Req() req) {
    return this.examsService.startAttempt(examId, req.user.sub);
  }
}
