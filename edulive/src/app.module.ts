import {
  MiddlewareConsumer,
  Module,
  RequestMethod,
  ValidationPipe,
} from '@nestjs/common'
import { APP_PIPE } from '@nestjs/core'

import { graphqlUploadExpress } from 'graphql-upload-minimal'

import { CurrentUserMiddleware } from './core/infrastructure/graphql/middlewares/current-user.middleware'

import { AuthModule } from './modules/auth/auth.module'
import { CartModule } from './modules/cart/cart.module'
import { CategoryModule } from './modules/category/category.module'
import { CourseModule } from './modules/course/course.module'
import { DbModule } from './modules/db/db.module'
import { EnrollmentModule } from './modules/enrollment/enrollment.module'
import { EnvConfigModule } from './modules/env-config/env-config.module'
import { FolderModule } from './modules/folder/folder.module'
import { GraphQLModule } from './modules/graphql/graphql.module'
import { HashModule } from './modules/hash/hash.module'
import { JwtModule } from './modules/jwt/jwt.module'
import { LessonModule } from './modules/lesson/lesson.module'
import { LiveLessonModule } from './modules/live-lesson/live-lesson.module'
import { PaymentModule } from './modules/payment/payment.module'
import { ReportModule } from './modules/report/report.module'
import { ReviewModule } from './modules/review/review.module'
import { ServeStaticModule } from './modules/serve-static/serve-static.module'
import { StorageModule } from './modules/storage/storage.module'
import { SubscriptionModule } from './modules/subscription/subscription.module'
import { UserModule } from './modules/user/user.module'
import { LiveCourseModule } from './modules/live-course/live-course.module'

@Module({
  imports: [
    EnvConfigModule,
    GraphQLModule,
    HashModule,
    JwtModule,
    DbModule,
    StorageModule,
    ServeStaticModule,
    UserModule,
    AuthModule,
    CategoryModule,
    CourseModule,
    FolderModule,
    LessonModule,
    CartModule,
    EnrollmentModule,
    PaymentModule,
    ReportModule,
    ReviewModule,
    SubscriptionModule,
    LiveLessonModule,
    LiveCourseModule,
  ],
  providers: [
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CurrentUserMiddleware)
      .forRoutes({
        path: 'graphql',
        method: RequestMethod.ALL,
      })
      .apply(
        graphqlUploadExpress({
          maxFileSize: 1024 * 1024,
        }),
      )
      .forRoutes('graphql')
  }
}
