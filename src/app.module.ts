import { Module } from '@nestjs/common';
import { DatabaseModule, LoggerModule, RedisModule } from './infrastructure';

@Module({
  imports: [LoggerModule, DatabaseModule, RedisModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
