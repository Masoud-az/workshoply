"use client";

import { useTheme } from "next-themes";
import { Button } from "../ui/button";
import { SunMoonIcon } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunMoonIcon data-icon="inline-start" aria-hidden="true" />
      حالت نمایش
    </Button>
  );
}
