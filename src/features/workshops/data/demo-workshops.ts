import type { Workshop } from "../types/workshop";
export const demoWorkshops = [
  {
    id: "react-basics",
    title: "از کامپوننت تا تعامل",
    summary: "با ساخت یک رابط کوچک، مرز prop و state را در عمل تجربه کن.",
    category: "React",
    level: "مقدماتی",
    durationHours: 3,
    cover: {
      src: "/images/workshops/web-workshop.png",
      alt: "تصویر مفهومی یک میز کار برای ساخت رابط وب",
    },
  },
  {
    id: "postgres-search",
    title: "جستجو و داده در PostgreSQL",
    summary: "داده را مدل کن، یک جستجوی واقعی بساز و نتیجه آن را اندازه بگیر.",
    category: "PostgreSQL",
    level: "متوسط",
    durationHours: 4,
    cover: {
      src: "/images/workshops/data-workshop.png",
      alt: "تصویر مفهومی داده‌های مرتب و مسیر جستجو",
    },
  },
  {
    id: "secure-forms",
    title: "فرم‌های امن و قابل اعتماد",
    summary:
      "ورودی نامعتبر، درخواست تکراری و دسترسی غیرمجاز را در یک مثال کوچک مهار کن.",
    category: "امنیت وب",
    level: "مقدماتی",
    durationHours: 2,
    cover: {
      src: "/images/workshops/security-workshop.png",
      alt: "تصویر مفهومی محافظت از فرم و درخواست‌های وب",
    },
  },
  {
    id: "secure-forms",
    title: "فرم‌های شسیب اعتماد",
    summary:
      "ورودی نامعتبر، درخواست تکراری و دسترسی غیرمجاز سیبسشیرا در یک مثال کوچک مهار کن.",
    category: "امنیت وب",
    level: "متوسط",
    durationHours: 2,
    cover: {
      src: "/images/workshops/security-workshop.png",
      alt: "تصویر مفهومی محافظت از فرم و درخواست‌های وب",
    },
  },
] as const satisfies readonly Workshop[];
