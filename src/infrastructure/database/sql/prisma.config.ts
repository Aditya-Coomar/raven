import { defineConfig } from 'prisma/config';
import { config } from 'src/config';

function datasource() {
  const { host, port, user, password, database, provider } =
    config.database.sql;
  const url = new URL(`${provider}://${host}`);
  url.port = String(port);
  url.username = user;
  url.password = password;
  url.pathname = encodeURIComponent(database);
  return { url: url.href };
}

export default defineConfig({
  schema: 'schema.prisma',
  // Client generation runs during installation without database credentials.
  datasource: process.argv.includes('generate') ? undefined : datasource(),
});
