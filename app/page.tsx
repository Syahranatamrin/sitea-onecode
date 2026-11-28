import Link from "next/link";
import { SiteLogo } from "@/components/site-logo";
import { listOutlets } from "@/data/menu";

export default function Home() {
  const outlets = listOutlets();

  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col px-4 py-8">
      <SiteLogo />
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">Menu dari kode di meja</h1>
      <p className="mt-2 text-zinc-600">Satu kode di meja, satu halaman menu.</p>
      <ul className="mt-6 flex flex-col gap-3">
        {outlets.map((outlet) => (
          <li key={outlet.slug}>
            <Link
              href={`/${outlet.slug}`}
              className="flex min-h-11 items-center rounded-2xl bg-brand px-4 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {outlet.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
