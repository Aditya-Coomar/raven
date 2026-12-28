import { Global, Module } from '@nestjs/common';
import { MongoModule } from './mongo/mongo.module';
import { SqlModule } from './sql/sql.module';

@Global()
@Module({
  imports: [SqlModule, MongoModule],
  exports: [SqlModule, MongoModule],
})
export class DatabaseModule {}
