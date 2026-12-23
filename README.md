# Siber Biyogüvenlik Akademi

Laboratuvar siber biyogüvenliği için Türkçe/İngilizce eğitim portalı: üç kademede 17 modül, derslerin içinde etkileşimli uygulamalar, gerekçeli sınavlar, iki tamamlama belgesi (modül 1–9 ve 10–17), sunumlar, araçlar ve NIST CSF 2.0 değerlendirmesi.

## Çalıştırma

```bash
npm install
npm run dev
```

Adres: http://localhost:4321

Yayın için: `npm run build` (çıktı `dist/`).

## Yapı
- `src/` arayüz (`views/`, `style.css`)
- `src/labs/` derslerin içindeki etkileşimli uygulamalar
- `public/data/` ders, soru ve sunum verileri (`ders-*.js` modül 1–9, `uzman*.js` modül 10–17)
- `public/js/` yönlendirme, değerlendirme motoru, araçlar
- `public/sunumlar/` slaytlar ve oynatıcı
- `scripts/` kapak görselleri, uçtan uca denemeler (`e2e.cjs` temel eğitim, `e2e-dersler.cjs` modül 1–9 ve 12–17 dersleri ve uygulamaları, `e2e-uzman.cjs` modül 10–11, uzman sınavı ve belgesi, `e2e-sunum.cjs` bütün sunumlar)
