# Siber Biyogüvenlik Akademi

Laboratuvar siber biyogüvenliği için Türkçe/İngilizce eğitim portalı: sıralı 9 modül, sınavlar, tamamlama belgesi, etkileşimli uygulamalı uzman kademesi, sunumlar, araçlar ve NIST CSF 2.0 değerlendirmesi.

## Çalıştırma

```bash
npm install
npm run dev
```

Adres: http://localhost:4321

Yayın için: `npm run build` (çıktı `dist/`).

## Yapı
- `src/` arayüz (`views/`, `style.css`)
- `src/labs/` uzman kademesindeki etkileşimli uygulamalar
- `public/data/` ders, soru ve sunum verileri (`uzman*.js` uzman kademesi)
- `public/js/` yönlendirme, değerlendirme motoru, araçlar
- `public/sunumlar/` slaytlar ve oynatıcı
- `scripts/` kapak görselleri, uçtan uca denemeler (`e2e.cjs` temel eğitim, `e2e-uzman.cjs` uzman kademesi, `e2e-sunum.cjs` bütün sunumlar)
