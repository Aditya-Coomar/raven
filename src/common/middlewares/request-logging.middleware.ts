import { AsyncLocalStorage } from 'node:async_hooks';
import { Injectable, type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { generateId, requestIdStorage } from 'src/common/utils';
import { LoggerService } from 'src/infrastructure/logger/logger.service';

@Injectable()
export class RequestLoggingMiddleware implements NestMiddleware {
  constructor(private readonly logger: LoggerService) {}

  use(request: Request, response: Response, next: NextFunction) {
    const start = performance.now();
    const requestId = generateId();
    request.requestId = requestId;
    response.setHeader('X-Request-ID', requestId);
    const [path] = request.originalUrl.split('?', 1);

    const logRequest = () => {
      this.logger.log(
        {
          message: response.writableFinished
            ? 'Request completed'
            : 'Request aborted',
          method: request.method,
          path,
          status: response.headersSent ? response.statusCode : 499,
          responseTimeMs: Number((performance.now() - start).toFixed(2)),
        },
        RequestLoggingMiddleware.name,
      );
    };

    requestIdStorage.run(requestId, () => {
      response.once('close', AsyncLocalStorage.bind(logRequest));
      next();
    });
  }
}
