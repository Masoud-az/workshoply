import { createScriptDb } from "@/lib/db/connection.mjs";
import { NewWorkshop, workshops } from "@/lib/db/schema/workshops";

const { db, pool } = createScriptDb();

const sample = {
  slug: "nextjs-server-components",
  title: "کارگاه کامپوننت‌های سروری",
  description: "مرز سرور و مرورگر را با یک پروژه کوچک یاد می‌گیریم.",
  capacity: 12,
  available: 12,
  published: true,
  startsAt: new Date("2027-01-15T13:30:00.000Z"),
} satisfies NewWorkshop;

try {
  await db
    .insert(workshops)
    .values(sample)
    .onConflictDoNothing({ target: workshops.slug });

  console.log("Seed complete; existing workshop values were preserved.");
} finally {
  await pool.end();
}
