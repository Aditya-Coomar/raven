import { Injectable, Logger } from '@nestjs/common';
import { Redis } from 'ioredis';
import { config } from 'src/config';

@Injectable()
export class RedisService {
  readonly client = new Redis({ ...config.redis, lazyConnect: true });

  constructor() {
    this.client.on('error', (error) => Logger.error(error, RedisService.name));
  }

  async onModuleInit() {
    await this.client.connect();
  }

  onModuleDestroy() {
    this.client.disconnect();
  }

  get(key: string) {
    return this.client.get(key);
  }

  set(key: string, value: string, ttlSeconds?: number) {
    if (ttlSeconds !== undefined) {
      return this.client.set(key, value, 'EX', ttlSeconds);
    }
    return this.client.set(key, value);
  }

  del(...keys: [string, ...string[]]) {
    return this.client.del(...keys);
  }

  exists(key: string) {
    return this.client.exists(key);
  }

  expire(key: string, seconds: number) {
    return this.client.expire(key, seconds);
  }

  ttl(key: string) {
    return this.client.ttl(key);
  }

  incr(key: string) {
    return this.client.incr(key);
  }

  decr(key: string) {
    return this.client.decr(key);
  }
}
