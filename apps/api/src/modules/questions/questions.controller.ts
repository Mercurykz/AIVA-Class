import { Controller, Post, Patch, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { QuestionsService } from './questions.service';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@Controller('exams/:examId/questions')
@UseGuards(JwtAuthGuard)
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Post()
  @Roles('PROFESSOR', 'ADMIN')
  async create(@Param('examId') examId: string, @Body() body: any, @Req() req) {
    return this.questionsService.create(examId, body, req.user.sub);
  }

  @Patch(':questionId')
  @Roles('PROFESSOR', 'ADMIN')
  async update(@Param('examId') examId: string, @Param('questionId') questionId: string, @Body() body: any) {
    return this.questionsService.update(questionId, body);
  }

  @Delete(':questionId')
  @Roles('PROFESSOR', 'ADMIN')
  async delete(@Param('examId') examId: string, @Param('questionId') questionId: string) {
    return this.questionsService.delete(questionId);
  }
}
