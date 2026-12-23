import { Badge } from "@/components/ui/badge";
import { getPublicWorkshop } from "@/features/workshops/server/public-queries";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "جزئیات کارگاه" };

const date = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Asia/Tehran",
});

const number = new Intl.NumberFormat("fa-IR");

export default async function WorkshopPage({
  params,
}: PageProps<"/workshops/[slug]">) {
  const { slug } = await params;

  const workshop = await getPublicWorkshop(slug);

  if (!workshop) notFound();

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/"
        className="text-sm text-primary underline underline-offset-4"
      >
        بازگشت به کارگاه‌ها
      </Link>
      <header className="space-y-3">
        <Badge variant="secondary">{workshop.category}</Badge>
        <h1 className="text-3xl font-bold">{workshop.title}</h1>
      </header>
      <Image
        src={workshop.cover.src}
        alt={workshop.cover.alt}
        width={1536}
        height={1024}
        sizes="(min-width: 808px) 768px, calc(100vw - 40px)"
        className="aspect-[3/2] w-full rounded-xl object-cover"
      />
      <p className="whitespace-pre-line leading-8">{workshop.summary}</p>
      <dl className="grid gap-3 rounded-xl border bg-card p-5 sm:grid-cols-2">
        <div>
          <dt>زمان شروع به وقت تهران</dt>
          <dd>
            <time dateTime={workshop.startsAtIso}>
              {date.format(new Date(workshop.startsAtIso))}
            </time>
          </dd>
        </div>
        <div>
          <dt>مدت کارگاه</dt>
          <dd>{number.format(workshop.durationHours)} ساعت</dd>
        </div>
        <div>
          <dt>سطح</dt>
          <dd>{workshop.level}</dd>
        </div>
        <div>
          <dt>صندلی آزاد در زمان مشاهده</dt>
          <dd>{number.format(workshop.available)}</dd>
        </div>
      </dl>
    </article>
  );
}

