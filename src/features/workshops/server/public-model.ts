import "server-only";
import { workshops } from "@/lib/db/schema/workshops";
import type { Workshop } from "../types/workshop";

export const publicFields = {
  id: workshops.id,
  slug: workshops.slug,
  title: workshops.title,
  description: workshops.description,
  category: workshops.category,
  level: workshops.level,
  durationHours: workshops.durationHours,
  coverKey: workshops.coverKey,
  startsAt: workshops.startsAt,
};

type PublicRow = Pick<typeof workshops.$inferSelect, keyof typeof publicFields>;

const covers = new Map<string, Workshop["cover"]>([
  [
    "web",
    { src: "/images/workshops/web-workshop.png", alt: "میز کار ساخت رابط وب" },
  ],
  [
    "data",
    {
      src: "/images/workshops/data-workshop.png",
      alt: "نمای مفهومی داده و جستجو",
    },
  ],
  [
    "security",
    {
      src: "/images/workshops/security-workshop.png",
      alt: "نمای مفهومی محافظت از فرم وب",
    },
  ],
]);

export function toWorkshop(row: PublicRow): Workshop {
  const cover = covers.get(row.coverKey);

  if (!cover || (row.level !== "beginner" && row.level !== "intermediate")) {
    throw new Error("Unsupported workshop presentation metadata");
  }

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.description,
    category: row.category,
    level: row.level === "beginner" ? "مقدماتی" : "متوسط",
    durationHours: row.durationHours,
    startsAtIso: row.startsAt.toISOString(),
    cover,
  };
}
