import { MenuItemCard } from "@/components/menu-item-card";
import { SiteLogo } from "@/components/site-logo";
import type { OutletMenu } from "@/data/types";

export function MenuPage({ menu }: { menu: OutletMenu }) {
  return (
    <>
      <header className="sticky top-0 z-10 border-t-4 border-brand bg-white">
        <a
          href="#menu"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-20 focus:rounded-full focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-brand"
        >
          Langsung ke menu
        </a>
        <div className="mx-auto max-w-lg border-b border-zinc-200 px-4 py-4">
          <SiteLogo />
          <div className="mt-3 flex items-start justify-between gap-3">
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-zinc-950">
                {menu.outlet.name}
              </h1>
              <p className="text-sm text-zinc-600">Menu</p>
            </div>
            {menu.source === "example" ? (
              <p className="shrink-0 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                Data contoh
              </p>
            ) : null}
          </div>
        </div>
      </header>
      <main id="menu" className="mx-auto max-w-lg px-4 pt-2 pb-12">
        {menu.categories.map((category) => (
          <section
            key={category.id}
            aria-labelledby={`kategori-${category.id}`}
            className="mt-6"
          >
            <h2
              id={`kategori-${category.id}`}
              className="flex items-center gap-2 text-sm font-semibold text-brand"
            >
              <span aria-hidden="true" className="h-4 w-1 rounded-full bg-brand" />
              {category.name}
            </h2>
            <ul className="mt-1 divide-y divide-zinc-200">
              {category.items.map((item) => (
                <li key={item.id} className="py-3">
                  <MenuItemCard item={item} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
