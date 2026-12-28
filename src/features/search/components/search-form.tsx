"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";
import { normalizeQuery, searchHref } from "../search-params";
import { Button } from "@/components/ui/button";
import { MAX_QUERY_LENGTH } from "../search-limits";

export function SearchForm({
  initialQuery,
}: Readonly<{ initialQuery: string }>) {
  const router = useRouter();

  const field = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const composing = useRef(false);

  const [pending, startTransition] = useTransition();

  useEffect(() => {
    const restore = () => {
      clearTimeout(timer.current);
      if (!field.current) return;
      field.current.value = new URLSearchParams(location.search).get("q") ?? "";
      field.current.setCustomValidity("");
    };

    const followLink = (event: MouseEvent) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey)
        return;

      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href]")
          : null;
      if (!link || link.target === "_blank" || link.hasAttribute("download"))
        return;

      const target = new URL(link.href);
      if (target.origin !== location.origin) return;

      clearTimeout(timer.current);

      if (field.current && target.pathname === "/" && !target.hash) {
        field.current.value = target.searchParams.get("q") ?? "";
        field.current.setCustomValidity("");
      }
    };

    // // // // // //
    window.addEventListener("popstate", restore);
    document.addEventListener("click", followLink, true);

    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("popstate", restore);
      document.removeEventListener("click", followLink, true);
    };
  }, []);

  function search(input: HTMLInputElement, explicit: boolean) {
    clearTimeout(timer.current);
    if (composing.current) return;

    const q = normalizeQuery(input.value);

    input.setCustomValidity(
      q === null ? "عبارت معتبر با حداکثر 80 نویسه وارد کنید." : "",
    );

    if (q === null) {
      if (explicit) input.reportValidity();
      return;
    }

    const href = searchHref({ q, page: 1 });

    if (explicit) {
      startTransition(() => {
        router.push(href, { scroll: false });
      });
    } else {
      timer.current = setTimeout(() => {
        startTransition(() => {
          router.replace(href, { scroll: false });
        });
      }, 350);
    }
  }
  return (
    <form
      action="/"
      method="get"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        if (field.current) search(field.current, true);
      }}
      className="grid max-w-2xl gap-2"
    >
      <label htmlFor="workshop-query" className="font-medium">
        جست‌وجو در کارگاه‌ها
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <input
          id="workshop-query"
          type="search"
          name="q"
          ref={field}
          defaultValue={initialQuery}
          maxLength={MAX_QUERY_LENGTH * 2}
          dir="auto"
          aria-describedby="query-hint"
          onChange={(event) => {
            search(event.currentTarget, false);
          }}
          onCompositionStart={() => {
            composing.current = true;
            clearTimeout(timer.current);
          }}
          onCompositionEnd={(event) => {
            composing.current = false;
            search(event.currentTarget, false);
          }}
          className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring"
        />
        <Button type="submit">جست‌وجو</Button>
      </div>
      <p id="query-hint" className="text-sm text-muted-foreground">
        واژه‌های کلیدی مدنظر رو وارد کنید
      </p>
      <span role="status" className="text-sm text-muted-foreground">
        {pending ? "در حال دریافت نتایج..." : ""}
      </span>
    </form>
  );
}
