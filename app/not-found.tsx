import Link from "next/link";
import { SiteLogo } from "@/components/site-logo";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col px-4 py-8">
      <SiteLogo />
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">Tidak ketemu</h1>
      <p className="mt-2 text-zinc-600">
        Halaman ini tidak ada. Kalau dari meja, cek lagi kodenya ya.
      </p>
      <Link
        href="/"
        className="mt-6 flex min-h-11 w-fit items-center rounded-2xl bg-brand px-4 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Kembali
      </Link>
    </main>
  );
}
