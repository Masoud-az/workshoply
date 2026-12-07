import type { Metadata } from "next";
export const metadata: Metadata = { title: "درباره" };
export default function AboutPage() {
  return (
    <article className="flex max-w-2xl flex-col gap-4">
      <h1 className="text-3xl font-bold">درباره کارگاه‌یار</h1>
      <p className="text-muted-foreground leading-8">
        اینجا مهارت‌های توسعه وب را با تمرین‌های کوچک و قابل انجام یاد می‌گیریم.
        هر کارگاه یک موضوع روشن و یک خروجی عملی دارد.
      </p>
    </article>
  );
}
