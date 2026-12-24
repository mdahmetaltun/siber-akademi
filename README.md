# Siber Biyogüvenlik Akademi

Laboratuvar siber biyogüvenliği için Türkçe/İngilizce eğitim portalı: üç kademede 17 modül, derslerin içinde etkileşimli uygulamalar, gerekçeli sınavlar, iki tamamlama belgesi (modül 1–9 ve 10–17), sunumlar, araçlar ve NIST CSF 2.0 değerlendirmesi.

## Çalıştırma

```bash
npm install
npm run dev
```

Adres: http://localhost:4321

Yayın için: `npm run build` (çıktı `dist/`).

## Giriş
Portal Firebase Authentication ile korunur (`src/firebase.js`): e-posta/parola ile kayıt ve giriş, Google ile giriş, parola sıfırlama. Firebase konsolunda **Authentication → Sign-in method** altında Email/Password ve Google sağlayıcıları açık olmalı; **Settings → Authorized domains** listesinde `localhost` ve yayın alan adı bulunmalıdır.

İlerleme, yanıtlar ve araç kayıtları giriş yapan kullanıcının uid'siyle (`cbs.u.<uid>.*`) yalnız o tarayıcıda saklanır; dil ve tema cihaz genelidir. Çıkışta kullanıcı verileri ayrılır. `scripts/e2e*.cjs` betikleri artık giriş ister.

## Yayın, belge doğrulama ve istatistik
Yayın `firebase deploy` ile yapılır (`firebase.json`); önce `npm run release-check` çalışır ve `src/site.js` içindeki `CONTACT` boşsa ya da istenmeyen ifadeler geri gelmişse yayını durdurur. Google Analytics kullanılmaz.

- **Doğrulama:** Belge kaydı yalnız kullanıcının onayıyla Firestore'a yazılır (`src/cloud.js`): `certificates/{kod}` = ad, tarih, seviye. `/verify?kod=…` (`verify.html`) girişsiz açılır. Kişi ve kademe başına tek kayıt vardır; ad değişince eski kod geçersiz olur. Sınav tarayıcıda puanlandığından kayıt, sonucun bağımsız kanıtı değildir.
- **İstatistik:** Onay verenler için `participants/{uid}` yalnız katılım zamanı, deneme sayısı ve geçti/geçmedi tutar. **Yönetim** menüsü yalnız `admins/{uid}` belgesi olan hesapta görünür; bu belge Firebase konsolundan elle eklenir.
- **Yerel deneme:** `firebase emulators:start --only auth,firestore` ve `VITE_EMULATOR=1 npm run dev`.

## Marka
Logo ve palet `public/brand/` ile `src/style.css` içindeki değişkenlerden gelir: Cloud White `#F5F7FF`, Ink `#1D2554`, Electric Violet `#5B47FF`, Cyber Turquoise `#19E3C8`, Bio Pink `#FF3D8B`, Sun Amber `#FFB627`. Başlıklar ve gövde Sora, etiket ve teknik ayrıntılar IBM Plex Mono'dur (yerel `@fontsource` paketleri). Arayüzdeki marka, satır içi SVG amblem (`src/emblem.js`) ile tema uyumlu `word-light.svg`/`word-dark.svg` kelime markasından oluşur: amblem hafifçe sallanır, yaprakları yavaşça açılıp kapanır. `public/brand/logo-light.svg` ve `logo-dark.svg` tam kilitli yedek sürümlerdir; hareketi azaltma tercihinde animasyonlar durur. Belge tuvali aynı renkleri kullanır.

## Öğrenme yolları, kazanımlar ve geri bildirim
Eğitim panelinde beş rol bazlı yol seçilebilir (`src/content.js` → `PATHS`). Seçilen yoldaki modüller sıra beklemeden açılır; tamamlama belgesi 1–9. modülleri ve final sınavını, uzman belgesi 10–17. modülleri ve kendi sınavını ister. Her modülün tahmini süresi, güncelleme tarihi ve öğrenme kazanımları sınav öncesi ekranında gösterilir. Modül sonundaki "yararlı oldu mu?" yanıtı kullanıcının uid'si altındaki ilerleme kaydında (`feedback`) saklanır.

