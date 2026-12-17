# erdemuslu.com

Erdem Uslu'nun kişisel sitesi: night-indigo lacivert bir zeminde yüzen izometrik voxel diorama (sarı–lacivert–indigo paletli voxel ağaçlar, kamp ateşi, şövale, çizim yapan figür, kedi, fener ve kitaplar) eşliğindeki landing sayfası ve aynı dünyayı paylaşan `/ai-workflow` sayfası.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 (`src/app/globals.css` içinde tasarım token'ları ve bileşen stilleri)
- Three.js (raw WebGL voxel diorama with orthographic camera and shadow maps: `src/components/forest-scene.tsx`)
- `next/font` ile self-hosted Bricolage Grotesque, Literata ve Azeret Mono

## Geliştirme

```bash
yarn install
yarn dev
```

[http://localhost:3000](http://localhost:3000) adresini açın.

```bash
yarn build
yarn start
```

## Yapı

- `src/app/page.tsx` — landing sayfası kabuğu
- `src/components/home-experience.tsx` — hero, deneyim, yazılar, AI Workflow ve iletişim
- `src/components/forest-scene.tsx` — prosedürel voxel diorama, orthografik izometrik kamera, gölgeler ve döngüsel animasyonlar
- `src/components/site-nav.tsx` — indigo cam navigasyon ve dil kontrolü
- `src/data/site-content.ts` — TR/EN içerik, deneyim ve yazılar
- `src/app/ai-workflow/` — aynı görsel dille uyumlanan AI Workflow atölyesi
- `PRODUCT.md` / `DESIGN.md` — ürün gerçekleri ve tasarım sistemi
- `.impeccable/` — yön brief'i, tasarım sidecar'ı ve inceleme ekran görüntüleri
