import { STATUS_CODES } from 'node:http';
import {
  type CallHandler,
  type ExecutionContext,
  Injectable,
  type NestInterceptor,
  StreamableFile,
} from '@nestjs/common';
import { REDIRECT_METADATA, SSE_METADATA } from '@nestjs/common/constants';
import type { Response } from 'express';
import { map } from 'rxjs';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler<unknown>) {
    const handler = context.getHandler();
    if (
      context.getType() !== 'http' ||
      Reflect.hasMetadata(SSE_METADATA, handler) ||
      Reflect.hasMetadata(REDIRECT_METADATA, handler)
    ) {
      return next.handle();
    }

    const response = context.switchToHttp().getResponse<Response>();
    return next.handle().pipe(
      map((data) => {
        const { statusCode } = response;
        if (
          response.headersSent ||
          data instanceof StreamableFile ||
          [204, 205, 304].includes(statusCode)
        ) {
          return data;
        }
        return {
          success: true,
          statusCode,
          message: STATUS_CODES[statusCode] ?? 'Success',
          data: data ?? null,
        };
      }),
    );
  }
}
