import { NestApplicationContextOptions } from '@nestjs/common/interfaces/nest-application-context-options.interface';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from 'src/config';
import { logger } from 'src/infrastructure';

async function bootstrap() {
  const options = new NestApplicationContextOptions();
  options.logger = logger;
  const app = await NestFactory.create(AppModule, options);
  app.enableShutdownHooks();
  await app.listen(config.port);
}
bootstrap().catch((error: unknown) => {
  logger.error(error);
  process.exitCode = 1;
});
