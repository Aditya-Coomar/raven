import { Module } from '@nestjs/common';
import { MongoModule } from './mongo/mongo.module';
import { SqlModule } from './sql/sql.module';

@Module({
  imports: [SqlModule, MongoModule],
  exports: [SqlModule, MongoModule],
})
export class DatabaseModule {}
