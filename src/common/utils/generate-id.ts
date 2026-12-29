import { randomBytes } from 'node:crypto';

export function generateId(suffixLength = 6) {
  if (!Number.isSafeInteger(suffixLength) || suffixLength < 0) {
    throw new RangeError('Suffix length must be a non-negative integer');
  }

  const timestamp = Math.floor(
    (performance.timeOrigin + performance.now()) * 1000,
  );
  if (suffixLength === 0) {
    return String(timestamp);
  }

  const suffix = randomBytes(Math.ceil((suffixLength * 6) / 8))
    .toString('base64url')
    .slice(0, suffixLength);
  return `${String(timestamp)}-${suffix}`;
}
