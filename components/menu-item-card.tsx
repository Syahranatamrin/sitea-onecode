import Image from "next/image";
import type { MenuItem } from "@/data/types";
import { formatIdr } from "@/lib/format-idr";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const headingId = `item-${item.id}`;

  return (
    <article className="flex gap-3" aria-labelledby={headingId}>
      <div
        className={
          item.available
            ? "relative size-20 shrink-0 overflow-hidden rounded-xl bg-zinc-100"
            : "relative size-20 shrink-0 overflow-hidden rounded-xl bg-zinc-100 grayscale"
        }
      >
        <Image src={item.image} alt="" fill sizes="80px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 id={headingId} className="font-semibold text-zinc-950">
            {item.name}
          </h3>
          <p
            className={
              item.available
                ? "mt-0.5 text-sm font-semibold tabular-nums text-brand"
                : "mt-0.5 text-sm font-semibold tabular-nums text-zinc-600"
            }
          >
            <span aria-label={`Harga ${item.priceIdr} rupiah`}>{formatIdr(item.priceIdr)}</span>
          </p>
        </div>
        {item.available ? null : (
          <p className="shrink-0 rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-white">
            Habis
          </p>
        )}
      </div>
    </article>
  );
}
