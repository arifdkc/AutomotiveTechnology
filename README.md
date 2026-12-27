# AutomotiveTechnology

https://otomotivteknolojileri.com sitesinin kaynak kodu (React + Vite).

## Komutlar

- `npm run dev`: geliştirme sunucusu
- `npm run build`: siteyi `dist/` içine üretir (her sayfa için hazır HTML, `404.html` ve `sitemap.xml` dahil)
- `npm run deploy`: build alır ve yayına gönderir

## Yeni yazı ekleme

1. `src/content/blogs/sablon.md` dosyasını aynı klasörde kopyalayın. Dosya adı adres olur: `abs-nedir.md` → `/blogs/abs-nedir`. Yalnızca küçük harf (a-z), rakam ve tire kullanın.
2. Üst bilgiyi doldurun:

   | Alan | Açıklama |
   | --- | --- |
   | `title` | Yazı başlığı |
   | `description` | Kartta ve arama sonuçlarında görünen özet |
   | `date` | Yayın tarihi, `YYYY-AA-GG` |
   | `category` | `nedir`, `karşılaştırma`, `haber` veya `rehber` |
   | `audience` | `rehber` (kullanıcı rehberi, koyu görünüm) veya `teknik` (teknik makale, açık görünüm) |
   | `image` | Kapak görseli, ör. `/abs.webp` (dosyayı `public/` içine koyun, 300 KB'ı aşmasın) |
   | `draft` | `true` ise yazı yayımlanmaz; yayımlamak için `false` yapın veya satırı silin |

3. Metni Markdown ile yazın. Başlıklar `##` ile başlasın; sayfanın ana başlığı `title` alanından gelir. En başa yazılan `## Kısa özet` bölümü ayrı bir kutuda gösterilir.
4. `npm run dev` ile kontrol edin, ardından `npm run build` çalıştırın. Hatalı bir alan varsa build, dosya adını söyleyerek durur.

Rota, liste kartları ve sitemap kaydı kendiliğinden oluşur. JSX ile yazılmış sayfaların bilgileri `src/content/pages.js` dosyasındadır.

## Görünüm

Renkler ve yazı tipleri `src/index.css` içindeki iki temadan gelir: `theme-dark` (kullanıcı rehberi) ve `theme-light` (teknik makaleler, simülasyon listesi, sözlük). Yazıların ortak düzeni `src/components/article` klasöründedir.

## Sözlüğe terim ekleme

Sözlük (`/vocabulary`) `src/content/glossary.js` dosyasından beslenir. İlgili kategorinin `terms` listesine bir kayıt ekleyin:

| Alan | Açıklama |
| --- | --- |
| `id` | Terimin adresi, ör. `abs` → `/vocabulary#abs`. Küçük harf (a-z), rakam ve tire |
| `tr`, `en` | Türkçe ve İngilizce adı |
| `abbr` | Kısaltma (isteğe bağlı) |
| `desc` | Herkesin anlayacağı kısa açıklama |
| `detail` | Teknik ayrıntı |
| `source` | Aynı dosyadaki `SOURCES` listesinden bir anahtar. Resmî kurum, standart, hakemli yayın veya üretici teknik belgesi olsun; haber sitesi kullanılmaz |
| `related` | İlgili terimlerin `id` değerleri (isteğe bağlı) |
| `link` | Sitedeki ilgili yazı veya simülasyon (isteğe bağlı) |

Sayaçlar, harf dizini ve arama kendiliğinden güncellenir. `npm run build`, tekrarlanan `id`, eksik alan ve karşılığı olmayan kaynak ya da ilgili terim bulursa durur.
