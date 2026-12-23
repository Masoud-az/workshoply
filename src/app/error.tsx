"use client";
import { Button } from "@/components/ui/button";
export default function PageError({ retry }: Readonly<{ retry: () => void }>) {
  return (
    <section role="alert" className="space-y-4">
      <h1 className="text-2xl font-bold">بارگذاری صفحه ممکن نشد</h1>
      <p>لطفاً دوباره تلاش کنید.</p>
      <Button type="button" onClick={retry}>
        تلاش دوباره
      </Button>
    </section>
  );
}
