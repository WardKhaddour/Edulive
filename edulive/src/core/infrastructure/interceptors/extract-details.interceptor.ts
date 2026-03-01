import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  UseInterceptors,
} from '@nestjs/common'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'
import { Course } from 'src/modules/course/domain/models/course.model'

@Injectable()
class ExtractDetailsInterceptor implements NestInterceptor {
  intercept(_: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(map((data: any) => this.extractDetails(data)))
  }

  private extractDetails(data: Course[] | Course): any {
    if (Array.isArray(data)) {
      return data.map(course => this.extractDetails(course))
    }
    if (typeof data === 'object' && data !== null) {
      const { regularCourseDetails, liveCourseDetails, ...rest } = data
      const details = Object.entries(
        regularCourseDetails || liveCourseDetails || {},
      ).reduce(
        (details, [key, value]) => {
          if (value !== null || value !== undefined) {
            details[key] = value
          }
          return details
        },
        {} as Record<string, any>,
      )

      return {
        ...rest,
        details,
      }
    }
    return data
  }
}

export const ExtractCourseDetails = () =>
  UseInterceptors(ExtractDetailsInterceptor)
