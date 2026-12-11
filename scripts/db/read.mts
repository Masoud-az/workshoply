import { createScriptDb } from "@/lib/db/connection.mjs";
import { workshops } from "@/lib/db/schema/workshops";
import { eq, sql } from "drizzle-orm";

const { db, pool } = createScriptDb();

try {
  const rows = await db
    .select({
      id: workshops.id,
      title: workshops.title,
      available: workshops.available,
      startsAt: workshops.startsAt,
    })
    .from(workshops)
    // .where(eq(workshops.published, true));
    .where(sql`${workshops.published} = true`)
    .orderBy(workshops.startsAt, workshops.id)
    .limit(10);

  console.table(
    rows.map((row) => ({ ...row, startsAt: row.startsAt.toISOString() })),
  );
} finally {
  await pool.end();
}
