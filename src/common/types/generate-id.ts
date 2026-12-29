export type GenerateIdOptions = {
  prefix?: string;
  precision?: 'ms' | 'us';
  encoding?: 'base64url' | 'hex';
  suffixLength?: number;
};
