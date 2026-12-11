import assert from "node:assert";
import { createScriptDb } from "@/lib/db/connection.mjs";

const { pool } = createScriptDb();

async function expectFailure(
  statement: string,
  values: unknown[],
  expected: { code: string; constraint?: string },
) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await assert.rejects(client.query(statement, values), expected);
  } finally {
    try {
      await client.query("ROLLBACK");
    } finally {
      client.release();
    }
  }
}

try {
  const { rows } = await pool.query<{ version: string; role: string }>(
    "SELECT current_setting('server_version') AS version, current_user AS role",
  );

  assert.match(rows[0]?.version ?? "", /^18\.7(?:$|\s)/);
  assert.equal(rows[0]?.role, "workshop_app");

  await expectFailure("CREATE TABLE app.permission_probe (id integer)", [], {
    code: "42501",
  });

  await expectFailure(
    "INSERT INTO app.workshops (slug, title, capacity, available, starts_at) VALUES ($1, $2, $3, $4, $5)",
    ["constraint-probe", "آزمون محدودیت", 1, 2, "2027-01-15T13:30:00Z"],
    {
      code: "23514",
      constraint: "workshops_available_range",
    },
  );

  console.log("PASS: PostgreSQL 18.7, runtime role, CHECK and DDL denial.");
} finally {
  await pool.end();
}
