import 'dotenv/config';

export const config = {
  port: Number(process.env.PORT ?? 8080),
  logger: {
    format: process.env.LOG_FORMAT ?? 'pretty',
  },
  rabbitmq: {
    hostname: process.env.RABBITMQ_HOST ?? 'localhost',
    port: Number(process.env.RABBITMQ_PORT ?? 5672),
    username: process.env.RABBITMQ_USERNAME ?? 'guest',
    password: process.env.RABBITMQ_PASSWORD ?? 'guest',
    vhost: process.env.RABBITMQ_VHOST ?? '/',
    exchange: process.env.RABBITMQ_EXCHANGE ?? 'raven',
  },
  redis: {
    host: process.env.REDIS_HOST ?? 'localhost',
    port: Number(process.env.REDIS_PORT ?? 6379),
    username: process.env.REDIS_USERNAME || undefined,
    password: process.env.REDIS_PASSWORD || undefined,
  },
  database: {
    sql: {
      provider: process.env.SQL_PROVIDER ?? 'mysql',
      host: process.env.SQL_HOST ?? '',
      port: Number(process.env.SQL_PORT ?? 3306),
      user: process.env.SQL_USERNAME ?? '',
      password: process.env.SQL_PASSWORD ?? '',
      database: process.env.SQL_DATABASE ?? '',
    },
    mongo: {
      uri: process.env.MONGO_URI ?? '',
    },
  },
};
