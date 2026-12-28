import { Module } from '@nestjs/common';
import {
  BrokerModule,
  DatabaseModule,
  LoggerModule,
  RedisModule,
} from './infrastructure';

@Module({
  imports: [LoggerModule, DatabaseModule, RedisModule, BrokerModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
