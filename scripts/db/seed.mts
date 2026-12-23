import { createScriptDb } from "@/lib/db/connection.mjs";
import { NewWorkshop, workshops } from "@/lib/db/schema/workshops";

const { db, pool } = createScriptDb();

const base = {
  available: 12,
  capacity: 12,
  published: true,
} satisfies Partial<NewWorkshop>;

const samples = [
  {
    ...base,
    slug: "nextjs-server-components",
    title: "کارگاه کامپوننت‌های سروری",
    description: "مرز سرور و مرورگر را با یک پروژه کوچک یاد می‌گیریم.",
    category: "توسعه وب",
    level: "beginner",
    coverKey: "web",
    durationHours: 3,
    startsAt: new Date("2027-01-15T13:30:00Z"),
  },
  {
    ...base,
    slug: "persian-search",
    title: "جستجوی فارسی در پایگاه داده",
    description: "یک کارگاه عملی برای جستجو در نوشته‌های فارسی با PostgreSQL.",
    category: "پایگاه داده",
    level: "intermediate",
    coverKey: "data",
    durationHours: 4,
    startsAt: new Date("2027-01-16T13:30:00Z"),
  },
  {
    ...base,
    slug: "form-security",
    title: "امنیت فرم‌های وب",
    description:
      "در این کارگاه اعتبارسنجی فرم و حفاظت از داده‌های کاربران را تمرین می‌کنیم.",
    category: "امنیت وب",
    level: "beginner",
    coverKey: "security",
    durationHours: 2,
    startsAt: new Date("2027-01-17T13:30:00Z"),
  },
  {
    ...base,
    slug: "react-patterns",
    title: "ترکیب کامپوننت‌های React",
    description:
      "در یک کارگاه پروژه‌محور، رابط کاربری را به اجزای کوچک تقسیم می‌کنیم.",
    category: "توسعه وب",
    level: "intermediate",
    coverKey: "web",
    durationHours: 5,
    startsAt: new Date("2027-01-18T13:30:00Z"),
  },
  {
    ...base,
    slug: "query-plans",
    title: "خواندن نقشه اجرای پرس‌وجو",
    description:
      "با یک کارگاه عملی، هزینه جستجو در پایگاه داده و کاربرد ایندکس را بررسی می‌کنیم.",
    category: "پایگاه داده",
    level: "intermediate",
    coverKey: "data",
    durationHours: 4,
    startsAt: new Date("2027-01-19T13:30:00Z"),
  },
  {
    ...base,
    slug: "draft-course",
    title: "پیش‌نویس داخلی کارگاه",
    description: "واژه اختصاصی زمرد برای آزمونِ منتشر نشدن این رکورد است.",
    category: "توسعه وب",
    level: "beginner",
    coverKey: "web",
    durationHours: 2,
    startsAt: new Date("2027-01-20T13:30:00Z"),
    published: false,
  },
] satisfies NewWorkshop[];

try {
  await db
    .insert(workshops)
    .values(samples)
    .onConflictDoNothing({ target: workshops.slug });

  console.log("Seed complete; existing workshop values were preserved.");
} finally {
  await pool.end();
}
