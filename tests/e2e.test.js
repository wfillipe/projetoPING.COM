const assert = require("node:assert/strict");
const { test } = require("node:test");
const { chromium } = require("playwright-core");
const { startTestApp } = require("./support/test-app");

test("a pessoa cria uma conta, mantém a sessão ao recarregar e sai pela interface", { timeout: 30_000 }, async t => {
  const baseUrl = await startTestApp(t);
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL, timeout: 10_000 });
  t.after(() => browser.close());

  const page = await browser.newPage();
  page.setDefaultTimeout(5_000);
  await page.goto(baseUrl);

  const name = "Usuário Navegador";
  const email = "navegador@example.com";
  const loginForm = page.locator("#login-form");
  const account = page.locator("#account-logged-in");
  await loginForm.waitFor({ state: "visible" });

  await page.getByRole("button", { name: "Criar uma conta" }).click();
  const registration = page.locator("#register-form");
  await registration.locator("#register-name").fill(name);
  await registration.locator("#register-email").fill(email);
  await registration.locator("#register-password").fill("SenhaDeTeste123");
  await registration.getByRole("button", { name: "Criar conta" }).click();
  await account.waitFor({ state: "visible" });
  assert.equal(await account.locator("#account-name").textContent(), name);

  await page.reload();
  await account.waitFor({ state: "visible" });
  assert.equal(await account.locator("#account-email").textContent(), email);

  await account.getByRole("button", { name: "Sair da conta" }).click();
  await loginForm.waitFor({ state: "visible" });
  assert.equal(await account.isVisible(), false);
});
