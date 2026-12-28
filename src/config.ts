import 'dotenv/config';

export const config = {
  port: Number(process.env.PORT ?? 8080),
  logger: {
    format: process.env.LOG_FORMAT ?? 'pretty',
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
