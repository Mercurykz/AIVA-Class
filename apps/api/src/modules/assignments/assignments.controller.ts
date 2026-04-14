import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards, Req } from '@nestjs/common';
import { AssignmentsService } from './assignments.service';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';
import { RolesGuard } from '../../guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@Controller('courses/:courseId/assignments')
@UseGuards(JwtAuthGuard)
export class AssignmentsController {
  constructor(private readonly assignmentsService: AssignmentsService) {}

  @Get()
  async findAll(@Param('courseId') courseId: string, @Req() req) {
    return this.assignmentsService.findAllByCourse(courseId, req.user.sub, req.user.role);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req) {
    return this.assignmentsService.findOne(id, req.user.sub, req.user.role);
  }

  @Post()
  @Roles('PROFESSOR', 'ADMIN')
  async create(@Body() createAssignmentDto: CreateAssignmentDto, @Req() req) {
    return this.assignmentsService.create(createAssignmentDto, req.user.sub);
  }

  @Patch(':id')
  @Roles('PROFESSOR', 'ADMIN')
  async update(@Param('id') id: string, @Body() data: Partial<CreateAssignmentDto>) {
    return this.assignmentsService.update(id, data);
  }

  @Delete(':id')
  @Roles('PROFESSOR', 'ADMIN')
  async delete(@Param('id') id: string, @Req() req) {
    return this.assignmentsService.delete(id, req.user.sub);
  }
}
