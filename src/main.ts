import { NestApplicationContextOptions } from '@nestjs/common/interfaces/nest-application-context-options.interface';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { RequestLoggingMiddleware } from 'src/common/middlewares';
import { config } from 'src/config';
import { logger } from 'src/infrastructure';

async function bootstrap() {
  const options = new NestApplicationContextOptions();
  options.logger = logger;
  const app = await NestFactory.create(AppModule, options);
  // Assign IDs before body parsing so malformed requests also get one.
  const logging = app.get(RequestLoggingMiddleware);
  app.use(logging.use.bind(logging));
  app.enableShutdownHooks();
  await app.listen(config.port);
}
bootstrap().catch((error: unknown) => {
  logger.error(error);
  process.exitCode = 1;
});
