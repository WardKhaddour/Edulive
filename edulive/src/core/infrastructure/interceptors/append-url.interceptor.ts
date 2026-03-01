import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  SetMetadata,
  UseInterceptors,
  applyDecorators,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'

@Injectable()
class AppendUrlInterceptor implements NestInterceptor {
  private fields: string[]
  constructor(
    private readonly envConfigService: EnvConfigService,
    private readonly reflector: Reflector,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    this.fields = this.reflector.get('fields', context.getHandler())

    return next.handle().pipe(map((data: any) => this.appendUrlToFields(data)))
  }

  private appendUrlToFields(item: any, parentKey: string = ''): any {
    if (typeof item === 'string' && this.fields.includes(parentKey)) {
      return this.appendUrl(item)
    }
    if (Array.isArray(item)) {
      return item.map(subItem => this.appendUrlToFields(subItem, parentKey))
    }
    if (typeof item === 'object' && item !== null) {
      return Object.fromEntries(
        Object.entries(item).map(([key, value]) => {
          const fullKey = parentKey ? `${parentKey}.${key}` : key
          return [key, this.appendUrlToFields(value, fullKey)]
        }),
      )
    }
    return item
  }

  private appendUrl(value: string) {
    if (typeof value === 'string') {
      return `${this.envConfigService.filesBaseUrl}/${value}`
    }
    return value
  }
}

export function AppendUrl(...fields: string[]) {
  return applyDecorators(
    SetMetadata('fields', fields),
    UseInterceptors(AppendUrlInterceptor),
  )
}
