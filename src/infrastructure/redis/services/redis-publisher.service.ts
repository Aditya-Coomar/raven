import { Injectable } from '@nestjs/common';
import { RedisService } from './redis.service';

@Injectable()
export class RedisPublisherService {
  constructor(private readonly redis: RedisService) {}

  publish(channel: string, message: string) {
    return this.redis.client.publish(channel, message);
  }
}
