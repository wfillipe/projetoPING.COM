const assert = require("node:assert/strict");
const { test } = require("node:test");
const { allowedIP } = require("../dist/services/monitoring");

test("aceita IPv4 privado e loopback e rejeita endereços fora dessas faixas", () => {
  const accepted = ["10.0.0.1", "127.0.0.1", "172.16.0.1", "172.31.255.254", "192.168.1.1"];
  const rejected = ["8.8.8.8", "172.15.255.254", "172.32.0.1", "192.169.1.1", "999.0.0.1", "::1", "localhost"];

  for (const ip of accepted) assert.equal(allowedIP(ip), true, `Deveria aceitar ${ip}`);
  for (const ip of rejected) assert.equal(allowedIP(ip), false, `Deveria rejeitar ${ip}`);
});
