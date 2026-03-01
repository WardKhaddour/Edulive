import { Module } from '@nestjs/common'
import { AuthModule } from '../auth/auth.module'
import { CourseModule } from '../course/course.module'
import { EnrollmentModule } from '../enrollment/enrollment.module'
import { JwtModule } from '../jwt/jwt.module'
import { LiveLessonModule } from '../live-lesson/live-lesson.module'
import { UserModule } from '../user/user.module'
import { LiveCourseGateway } from './gateways/live-course.gateway'
import { EnrollmentValidationService } from './services/enrollment-management.service'
import { HeartbeatService } from './services/heartbeat.service'
import { RoomManagerService } from './services/room.service'

@Module({
  imports: [
    AuthModule,
    UserModule,
    JwtModule,
    EnrollmentModule,
    LiveLessonModule,
    CourseModule,
  ],
  providers: [
    LiveCourseGateway,

    EnrollmentValidationService,
    HeartbeatService,
    RoomManagerService,
  ],
})
export class LiveCourseModule {}
