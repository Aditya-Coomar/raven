import {
  type ArgumentMetadata,
  Injectable,
  StandardSchemaValidationPipe,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { ZodType } from 'zod';
import { ZOD_SCHEMA } from 'src/common/utils';

@Injectable()
export class ZodValidationPipe extends StandardSchemaValidationPipe {
  constructor(private readonly reflector: Reflector) {
    super({ transform: true });
  }

  override transform<T>(value: T, metadata: ArgumentMetadata) {
    const { metatype, schema } = metadata;
    if (schema || !metatype) {
      return super.transform(value, metadata);
    }
    const dtoSchema = this.reflector.get<ZodType | undefined>(ZOD_SCHEMA, metatype);
    return super.transform(value, { ...metadata, schema: dtoSchema });
  }
}
