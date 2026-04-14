import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards, Req } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';
import { RolesGuard } from '../../guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import type { Role } from '@prisma/client';

@Controller('courses')
@UseGuards(JwtAuthGuard)
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  async findAll(@Req() req) {
    return this.coursesService.findAll(req.user.sub, req.user.role);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req) {
    return this.coursesService.findOne(id, req.user.sub, req.user.role);
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles('PROFESSOR', 'ADMIN')
  async create(@Body() createCourseDto: CreateCourseDto, @Req() req) {
    return this.coursesService.create(createCourseDto, req.user.sub);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('PROFESSOR', 'ADMIN')
  async update(@Param('id') id: string, @Body() data: Partial<CreateCourseDto>, @Req() req) {
    return this.coursesService.update(id, data);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('PROFESSOR', 'ADMIN')
  async delete(@Param('id') id: string, @Req() req) {
    return this.coursesService.delete(id, req.user.sub);
  }
}
