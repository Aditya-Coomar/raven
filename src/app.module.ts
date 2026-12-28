import { Module } from '@nestjs/common';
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
  providers: [],
})
export class AppModule {}
