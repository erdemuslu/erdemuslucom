// Turkish copy for catalog content. catalog.json (erdemuslu/ai-workflow) is
// English-only; skills missing here fall back to their English text.

export interface SkillCopyTr {
  title: string;
  question: string;
  summary: string;
}

export const pipelineDescriptionsTr: Record<string, string> = {
  "feature-0-to-1":
    "Kod tabanını anlamaktan doğrulanmış PR'a kadar, git'e dahil edilmeyen .ai/ durum dosyalarıyla ilerleyen yapılandırılmış ve bağlamı temiz tutan akış.",
  "isolated-autopilot":
    "Ayrı bir git worktree içinde issue'dan PR'a uzanan otomatik akış; commit öncesinde senin test etmen için yalnızca bir kez durur.",
  "pre-pr-360-gate":
    "Dört farklı bakış açısını paralel ya da sıralı çalıştırıp tek bir hazırlık karnesinde birleştiren PR öncesi kalite kapısı.",
};

export const skillCopyTr: Record<string, SkillCopyTr> = {
  "erdemuslu-autopilot": {
    title: "İzole Görev Otopilotu",
    question:
      "Bu bug'ı ya da özelliği izole bir worktree'de uçtan uca teslim edip test etmem için bir kez durabilir misin?",
    summary:
      "İşi bug ya da özellik olarak sınıflar, git worktree oluşturur veya mevcut olanı kullanır; frame → spec → implement → review → side-effects → denetim adımlarını çalıştırır, dev sunucusunu ayağa kaldırır ve commit/push/PR öncesinde bir kez durur.",
  },
  "erdemuslu-frame": {
    title: "Kod Tabanını Bilen Problem Çerçeveleyici",
    question:
      "Kod yazmadan önce hangi ürün, sözleşme ve UX kararlarını kilitlemeliyiz?",
    summary:
      "Kod tabanını sessizce inceler, boşlukları ve uç durumları önerili A/B seçenekleriyle ortaya çıkarır, kilitlenen kararları .ai/decisions.md dosyasına yazar.",
  },
  "erdemuslu-spec": {
    title: "Teknik Spec & Atomik Görev Mimarı",
    question:
      "Tam olarak hangi dosyaları, tipleri, UX durumlarını ve sıralı görevleri inşa edeceğiz?",
    summary:
      "Kilitlenen kararları gerçek dosya yolları, TypeScript sözleşmeleri, UX garantileri ve 2–6 atomik görev içeren, uygulamaya hazır bir .ai/spec.md planına dönüştürür.",
  },
  "erdemuslu-implement": {
    title: "Spec Odaklı Üretim Geliştiricisi",
    question: ".ai/spec.md'yi kapsam kayması olmadan nasıl temiz uygularız?",
    summary:
      ".ai/spec.md içindeki bekleyen görevleri (tümü, adım adım ya da tek görev) sıkı kapsam disipliniyle, hazır UX/a11y kurallarıyla ve typecheck + lint kapısıyla geliştirir.",
  },
  "erdemuslu-walkthrough": {
    title: "Geliştirme Sonrası Kod Turu",
    question:
      "Ne inşa edildi, hangi mantıksal sırayla ve her seçim neden yapıldı?",
    summary:
      "Aktif diff'i okuma sırasıyla anlatarak ajan kodunun kara kutu kalmasını önler; kayıtlı ve çıkarımsal gerekçeleri ve dikkat edilecek noktaları ayırır.",
  },
  "erdemuslu-full-audit": {
    title: "360° Tam Denetim Orkestratörü",
    question:
      "Bu branch doğruluk, yan etki, UX ve güvenlik açısından PR açmaya hazır mı?",
    summary:
      "Review, side-effects, frontend-audit ve security-audit'i tek bir kapsamda çalıştırır ve bulguları Hazır / Dikkat Gerekli / Engelli karnesinde birleştirir.",
  },
  "erdemuslu-review": {
    title: "Sıkı Kod İncelemecisi",
    question: "Bu diff onaylanmalı mı, yoksa değişiklik için geri mi gönderilmeli?",
    summary:
      "7 sıkı mercek uygular (spec uyumu, çalışma zamanı hataları, sözleşmeler, tip kaçakları, güvenlik, mimari, performans); Approve / Request changes kararından önce her bulgu kanıtlanmak zorundadır.",
  },
  "erdemuslu-side-effects": {
    title: "Yan Etki & Etki Alanı Koruyucusu",
    question:
      "Bu değişiklik repodaki başka bir tüketiciyi ya da akışı sessizce bozabilir mi?",
    summary:
      "Değişen her paylaşılan yüzeyi (export, prop, stil, anahtar, route, config, bağımlılık) çıkarır, repodaki tüm tüketicilerini kontrol eder ve mevcut repo geneli kontrolleri çalıştırır.",
  },
  "erdemuslu-security-audit": {
    title: "OWASP Güvenlik Denetçisi",
    question:
      "Secret sızıntısı, injection yolu, auth/IDOR açığı ya da veri ifşası riski var mı?",
    summary:
      "Aktif diff'te (istenirse tüm repoda) güvenilmeyen girdileri izler; secret, XSS/injection, yetkilendirme açıkları, doğrulama boşlukları, kişisel veri ifşası ve riskli bağımlılıkları arar.",
  },
  "erdemuslu-pr-reviewer": {
    title: "GitHub PR Derin İncelemecisi",
    question: "Bu GitHub PR'ına hangi doğrulanmış satır yorumlarını bırakmalıyım?",
    summary:
      "gh CLI ile PR URL'inden salt okunur derin inceleme yapar: head dosyalarını ve çağıranları okur, yanlış pozitifleri eler, yapıştırmaya hazır satır yorumları üretir.",
  },
  "erdemuslu-qa-flow": {
    title: "QA Kullanıcı Akışı & Test Planı Üreticisi",
    question: "QA bu değişiklikleri adım adım nasıl test etmeli?",
    summary:
      "Mimari ve UI diff'lerini etkilenen route'lar, rol ön koşulları, örnek veri, tık tık adımlar, beklenen sonuçlar ve uç durumlarla kullanıcı yolculuklarına dönüştürür.",
  },
  "erdemuslu-frontend-audit": {
    title: "Frontend UX & a11y Denetçisi",
    question:
      "Bu UI diff'i temel WCAG, responsive düzen, UX durumları, SEO ve render hijyeninden geçiyor mu?",
    summary:
      "Frontend değişikliklerini erişilebilirlik engelleri, eksik loading/error/empty/disabled durumları, responsive taşmalar, SEO/meta, gereksiz render'lar ve bundle etkisi açısından denetler.",
  },
  "erdemuslu-ui-design": {
    title: "UI/UX Tasarım & Zanaat Yönetmeni",
    question:
      "Jenerik yapay zekâ klişelerine düşmeden tutarlı bir arayüzü nasıl tasarlar, cilalar, eleştirir ya da belgelerim?",
    summary:
      "React/Next.js + Tailwind için kademeli yüklenen tasarım sistemi: 4 yüzey modu, 3 kalibrasyon kadranı, anti-slop korumaları, UX metin yazarlığı ve DESIGN.md çıkarımı.",
  },
  "erdemuslu-react-best-practices": {
    title: "React & Next.js En İyi Pratikleri",
    question:
      "Bu React/Next.js kodu üretim seviyesi performans ve mimari standartlarına uyuyor mu?",
    summary:
      "10 kategoride önceliklendirilmiş, ihtiyaç anında yüklenen başvuru rehberi: waterfall, bundle, RSC, TypeScript, TanStack Query, Zustand, re-render, hydration, Tailwind ve sıcak JS yolları.",
  },
  "erdemuslu-perf-audit": {
    title: "Tarayıcı Donması & Performans Profilleyicisi",
    question:
      "Bu sayfa ya da etkileşim neden tarayıcıyı donduruyor veya bellek sızdırıyor?",
    summary:
      "Ana thread'i bloklayan senkron işleri, re-render fırtınalarını, layout thrashing'i, bellek sızıntılarını ve bundle yükünü teşhis eder; Önce → Sonra yamaları ve canlı ölçüm planı sunar.",
  },
  "erdemuslu-prototype": {
    title: "Kullan-At UI & State Prototipçisi",
    question:
      "Storybook olmadan UI yönlerini hızla nasıl karşılaştırır ya da bir state akışını nasıl doğrularız?",
    summary:
      "Geçici bir route'ta git'e dahil edilmeyen, açılıp kapatılabilir A/B/C UI varyasyonları ya da canlı JSON state izleyicili tek dosyalık bir HTML state makinesi kurar.",
  },
  "erdemuslu-commit": {
    title: "Branch & Atomik Commit Uzmanı",
    question:
      "Hassas dosyaları yanlışlıkla stage'lemeden temiz bir branch ve atomik Conventional Commit'leri nasıl oluştururum?",
    summary:
      "Base branch'teysen yeni branch açar, değişiklikleri tek ya da bölünmüş Conventional Commit'lere gruplar, .ai/ ve .env dosyalarına karşı korur, onay bekler ve asla kendiliğinden push etmez.",
  },
  "erdemuslu-pr": {
    title: "Akıllı PR Açıklaması & Risk Analizcisi",
    question:
      "Birleştirme riskini net gösteren, yüksek sinyalli bir PR açıklamasını nasıl yazarım?",
    summary:
      "En küçük görsel özet, önce/sonra kanıtı ve Birleştirme Riski (tek yönlü/iki yönlü kapı + etki alanı) içeren kısa bir PR başlığı ve açıklaması üretir.",
  },
  "erdemuslu-smart-rebase": {
    title: "Güvenli Git Rebase & Çakışma Çözücü",
    question:
      "Base branch'e iş kaybetmeden ve otomatik push etmeden temiz bir rebase nasıl yaparım?",
    summary:
      "Tarihli bir yedek branch oluşturur, base'i yerelde günceller, --autostash ile rebase eder, çakışmaları anlamsal olarak çözer, yerelde doğrular ve asla kendiliğinden push etmez.",
  },
  "erdemuslu-root-cause": {
    title: "Git Regresyon Avcısı & Kök Neden Ayıklayıcı",
    question: "Bunu hangi commit ya da değişiklik bozdu ve en güvenli çözüm ne?",
    summary:
      "Hataları önce git geçmişinden araştırır (çalışma ağacı, branch logu, blame, pickaxe, bisect) ve cerrahi bir yama, güvenli bir revert ya da sıfırdan çözüm planı sunar.",
  },
  "erdemuslu-diff-tasks": {
    title: "Koddan Göreve Tersine Üretici",
    question:
      "Halihazırda yazılmış branch değişikliklerini ürün seviyesinde temiz görevlere nasıl dönüştürürüm?",
    summary:
      "Aktif kod diff'lerini kod referansı içermeyen, ürün dilinde Jira/Linear/GitHub görev ve alt görevlerine çevirir; onay gelene kadar yalnızca taslak üretir.",
  },
  "erdemuslu-doc": {
    title: "Derinlemesine Özellik Analizcisi & Belgeleyici",
    question: "Bu özellik ya da modül uçtan uca gerçekte nasıl çalışıyor?",
    summary:
      "Kod tabanında baştan sona 360° iz sürer; file:line referansları, Mermaid akış diyagramları, gizli iş kuralları ve etkileşimli kayıt yeri seçimiyle belge üretir.",
  },
  "erdemuslu-research": {
    title: "Yüksek Güvenilirlikli Teknik Araştırmacı",
    question:
      "Bu kütüphane ya da API, bizim kurulu sürümümüzde gerçekte nasıl davranıyor?",
    summary:
      "Teknik soruları repodaki tam sürümlere sabitlenmiş birincil kaynaklardan (yerel node_modules tipleri/kaynağı, resmi dokümanlar, sürüm notları, resmi issue'lar) cevaplar.",
  },
};
