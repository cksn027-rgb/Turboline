import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-turbo-line bg-turbo-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="text-2xl font-black tracking-tight">
          Turbo<span className="text-turbo-red">line</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-white/75 md:flex">
          <a href="#brands">Markalar</a>
          <a href="#products">Ürünler</a>
          <a href="#payment">Havale Ödeme</a>
          <a href="#contact">İletişim</a>
        </nav>
        <Link href="/admin" className="rounded-xl border border-turbo-line px-4 py-2 text-sm font-semibold hover:border-turbo-red">
          Admin Panel
        </Link>
      </div>
    </header>
  );
}
