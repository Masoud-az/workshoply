"use client";

import localFont from "next/font/local";

const vazirmatn = localFont({
  src: "./fonts/Vazirmatn.woff2",
  weight: "100 900",
  display: "swap",
});
export default function GlobalError({
  retry,
}: Readonly<{ retry: () => void }>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.className}>
      <head>
        <title>خطا در نمایش ورکشاپ‌لی</title>
      </head>
      <body>
        <main
          style={{ maxWidth: "42rem", margin: "4rem auto", padding: "1rem" }}
        >
          <h1>نمایش ورکشاپ‌لی ممکن نشد</h1>
          <p>برای دریافت دوباره صفحه، دکمه زیر را بزنید</p>
          <button type="button" onClick={retry} style={{ font: "inharit" }}>
            تلاش دوباره
          </button>
        </main>
      </body>
    </html>
  );
}
