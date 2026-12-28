import { Global, Module } from '@nestjs/common';
import {
  RedisPublisherService,
  RedisService,
  RedisSubscriberService,
} from './services';

@Global()
@Module({
  providers: [RedisService, RedisPublisherService, RedisSubscriberService],
  exports: [RedisService, RedisPublisherService, RedisSubscriberService],
})
export class RedisModule {}
