export type Workshop = Readonly<{
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  level: "مقدماتی" | "متوسط";
  durationHours: number;
  startsAtIso: string;
  cover: Readonly<{ src: string; alt: string }>;
}>;
