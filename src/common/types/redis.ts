export type RedisMessageHandler = (channel: string, message: string) => void;

export type RedisPatternHandler = (
  pattern: string,
  channel: string,
  message: string,
) => void;