## Görsel anlatımlar ve videolar
Derslerin içine, konuyu adım adım canlandıran sahne tabanlı görsel anlatımlar yerleştirilir. Sahneler deterministik bir SVG çizim motoruyla 960×540 koordinatında üretilir (`src/visuals/engine.js`); her sahne `{ dur, title, caption, steps, draw(t, lang) }` biçimindedir ve aynı `draw` işlevi hem sayfadaki oynatıcıyı hem de üretilen MP4'leri besler.

- `src/visuals/catalog.js` — 15 sahnenin kaydı (`SCENES`), modül/ders eşlemesi (`PLACEMENT`) ve vurgu renkleri (`ACCENTS`).
- `src/visuals/scenes-core.js`, `scenes-expert-core.js`, `scenes-expert-uzman.js` — sahne çizimleri (Türkçe/İngilizce metinler dahil).
- `src/visuals/index.js` — oynatıcı: görünürken kendiliğinden oynatma, oynat/duraklat, adım ileri/geri, zaman çizelgesi, büyütme (Esc ile çıkış), azaltılmış harekette sabit son kare; üretilmiş video varsa "Videoyu izle" düğmesiyle MP4 oynatma.
- Ders metninde `!visual <sahne>|<altyazı>` yazımı da desteklenir; eşlemedeki derslere figür otomatik eklenir.

Ders metinlerine dokunmadan eşleme değiştirmek için `src/visuals/catalog.js` → `PLACEMENT`; yeni sahne için ilgili `scenes-*.js` dosyasına ekleyip `SCENES` nesnesine alın. Yeni sahnenin Türkçe ve İngilizce metinleri `L(lang, 'tr', 'en')` ile verilir.

Video üretimi sistemde Chrome/Chromium ve `ffmpeg` ister:

```bash
npm run visuals:list                              # sahneleri, süreleri ve yerleşimleri listele
npm run visuals                                   # tüm sahneleri TR + EN, 1280×720 20 fps üret
npm run visuals -- --only kesisme,faktorler --lang tr
npm run visuals -- --fps 24 --width 1920 --height 1080 --only ilkSaat --lang en
```

Betik Vite geliştirici sunucusunu geçici açar, `visual.html` üzerinde sahneleri kare kare çizer, `public/media/clips/<sahne>-<dil>.mp4` (H.264, `faststart`) ve `public/media/posters/<sahne>-<dil>.jpg` dosyalarını yazar, `public/media/clips/manifest.json` kaydını günceller. `CHROME_PATH` ve `FFMPEG_PATH` ortam değişkenleriyle araç yolları değiştirilebilir. Manifest yayına `public/` ile birlikte gider; ders sayfası manifest gelene kadar yalnız canlı animasyonu gösterir.

## Yapı
- `src/` arayüz (`views/`, `style.css`), `emblem.js` amblemi, `content.js` kazanım ve yolları
- `src/visuals/` görsel anlatım motoru, sahneler ve oynatıcı; `visual.html` üretim sayfası
- `public/media/` üretilmiş videolar ve afişler (`scripts/visuals.mjs` çıktısı)
- `src/labs/` derslerin içindeki etkileşimli uygulamalar
- `public/data/` ders, soru ve sunum verileri (`ders-*.js` modül 1–9, `uzman*.js` modül 10–17)
- `public/js/` yönlendirme, değerlendirme motoru, araçlar
- `public/sunumlar/` slaytlar ve oynatıcı
- `scripts/` kapak görselleri, uçtan uca denemeler (`e2e.cjs` temel eğitim, `e2e-dersler.cjs` modül 1–9 ve 12–17 dersleri ve uygulamaları, `e2e-uzman.cjs` modül 10–11, uzman sınavı ve belgesi, `e2e-sunum.cjs` bütün sunumlar)
