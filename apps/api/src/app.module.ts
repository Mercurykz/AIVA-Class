import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { GuardsModule } from './guards/guards.module';
import { UsersModule } from './modules/users/users.module';
import { CoursesModule } from './modules/courses/courses.module';
import { EnrollmentsModule } from './modules/enrollments/enrollments.module';
import { AssignmentsModule } from './modules/assignments/assignments.module';
import { QuestionsModule } from './modules/questions/questions.module';
import { AnnouncementsModule } from './modules/announcements/announcements.module';
import { CalendarModule } from './modules/calendar/calendar.module';

import { GradesModule } from './modules/grades/grades.module';
// ... outros quando criados

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    GuardsModule,
    UsersModule,
    CoursesModule,
    EnrollmentsModule,
    AssignmentsModule,
    QuestionsModule,
    AnnouncementsModule,
    CalendarModule,
    ExamsModule,
    GradesModule,
  ],
})
export class AppModule {}
