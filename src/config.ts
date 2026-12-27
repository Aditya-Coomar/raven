import 'dotenv/config';

export const config = {
  port: Number(process.env.PORT ?? 8080),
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
