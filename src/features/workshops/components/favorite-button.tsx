"use client";

import { Button } from "@/components/ui/button";
import { BookmarkIcon } from "lucide-react";
import { useState } from "react";

type FavoriteButtonProps = Readonly<{ title: string }>;
export function FavoriteButton({ title }: FavoriteButtonProps) {
  const [saved, setSaved] = useState(false);

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-pressed={saved}
      aria-label={`نشان کردن ${title}`}
      onClick={() => {
        setSaved((prev) => !prev);
      }}
    >
      <BookmarkIcon
        data-icon="inline-start"
        aria-hidden="true"
        fill={saved ? "currentColor" : "none"}
      />
      {saved ? "نشان کردن" : "نشان شده"}
    </Button>
  );
}
