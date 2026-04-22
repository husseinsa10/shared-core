import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { LoggingInterceptor } from './interceptors/logging.interceptor';
import { TransformInterceptor } from './interceptors/transform.interceptor';
import { HttpExceptionFilter } from './filters/http-exception.filter';


@Module({
  imports: [UsersModule],
  controllers: [],
  providers: [
    {
      provide : APP_INTERCEPTOR,
      useClass : LoggingInterceptor,
    },
    {
      provide : APP_INTERCEPTOR,
      useClass : TransformInterceptor
    },
    {
      provide : APP_FILTER,
      useClass : HttpExceptionFilter
    }
  ],
})
export class AppModule {}
