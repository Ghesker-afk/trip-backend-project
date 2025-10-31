import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  // context -> o context contém os objetos da requisição e da resposta (e o next também)

  // control -> é a execução do route handler

  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url, body, query, params } = request;
    const userAgent = request.get('user-agent') || 'unknown';

    const userId = request.user?.id || 'unauthenticated';

    this.logger.log(`
    [${method} ${url} - User: ${userId} - User-Agent ${userAgent}]
      `);

    const startTime = Date.now();

    // tap -> operador que nos permite performar efeitos colaterais (side effects)
    return next.handle().pipe(
      tap({
        next: (data) => {
          const endTime = Date.now();
          const duration = endTime - startTime;

          this.logger.log(`
            [${method} ${url} - ${duration}ms - Response size - ${JSON.stringify(data)?.length || 0} Bytes]
            `);
        },
        error: (error) => {
          const endTime = Date.now();
          const duration = endTime - startTime;

          this.logger.log(`
            [${method} ${url} - ${duration}ms - [Error: ${error.message}]]
            `);
        },
      }),
    );
  }
}
