export type Workshop = Readonly<{
  id: string;
  title: string;
  summary: string;
  category: string;
  level: "مقدماتی" | "متوسط";
  durationHours: number;
  cover: Readonly<{ src: string; alt: string }>;
}>;
