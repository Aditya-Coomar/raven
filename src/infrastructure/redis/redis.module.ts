import { Module } from '@nestjs/common';
import {RedisService, RedisPublisherService, RedisSubscriberService} from './services';

@Module({
  providers: [RedisService, RedisPublisherService, RedisSubscriberService],
  exports: [RedisService, RedisPublisherService, RedisSubscriberService],
})
export class RedisModule {}
