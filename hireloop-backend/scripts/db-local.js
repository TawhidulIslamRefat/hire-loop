import EmbeddedPostgres from "embedded-postgres";

/**
 * Development-only PostgreSQL server.
 *
 * This machine (and many contributor machines) may not have PostgreSQL
 * installed. This script boots a real PostgreSQL cluster from the
 * `embedded-postgres` binary package so `prisma migrate` and the API work
 * exactly as they would against a managed database.
 *
 * Production uses a normal `DATABASE_URL` and never runs this script.
 */
const port = Number(process.env.PGPORT || 5433);
const database = process.env.PGDATABASE || "hireloop";
const user = process.env.PGUSER || "hireloop";
const password = process.env.PGPASSWORD || "hireloop";
const databaseDir = process.env.PGDATA_DIR || ".pgdata";

const pg = new EmbeddedPostgres({
  databaseDir,
  user,
  password,
  port,
  persistent: true,
  autoRehydrateSymlinks: true,
  // Windows' default WIN1252 locale crashes some bundled initdb builds;
  // UTF-8 + the C locale is portable and matches production databases.
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
});

await pg.initialise();
await pg.start();

try {
  await pg.createDatabase(database);
  console.log(`Created database "${database}".`);
} catch (error) {
  if (!/already exists/i.test(error.message)) throw error;
  console.log(`Database "${database}" already exists.`);
}

console.log(
  `\nPostgreSQL is ready on port ${port}.\nDATABASE_URL="postgresql://${user}:${password}@localhost:${port}/${database}?schema=public"\n\nPress Ctrl+C to stop.`,
);

async function shutdown() {
  console.log("\nStopping PostgreSQL…");
  await pg.stop();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

// Keep the process (and therefore the server) alive until interrupted.
await new Promise(() => {});
