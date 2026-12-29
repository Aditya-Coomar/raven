import { randomBytes } from 'node:crypto';
import type { GenerateIdOptions } from 'src/common/types';

export function generateId({
  prefix = '',
  precision = 'us',
  encoding = 'base64url',
  suffixLength = encoding === 'hex' ? 12 : 6,
}: GenerateIdOptions = {}) {
  if (!Number.isSafeInteger(suffixLength) || suffixLength < 0) {
    throw new RangeError('Suffix length must be a non-negative integer');
  }

  const timestamp =
    precision === 'ms'
      ? Date.now()
      : Math.floor((performance.timeOrigin + performance.now()) * 1000);
  const id = prefix + String(timestamp);
  if (suffixLength === 0) {
    return id;
  }

  const bitsPerChar = encoding === 'hex' ? 4 : 6;
  const suffix = randomBytes(Math.ceil((suffixLength * bitsPerChar) / 8))
    .toString(encoding)
    .slice(0, suffixLength);
  return `${id}-${suffix}`;
}
