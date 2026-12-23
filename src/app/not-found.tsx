import Link from "next/link";
export default function NotFound() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">صفحه پیدا نشد</h1>
      <p>این نشانی در فهرست صفحات عمومی ورکشاپ‌لی وجود ندارد.</p>
      <Link href="/" className="text-primary underline underline-offset-4">مشاهده فهرست کارگاه‌ها</Link>
    </section>
  );
}
