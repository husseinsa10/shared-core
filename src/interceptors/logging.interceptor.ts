import {
  CallHandler,
  ExecutionContext,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

export class LoggingInterceptor implements NestInterceptor {
    private readonly logger = new Logger(LoggingInterceptor.name);  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> | Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const url = request.url;
    const method = request.method;
    const startTime = Date.now();
    const controllerName = context.getClass().name;
    const actionName = context.getHandler().name;


    this.logger.log(
        `[Incoming] ${method} ${url} -> [${controllerName}.${actionName}]`,
      );
    return next.handle().pipe(
      tap(() => {
        // this.logger.log(loggerMsg);
        const endTime = Date.now();
        const duration = endTime - startTime;
        const statusCode = response.statusCode;
        this.logger.log(
          `[Completed] ${method} ${url} - with status code ${statusCode} - in ${duration}ms -> [${controllerName}.${actionName}]`,   
        );
      }),
    );
  }
}
