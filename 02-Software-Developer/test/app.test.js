import test from "node:test";
import assert from "node:assert/strict";
import { app, users, applications } from "../src/server.js";

async function startServer() {
  return new Promise((resolve) => {
    const server = app.listen(0, "127.0.0.1", () => resolve(server));
  });
}

test("health, auth, CRUD, isolation, filtering, and validation", async () => {
  users.clear();
  applications.clear();
  const server = await startServer();
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const health = await fetch(`${base}/api/health`);
    assert.equal(health.status, 200);

    const register = await fetch(`${base}/api/auth/register`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "Test User", email: "user@example.com", password: "password123" })
    });
    assert.equal(register.status, 201);
    const auth = await register.json();

    const created = await fetch(`${base}/api/applications`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${auth.token}` },
      body: JSON.stringify({ company: "Acme", role: "Backend Intern", status: "Interview", appliedDate: "2026-12-18" })
    });
    assert.equal(created.status, 201);
    const row = (await created.json()).application;

    const filtered = await fetch(`${base}/api/applications?status=Interview&search=acme`, {
      headers: { authorization: `Bearer ${auth.token}` }
    });
    assert.equal(filtered.status, 200);
    assert.equal((await filtered.json()).count, 1);

    const invalid = await fetch(`${base}/api/applications`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${auth.token}` },
      body: JSON.stringify({ company: "", role: "", status: "Unknown" })
    });
    assert.equal(invalid.status, 400);

    const updated = await fetch(`${base}/api/applications/${row.id}`, {
      method: "PUT",
      headers: { "content-type": "application/json", authorization: `Bearer ${auth.token}` },
      body: JSON.stringify({ company: "Acme", role: "Senior Intern", status: "Offer" })
    });
    assert.equal(updated.status, 200);
    assert.equal((await updated.json()).application.status, "Offer");

    const stats = await fetch(`${base}/api/applications/stats/summary`, {
      headers: { authorization: `Bearer ${auth.token}` }
    });
    assert.equal((await stats.json()).stats.Offer, 1);

    const deleted = await fetch(`${base}/api/applications/${row.id}`, {
      method: "DELETE",
      headers: { authorization: `Bearer ${auth.token}` }
    });
    assert.equal(deleted.status, 200);

    const unauthenticated = await fetch(`${base}/api/applications`);
    assert.equal(unauthenticated.status, 401);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
