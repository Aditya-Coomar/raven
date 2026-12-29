import { Module } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { GlobalExceptionFilter } from './common/filters';
import { ResponseInterceptor } from './common/interceptors';
import { RequestLoggingMiddleware } from './common/middlewares';
import { ZodValidationPipe } from './common/pipes';
import {
  BrokerModule,
  DatabaseModule,
  LoggerModule,
  RedisModule,
  StorageModule,
} from './infrastructure';

@Module({
  imports: [
    LoggerModule,
    DatabaseModule,
    RedisModule,
    BrokerModule,
    StorageModule,
  ],
  controllers: [],
  providers: [
    RequestLoggingMiddleware,
    { provide: APP_PIPE, useClass: ZodValidationPipe },
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: ResponseInterceptor },
  ],
})
export class AppModule {}
