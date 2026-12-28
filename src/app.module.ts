import { Module } from '@nestjs/common';
import { DatabaseModule } from './infrastructure/database/database.module';
import { RedisModule } from './infrastructure/redis/redis.module';

@Module({
  imports: [DatabaseModule, RedisModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
