# Ajan Kuralları — Türk Tarihi Web Platformu
- Teknoloji yığını: Next.js (App Router, TypeScript), Tailwind CSS, Supabase (Auth, Postgres, Storage), Zod.
- Önce mimari planı çıkar, kullanıcıya göster ve onay almadan kod yazmaya başlama.
- Dönem içeriklerini proje klasöründeki "Dönemlendirme Üzerine.pdf" belgesinden al; görseller için yalnızca public/ klasöründeki mevcut dosyaları kullan, uydurma dış görsel URL'si yazma.
- Forum okuması herkese açık, yazma/düzenleme/silme/yorum/beğeni işlemleri giriş gerektirir. Gönderilerde dönem seçimi isteğe bağlıdır (boş bırakılırsa "Genel / Serbest" görünür).
- Tüm yazma işlemlerinde sunucu tarafında Zod doğrulaması ve yetki kontrolü yap; Supabase RLS politikalarını etkinleştir.
- Görsel yüklemede maks. 3 MB ve gerçek dosya içeriği kontrolü uygula; gönderi silindiğinde görseli Supabase Storage'dan da sil.
- GEMINI_API_KEY ve Supabase service role anahtarını asla NEXT_PUBLIC_ önekiyle tanımlama; .env dosyalarını commit'leme, .env.example dosyasını repoda tut.
- "Çalışıyor" deme; npm run lint, npm run build ve canlı test adımlarının gerçek çıktısını göster.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
