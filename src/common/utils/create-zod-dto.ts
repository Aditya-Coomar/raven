import { SetMetadata } from '@nestjs/common';
import type { z } from 'zod';
import type { ZodDto } from 'src/common/types';

export const ZOD_SCHEMA = Symbol('ZodSchema');

export function createZodDto<T extends z.ZodType<object>>(schema: T) {
  @SetMetadata(ZOD_SCHEMA, schema)
  class Dto {}

  return Dto as ZodDto<T>;
}
