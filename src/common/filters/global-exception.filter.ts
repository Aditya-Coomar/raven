import {
  type ArgumentsHost,
  Catch,
  HttpException,
  InternalServerErrorException,
} from '@nestjs/common';
import { BaseExceptionFilter, HttpAdapterHost } from '@nestjs/core';
import type { Request } from 'express';
import { LoggerService } from 'src/infrastructure/logger/logger.service';

@Catch()
export class GlobalExceptionFilter extends BaseExceptionFilter {
  constructor(
    adapter: HttpAdapterHost,
    private readonly logger: LoggerService,
  ) {
    super(adapter.httpAdapter);
  }

  catch(error: unknown, host: ArgumentsHost) {
    const exception = this.toHttpException(error);
    const status = exception.getStatus();
    const request = host.switchToHttp().getRequest<Request>();
    const entry = {
      message: exception.message,
      requestId: request.requestId,
      method: request.method,
      path: request.path,
      status,
    };

    if (status >= 500) {
      const stack = error instanceof Error ? error.stack : undefined;
      this.logger.error(entry, stack, GlobalExceptionFilter.name);
    } else {
      this.logger.warn(entry, GlobalExceptionFilter.name);
    }

    const response = {
      success: false,
      statusCode: status,
      message: this.getMessage(exception),
      data: null,
    };
    super.catch(new HttpException(response, status), host);
  }

  private getMessage(exception: HttpException) {
    const body = exception.getResponse();
    if (typeof body === 'string') {
      return body;
    }
    if ('message' in body) {
      const { message } = body;
      if (typeof message === 'string') {
        return message;
      }
      if (
        Array.isArray(message) &&
        message.every((item) => typeof item === 'string')
      ) {
        return message;
      }
    }
    return exception.message;
  }

  private toHttpException(error: unknown) {
    if (error instanceof HttpException) {
      return error;
    }
    if (
      this.isHttpError(error) &&
      error.statusCode >= 400 &&
      error.statusCode < 500
    ) {
      return new HttpException(error.message, error.statusCode);
    }
    return new InternalServerErrorException();
  }
}
