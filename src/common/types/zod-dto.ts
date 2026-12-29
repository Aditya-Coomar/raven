import type { z } from 'zod';

export type ZodDto<T extends z.ZodType<object>> = new () => z.output<T>;
