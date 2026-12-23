import { Workshop } from "../types/workshop";
import { WorkshopCard } from "./workshop-card";

type WorkshopCatalogProps = Readonly<{ workshops: readonly Workshop[] }>;

export function WorkshopCatalog({ workshops }: WorkshopCatalogProps) {
  return (
    <ul
      aria-label="فهرست کارگاه‌ها"
      className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
    
    >
      {workshops.map((workshop) => (
        <li key={workshop.id}>
          <WorkshopCard workshop={workshop} />
        </li>
      ))}
    </ul>
  );
}
