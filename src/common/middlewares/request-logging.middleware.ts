import { randomBytes } from 'node:crypto';
import { Injectable, type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { LoggerService } from 'src/infrastructure/logger/logger.service';

@Injectable()
export class RequestLoggingMiddleware implements NestMiddleware {
  constructor(private readonly logger: LoggerService) {}

  use(request: Request, response: Response, next: NextFunction) {
    const start = performance.now();
    const timestampUs = Math.floor((performance.timeOrigin + start) * 1000);
    const requestId = `${String(timestampUs)}-${randomBytes(4).toString('base64url')}`;
    request.requestId = requestId;
    response.setHeader('X-Request-ID', requestId);
    const [path] = request.originalUrl.split('?', 1);

    response.once('close', () => {
      this.logger.log(
        {
          message: response.writableFinished
            ? 'Request completed'
            : 'Request aborted',
          requestId,
          method: request.method,
          path,
          status: response.headersSent ? response.statusCode : 499,
          responseTimeMs: Number((performance.now() - start).toFixed(2)),
        },
        RequestLoggingMiddleware.name,
      );
    });

    next();
  }
}
