# Paytak Labs sitesi

- `docs/` yayımlanan site. Buradaki `.html` dosyalarını elle değiştirme, üretiliyorlar.
- `araclar/stil.css` görünüm. `node araclar/site.mjs` bunu eski telefonlar için yedek değerler ekleyerek `docs/stil.css` olarak yazar.
- `docs/site.js` hareket. Elle düzenlenir; eski telefonların bilmediği yeni yazım kullanılmaz (dosyanın başındaki not).
- `araclar/site.mjs` bütün metinler, linkler, logo. Değiştirdikten sonra: `node araclar/site.mjs`
- `araclar/dunya.mjs` sitenin kendi arka plani: buzullar, deniz alti, penguenler (oyunlardan çizim kullanmaz)
- `araclar/sahneler.mjs` oyunların pencerelerindeki sahneler ve konuşan karakterler
- `araclar/hazirla.py` görselleri ve yazı tiplerini `Desktop/GameStudio` içinden alır: `python araclar/hazirla.py`

`araclar/site.mjs` dosyasının başında: site adresi (`ADRES`), sosyal medya (`SOSYAL`), Google Play linkleri (`MAGAZA`).

KVKK aydınlatma metnindeki veri sorumlusu adı `araclar/site.mjs` içindeki `SORUMLU`.
Tester başvuruları: `araclar/basvuru.gs` bir Google E-Tablosuna bağlı Apps Script. Web uygulaması adresi `araclar/site.mjs` içindeki `BASVURU`ya yazılınca form ve bağlantıları siteye eklenir; boşken eklenmez. Betik e-posta göndermez; betik değişince Apps Script'te yeni sürüm dağıtılmalı.
AdMob satırı `docs/app-ads.txt` dosyasında; iki oyun aynı hesabı kullanır.
Oyunların siteden istedikleri `istem-*/istem.md` dosyalarında. İşe başlarken oku; bu klasörleri yayınlanan depoya koyma.
Kendi alan adı alınırsa `docs/CNAME` dosyasına yalnızca alan adı yazılır ve `ADRES` güncellenir.
