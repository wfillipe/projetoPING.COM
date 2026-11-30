const { randomBytes } = require("node:crypto");
const { once } = require("node:events");
const { mkdtemp, rm } = require("node:fs/promises");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

async function startTestApp(t) {
  const directory = await mkdtemp(join(tmpdir(), "pingcom-test-"));
  // Cada arquivo de teste roda em um processo próprio do node:test.
  process.env.DB_PATH = join(directory, "test.db");
  process.env.JWT_SECRET = randomBytes(32).toString("hex");
  process.env.PORT = "3000";

  let db;
  let server;
  t.after(async () => {
    try {
      if (server?.listening) {
        const closed = server[Symbol.asyncDispose]();
        server.closeAllConnections();
        await closed;
      }
    } finally {
      db?.close();
      await rm(directory, { recursive: true, force: true });
    }
  });

  db = require("../../dist/database").default;
  const { app } = require("../../dist/app");
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Servidor de teste sem porta TCP.");
  return `http://127.0.0.1:${address.port}`;
}

module.exports = { startTestApp };
