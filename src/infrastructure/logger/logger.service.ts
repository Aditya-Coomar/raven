import { utilities, WinstonLogger } from 'nest-winston';
import {
  config as winstonConfig,
  createLogger,
  format,
  transports,
} from 'winston';
import { config } from 'src/config';

export class LoggerService extends WinstonLogger {
  constructor() {
    const options = {
      levels: { fatal: -1, ...winstonConfig.npm.levels },
      format: format.combine(
        format.timestamp(),
        config.logger.format === 'json'
          ? format.json()
          : utilities.format.nestLike('Raven', { prettyPrint: true }),
      ),
      transports: [new transports.Console()],
    };
    super(createLogger(options));
  }
}

export const logger = new LoggerService();
