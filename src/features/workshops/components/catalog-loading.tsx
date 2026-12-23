export function CatalogLoading() {
  return (
    <div role="status" className="space-y-3">
      <p className="text-sm text-muted-foreground">
        در حال دریافت کارگاه‌ها...
      </p>
      <div
        aria-hidden="true"
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {[1, 2, 3].map((slot) => (
          <div
            key={slot}
            className="h-48 rounded-xl bg-muted motion-safe:animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
