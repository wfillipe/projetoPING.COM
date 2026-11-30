const assert = require("node:assert/strict");
const { test } = require("node:test");
const { startTestApp } = require("./support/test-app");

test("a API persiste o cadastro no SQLite e retorna o perfil após o login", { timeout: 15_000 }, async t => {
  const baseUrl = await startTestApp(t);
  const credentials = { email: "integracao@example.com", password: "SenhaDeTeste123" };
  const name = "Usuário Integração";
  const jsonHeaders = { "Content-Type": "application/json" };

  const registration = await fetch(`${baseUrl}/api/auth/register`, {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify({ name, ...credentials }),
  });
  assert.equal(registration.status, 201);
  const registered = await registration.json();
  assert.ok(Number.isInteger(registered.id));

  const login = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify(credentials),
  });
  assert.equal(login.status, 200);
  const loggedIn = await login.json();
  assert.equal(typeof loggedIn.token, "string");

  const session = await fetch(`${baseUrl}/api/auth/session`, {
    headers: { Authorization: `Bearer ${loggedIn.token}` },
  });
  assert.equal(session.status, 200);
  assert.deepEqual(await session.json(), { id: registered.id, name, email: credentials.email });
});
