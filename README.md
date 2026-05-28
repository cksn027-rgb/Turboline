# Turboline Next.js Admin Panel

Bu proje Turboline için hazırlanmış Next.js + Tailwind başlangıç sitesidir.

## İçerik
- Ana sayfa
- Premium ürün kartları
- BMW, Audi, Mercedes, Skoda, Porsche ürün datası
- Eski fiyat / yeni fiyat
- Piyasa altı fiyat rozeti
- Banka havalesi / EFT ödeme bölümü
- Admin panel: `/admin`
- Ürün yönetimi ekranı
- Havale sipariş takibi
- İletişim ve fax ayarları
- Müşteri memnuniyetleri, kişi resmi olmadan

## Çalıştırma
```bash
npm install
npm run dev
```

Tarayıcıda:
- Site: `http://localhost:3000`
- Admin: `http://localhost:3000/admin`

## Not
Bu sürüm statik/demo başlangıçtır. Butonlar ve formlar görsel olarak hazırdır.
Gerçek kayıt/düzenleme için sonraki aşamada database ve authentication eklenmelidir.


## Admin Giriş Bilgileri

Demo başlangıç girişi:
- Kullanıcı adı: `admin`
- Şifre: `Turboline2026!`

Giriş sayfası:
- `http://localhost:3000/admin/login`

Admin panel:
- `http://localhost:3000/admin`

Canlıya almadan önce `.env.example` dosyasını `.env.local` olarak kopyalayıp şifre hashini ve secret değerini değiştirmen önerilir.
