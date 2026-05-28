import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { allProducts, brands, categories } from "@/lib/products";
import testimonials from "@/data/testimonials.json";

const featured = allProducts.slice(0, 8);

export default function HomePage() {
  return (
    <main>
      <Header />

      <section className="relative overflow-hidden border-b border-turbo-line">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#e11d2e33,transparent_35%),linear-gradient(135deg,#07090d,#111827)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-turbo-red">Premium Alman Araç Parçaları</p>
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Turboline ile doğru parçayı hızlı bul.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/65">
              BMW, Audi, Mercedes, Skoda ve Porsche için OEM kalite, piyasa altı fiyatlı yedek parçalar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#products" className="btn">Ürünleri İncele</a>
              <a href="#payment" className="rounded-xl border border-turbo-line px-5 py-3 text-sm font-bold hover:border-turbo-red">Havale Bilgisi</a>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-xl font-black">Aracına Uygun Parçayı Bul</h2>
            <div className="mt-5 grid gap-3">
              <select className="input"><option>Marka seç</option>{brands.map((b) => <option key={b}>{b}</option>)}</select>
              <select className="input"><option>Kategori seç</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>
              <input className="input" placeholder="OEM kodu veya parça adı yaz" />
              <button className="btn">Parça Ara</button>
            </div>
          </div>
        </div>
      </section>

      <section id="brands" className="mx-auto max-w-7xl px-5 py-14">
        <h2 className="text-3xl font-black">Markalar</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">
          {["BMW", "Audi", "Mercedes", "Skoda", "Porsche"].map((brand) => (
            <div key={brand} className="card p-6 text-center text-xl font-black hover:border-turbo-red">{brand}</div>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-5 py-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-black">Öne Çıkan Ürünler</h2>
            <p className="mt-2 text-white/60">Eski fiyat, yeni fiyat ve piyasa altı fiyat etiketi ürün kartında görünür.</p>
          </div>
          <input className="input max-w-sm" placeholder="Ürün ara..." />
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section id="payment" className="mx-auto max-w-7xl px-5 py-14">
        <div className="card grid gap-8 p-8 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-turbo-red">Ödeme</p>
            <h2 className="mt-2 text-3xl font-black">Banka Havalesi / EFT</h2>
            <p className="mt-4 text-white/65">
              Sipariş tamamlandıktan sonra IBAN bilgisi gösterilir. Açıklama kısmına sipariş numarası yazılmalıdır.
              Ödeme onaylandıktan sonra ürünler kargoya verilir.
            </p>
          </div>
          <div className="rounded-2xl border border-turbo-line bg-turbo-black p-5">
            <p className="text-sm text-white/50">Örnek hesap bilgisi</p>
            <p className="mt-3 text-xl font-black">TURBOLINE OTOMOTİV</p>
            <p className="mt-2 font-mono text-turbo-red">TR00 0000 0000 0000 0000 0000 00</p>
            <p className="mt-4 text-sm text-white/60">Açıklama: TL-XXXX sipariş numarası</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14">
        <h2 className="text-3xl font-black">Müşteri Memnuniyetleri</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card p-6">
              <p className="text-turbo-red">{"★".repeat(t.rating)}</p>
              <p className="mt-4 text-white/70">“{t.comment}”</p>
              <p className="mt-4 text-sm font-bold">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="border-t border-turbo-line bg-black px-5 py-10">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          <div>
            <p className="text-2xl font-black">Turbo<span className="text-turbo-red">line</span></p>
            <p className="mt-3 text-sm text-white/55">Premium oto yedek parça tedariki.</p>
          </div>
          <div className="text-sm text-white/65">
            <p>İletişim: <strong className="text-white">0212 332 98 87</strong></p>
            <p>Fax: <strong className="text-white">0212 332 45 46</strong></p>
          </div>
          <div className="text-sm text-white/45">WhatsApp sipariş hattı bulunmamaktadır.</div>
        </div>
      </footer>
    </main>
  );
}
