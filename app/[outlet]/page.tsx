import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MenuPage } from "@/components/menu-page";
import { getOutletMenu, listOutlets } from "@/data/menu";

export const dynamicParams = false;

export function generateStaticParams() {
  return listOutlets().map((outlet) => ({ outlet: outlet.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[outlet]">): Promise<Metadata> {
  const { outlet: slug } = await params;
  const menu = getOutletMenu(slug);

  if (!menu) {
    return { title: "Tidak ketemu" };
  }

  return {
    title: `Menu ${menu.outlet.name}`,
    description: `Menu ${menu.outlet.name}. Lihat harga dan yang masih ada.`,
  };
}

export default async function OutletPage({ params }: PageProps<"/[outlet]">) {
  const { outlet: slug } = await params;
  const menu = getOutletMenu(slug);

  if (!menu) {
    notFound();
  }

  return <MenuPage menu={menu} />;
}
