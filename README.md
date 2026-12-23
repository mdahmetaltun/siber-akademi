# Siber Biyogüvenlik Akademi

Laboratuvar siber biyogüvenliği için Türkçe/İngilizce eğitim portalı: sıralı 8 modül, sınavlar, tamamlama belgesi, sunumlar, araçlar ve NIST CSF 2.0 değerlendirmesi.

## Çalıştırma

```bash
npm install
npm run dev
```

Adres: http://localhost:4321

Yayın için: `npm run build` (çıktı `dist/`).

## Yapı
- `src/` arayüz (`views/`, `style.css`)
- `public/data/` ders, soru ve sunum verileri
- `public/js/` yönlendirme, değerlendirme motoru, araçlar
- `public/sunumlar/` slaytlar ve oynatıcı
- `scripts/` kapak görselleri, uçtan uca deneme
