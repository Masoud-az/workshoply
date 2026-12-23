import Image from "next/image";
import type { Workshop } from "../types/workshop";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FavoriteButton } from "./favorite-button";
import Link from "next/link";
import { Route } from "next";

const numberFormatter = new Intl.NumberFormat("fa-IR");

export function WorkshopCard({ workshop }: Readonly<{ workshop: Workshop }>) {
  return (
    <Card className="h-full overflow-hidden pt-0">
      <Image
        src={workshop.cover.src}
        alt={workshop.cover.alt}
        width={1536}
        height={1024}
        sizes="(min-width: 1280px) 360px, (min-width: 1152px) 548px, (min-width: 768px) calc((100vw - 56px) / 2), calc(100vw - 40px)"
        className="aspect-[3/2] w-full object-cover"
      />
      <CardHeader>
        <Badge variant="secondary">{workshop.category}</Badge>
        <CardTitle>
          <h3>
            <Link
              href={`/workshops/${workshop.slug}` as Route}
              className="underline-offset-4 hover:underline"
            >
              {workshop.title}
            </Link>
          </h3>
        </CardTitle>
        <CardDescription className="line-clamp-3">
          {workshop.summary}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted-foreground">سطح</dt>
            <dd>{workshop.level}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">مدت</dt>
            <dd>{numberFormatter.format(workshop.durationHours)} ساعت</dd>
          </div>
        </dl>
      </CardContent>
      <CardFooter className="mt-auto">
        <FavoriteButton title={workshop.title} />
      </CardFooter>
    </Card>
  );
}
