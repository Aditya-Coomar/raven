import { Global, Module } from '@nestjs/common';
import { logger, LoggerService } from './logger.service';

@Global()
@Module({
  providers: [{ provide: LoggerService, useValue: logger }],
  exports: [LoggerService],
})
export class LoggerModule {}
