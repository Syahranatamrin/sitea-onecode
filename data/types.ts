/** Where a menu was loaded from. Example data is labeled on the page. */
export type MenuSource = "example";

export type Outlet = {
  slug: string;
  name: string;
};

export type MenuItem = {
  id: string;
  name: string;
  /** Integer rupiah, formatted on the page as `Rp18.000`. */
  priceIdr: number;
  available: boolean;
  /** Public path, for example `/menu/example/espresso.png`. */
  image: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: readonly MenuItem[];
};

export type OutletMenu = {
  source: MenuSource;
  outlet: Outlet;
  categories: readonly MenuCategory[];
};
