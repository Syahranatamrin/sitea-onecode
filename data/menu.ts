import { exampleMenus } from "@/data/example-menu";
import type { Outlet, OutletMenu } from "@/data/types";

/** Outlets that currently have a menu. The slug is the public URL segment. */
export function listOutlets(): readonly Outlet[] {
  return exampleMenus.map((menu) => menu.outlet);
}

/**
 * Menu for one outlet.
 * Unknown slugs return undefined so the page can 404.
 * Replace the body with a database query later and keep this return type.
 */
export function getOutletMenu(slug: string): OutletMenu | undefined {
  return exampleMenus.find((menu) => menu.outlet.slug === slug);
}
