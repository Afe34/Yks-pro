# YKS PRO

Modern, mobil uyumlu YKS çalışma paneli. Bu başlangıç sürümü A aşaması (kişisel kullanım) için hazırlanmıştır; veri modeli kullanıcı kimliği ve Row Level Security ile ileride B aşamasına genişletilebilir.

## Gereksinimler
- Node.js 20.9 veya üzeri
- Supabase projesi (bulut veritabanı ve kimlik doğrulama için)

## Kurulum
```bash
npm install
cp .env.example .env.local
```
`.env.local` dosyasına Supabase Project URL ve anon/publishable key değerlerini girin.

Supabase Dashboard > SQL Editor bölümünde `supabase/schema.sql` dosyasını çalıştırın.

Ardından:
```bash
npm run dev
```
Uygulama `http://localhost:3000` adresinde açılır.

## Mevcut durum
- [x] Next.js + TypeScript temel proje
- [x] Türkçe, responsive dashboard arayüzü
- [x] İstemci tarafında demo görev ekleme/tamamlama etkileşimi
- [x] Supabase browser/server istemci yardımcıları
- [x] Kullanıcıya özel tablolar ve RLS politikaları için SQL başlangıcı
- [ ] Supabase e-posta/Google oturum açma akışı
- [ ] Görevleri Supabase'e kalıcı kaydetme
- [ ] TYT/AYT/YDT müfredat ve konu ilerlemesi
- [ ] Deneme giriş ve analiz ekranı
- [ ] Pomodoro zamanlayıcı
- [ ] AI koçu için güvenli server-side API
- [ ] PWA ve bildirimler

## Güvenlik notları
- `service_role` anahtarını asla tarayıcıya veya GitHub deposuna koymayın.
- Yalnızca `NEXT_PUBLIC_SUPABASE_ANON_KEY` (veya publishable key) tarayıcı tarafında kullanılmalıdır.
- AI sağlayıcı anahtarları ileride yalnızca sunucu ortam değişkenlerinde tutulmalıdır.
- SQL şemasındaki RLS politikalarını kapatmayın.
- Bu sürümde dashboard verileri demo amaçlı yerel state'te tutulur; henüz buluta yazılmaz.

## Dağıtım
Next.js uygulamasını Vercel gibi Next.js destekleyen bir platforma dağıtın. GitHub Pages, Next.js'in sunucu özelliklerini ve Supabase SSR kimlik doğrulamasını doğrudan çalıştırmak için uygun değildir.
