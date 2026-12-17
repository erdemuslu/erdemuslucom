# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Erdem Uslu'nun çalışmalarını değerlendiren iş ortakları, ekip arkadaşları, işe alım görüşmecileri ve Erdem'in çalışma tarzını merak eden ziyaretçiler. Ziyaretçi hem profesyonel kimliğini hem de sakin, üretken kişisel tarafını tek bir deneyimde görür.

## Product Purpose

erdemuslu.com, Erdem Uslu'nun Frontend Lead ve AI-native geliştirme pratiğini, deneyimini ve yazılarını sunan kişisel web sitesidir. Amaç, ziyaretçinin deneyimi ve AI Workflow çalışmasını hızla anlamasını, aynı anda özenle kurulmuş sakin bir görsel dünyanın içinde kalmasını sağlamaktır.

## Positioning

Sıradan bir CV/portfolyo sayfası yerine, night-indigo bir düz lacivert-indigo gece zemini üzerinde yüzen izometrik voxel diorama: altın sarısı, lacivert ve indigo tonlarında voxel ağaçlar, kamp ateşi, şövale üzerinde minyatür bir gece manzarası resmi, defterine çizim yapan orta yaşlı bir figür, ateşin yanında kıvrılmış bir kedi, fener, kitap yığını ve çiçekli çayır. Profesyonel kayıt ve bağlantılar bu dünyanın lacivert cam panelleri üzerinde okunur.

## Operating Context

- Mevcut site Next.js 15 App Router, React 19, Tailwind CSS 4 ve Three.js ile çalışır.
- Ana sayfa hero, Deneyim, Notlar, AI Workflow ve İletişim akışını; `/ai-workflow` sayfası açık kaynaklı AI workflow kataloğunu (beceriler, ritüeller, pipeline'lar) sunar.
- Site TR/EN dil değiştirmeyi destekler; içerik iki dilde tutulur.
- AI workflow kataloğu GitHub'dan çekilir ve çevrimdışı durumda repodaki yedek JSON'a düşer.
- Ziyaretçiler masaüstü ve mobil web tarayıcılarından erişir.
- Site ses çalmaz; müzik, ses efekti veya otomatik oynatılan medya yoktur.

## Capabilities and Constraints

- Landing sayfası ve uyumlu alt sayfalar yeniden tasarlanır.
- Yeni deneyim, gerçek WebGL/3D voxel diorama (izometrik orthografik kamera, gölgeler, sıcak ateş/fener ışığı) ve göze batmayan döngüsel hareket içerir.
- Mevcut biyografi, deneyim, yazı bağlantıları, iletişim adresleri, AI workflow kataloğu ve TR/EN içerik korunur.
- Kişisel ilham temaları sitede isim, sekme, başlık veya birebir nesne ikonu olarak geçmez.
- Ev/kulübe sahnesi kullanılmaz; sahne açık havada kurulmuş gece atölyesidir.
- Yeni içerik uydurulmaz; doğrulanmamış deneyim, müşteri, ölçüm veya ödül eklenmez.
- Web performansı, mobil uyumluluk ve erişilebilirlik korunur.

## Brand Commitments

- Kullanıcının onayladığı görsel yön: night-indigo lacivert zemin üzerinde izometrik voxel diorama; referans görseldeki gibi yüksek çizim kalitesi, sarı–lacivert–indigo ağırlıklı renk paleti, zengin minyatür detay ve net voxel estetiği.
- Sahnede orta yaşlı bir figür ateşin yanında oturup çizim yapar; şövale, kedi, fener, kitaplar ve çiçekli çayır kompozisyonu tamamlar.
- Ana karakter: uzman + meraklı insan; frontend liderliği ve AI-native iş kimliği girişte güçlü kalır.
- Mevcut kişisel marka adı: Erdem Uslu.

## Evidence on Hand

- `src/app/page.tsx`: biyografi, deneyim listesi, blog yazıları, yetenekler, iletişim ve sosyal bağlantılar.
- `src/app/ai-workflow/page.tsx` ve `src/components/ai-workflow-showcase.tsx`: AI workflow arayüzü.
- `src/data/ai-workflow-fallback.json`, `src/data/ai-workflow-tr.ts`: workflow kataloğu ve Türkçe çeviriler.
- `public/erdem_uslu.jpg`: mevcut portre fotoğrafı.
- Gerçek müşteri referansı, ödül veya vaka çalışması verisi mevcut değildir; bunlar üretilmemelidir.

## Product Principles

- Merak ettir, anlatmak yerine keşfettir.
- Profesyonel gerçeklik ile kişisel sıcaklık aynı dünyada yaşasın.
- Sakinlik bir lüks değil, deneyimin ana malzemesidir.
- Her hareket göze batmadan, kendi ritminde aksın.
- İçerik ve erişilebilirlik, görsel gösterinin önünde gelir.

## Accessibility & Inclusion

- Klavye ile gezinme, görünür odak durumları ve anlamlı kontrast korunur.
- Hareket azaltma tercihi (`prefers-reduced-motion`) desteklenir; voxel diorama bu durumda durur ve kamera geçişleri anlık olur.
- WebGL kullanılamadığında night-indigo zemin ve okunabilir içerik kalır.
