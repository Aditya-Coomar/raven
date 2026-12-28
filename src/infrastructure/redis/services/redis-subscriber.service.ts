import { Injectable, Logger } from '@nestjs/common';
import type {
  RedisMessageHandler,
  RedisPatternHandler,
} from 'src/common/types';
import { RedisService } from './redis.service';

@Injectable()
export class RedisSubscriberService {
  private readonly client;

  constructor(redis: RedisService) {
    // A subscribed connection cannot run normal Redis commands.
    this.client = redis.client.duplicate();
    this.client.on('error', (error) =>
      Logger.error(error, RedisSubscriberService.name),
    );
  }

  async onModuleInit() {
    await this.client.connect();
  }

  onModuleDestroy() {
    this.client.disconnect();
  }

  subscribe(channel: string) {
    return this.client.subscribe(channel);
  }

  unsubscribe(channel: string) {
    return this.client.unsubscribe(channel);
  }

  psubscribe(pattern: string) {
    return this.client.psubscribe(pattern);
  }

  punsubscribe(pattern: string) {
    return this.client.punsubscribe(pattern);
  }

  onMessage(handler: RedisMessageHandler) {
    this.client.on('message', handler);
    return () => this.client.off('message', handler);
  }

  onPatternMessage(handler: RedisPatternHandler) {
    this.client.on('pmessage', handler);
    return () => this.client.off('pmessage', handler);
  }
}
