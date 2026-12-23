// Siteyi docs/ icine uretir. Calistir: node araclar/site.mjs
// Metinler ve linkler bu dosyanin ust kisminda; degistirip yeniden calistirmak yeterli.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { kafe_sahnesi, kulube_sahnesi } from './sahneler.mjs'
import { ufuk, izler, deniz, cerceve, baligi } from './dunya.mjs'

const ADRES = 'https://paytaklabs.github.io' // kendi alan adin olunca burayi degistir
const EPOSTA = 'paytaklabs@gmail.com'
const SOSYAL = [] // ornek: ['Instagram', 'https://instagram.com/...']
const MAGAZA = { kafe: '', kulube: '' } // Google Play linkleri gelince buraya
const TARIH = { tr: '23 Aralık 2026', en: 'December 23, 2026' }

const YOL = {
  tr: { ana: '', kafe: 'kafe/', kulube: 'kulube/', gizli: 'gizlilik/' },
  en: { ana: 'en/', kafe: 'en/cafe/', kulube: 'en/lodge/', gizli: 'privacy/' },
}

const M = {
  tr: {
    diger: 'English', oyunlar: 'Oyunlar', iletisim: 'İletişim', anasayfa: 'Paytak Labs ana sayfa',
    tanim: 'Paytak Labs, küçük bir mobil oyun stüdyosu. Oyunlarımız: Penguenin Yağmurlu Kafesi ve Penguen Kakao Kulübesi.',
    giris: 'Küçük bir mobil oyun stüdyosuyuz. İki oyunumuz var. İkisinde de kafeyi penguenler işletiyor.',
    git: 'Oyunun sitesine git', oyna: 'Pengueni gezdir, sudan zıplayan balıkları yakala', sayac: 'balık', herkes: 'Herkes geldi!',
    soz: { kafe: ['Gece uzun, kelimeler az…', 'Köpüğe ne çizelim?', 'Yola çıkmadan bir kahve lütfen.', 'Mırr.'], kulube: ['Hoş geldiniz!', 'Siparişiniz geliyor!', 'Künefe hazır!', 'Bir kakao daha lütfen.'] },
    selam: 'Merhaba,', imza: 'Paytak Labs', yakinda: 'Android için hazırlanıyor', indir: "Google Play'den indir",
    sozluk: 'İki yana yalpalayarak yürüyen. Penguen gibi.', tur: 'sıfat',
    hakkinda: 'Adımız buradan geliyor. Penguenleri de bu yüzden seviyoruz. Oyunlarımız, birkaç dakikalığına bile uğrayabileceğin, internetsiz de oynanan yerler.',
    yaz: 'Bir hata mı buldun, bir fikrin mi var? Yaz bize.', gizlilik: 'Gizlilik politikası', guncel: 'Son güncelleme',
    ekranlar: 'Oyundan görüntüler', digerOyun: 'Öteki oyunumuz', yok: 'Bu sayfa başka yöne yürümüş.', don: 'Ana sayfaya dön',
    kafe: {
      ad: 'Penguenin Yağmurlu Kafesi',
      kisa: 'Dışarıda yağmur, içeride kahve kokusu. Kahveyi demle, köpüğe resim çiz, müdavimlerinle dost ol.',
      uzun: 'Dışarıda yağmur yağıyor, içeride kahve kokusu var. Sen bu küçük kafenin penguen baristasısın.',
      ekran: ['Sipariş veren Baykuş', 'Espresso makinesinde kahve', 'Köpüğe çizilen kalp', 'Hazır fincan', 'Karlı günde Tilki', 'Tilki’den gelen mektup', 'Kafenin kedisi Tekir', 'Kafeyi düzenleme ekranı'],
      baslik: 'Süre yok, can yok, kaybetmek yok',
      p: ['Çekirdeği öğüt, sütü köpürt, köpüğün üstüne istediğini çiz. Tek parmak yeter. Çizimlerin anı albümünde saklanır.',
        'Kendi içeceğini yarat, pencere önünde ot yetiştir, kafeni düzenle. Kedinle de vakit geçir, o bir şey istemiyor.',
        'Reklam aniden çıkmaz; yalnızca sen ek bir ödül istersen açılır.'],
      kbaslik: 'Müdavimler',
      kmetin: 'Onlarla dost oldukça posta kutuna el yazısı mektuplar gelir. Mektuplarda kırk yıllık bir sır var.',
      kisiler: [['owl', 'Baykuş', 'Yorgun.'], ['fox', 'Tilki', 'Yola çıkıyor.'], ['turtle', 'Kaplumbağa', 'Acelesi yok.'], ['cafe_cat_sit', 'Tekir', 'Bir şey istemiyor.']],
    },
    kulube: {
      ad: 'Penguen Kakao Kulübesi',
      kisa: 'Mina, dedesinden karlı bir dağ kulübesi devraldı. Pişir, servis et, kulübeyi dağın en sevilen kafesine dönüştür.',
      uzun: 'Mina, dedesinden karlı bir dağ kulübesi devraldı. Tozlu, küçük ama sıcacık. Ona yardım et.',
      ekran: ['Kafenin kalabalık salonu', 'Göl kenarındaki ikinci kulübe', 'Tamamlanmış büyük projeler', 'Dağın tepesindeki gözlemevi'],
      baslik: 'Tozlu bir kulübeden dağın en sevilen kafesine',
      p: ['Sıcak kakaodan künefeye, dünyanın dört yanından tarifler aç. Yoğun saatlerde yetiş, servis serini uzat, bahşişleri katla.',
        'Masaları ve dekorları istediğin gibi yerleştir. Terasını, bahçeni ve göl kenarındaki ikinci kulübeni aç, sonra dağın tepesindeki gözlemevine çık.',
        'Müdavimlerin hikâyelerini dinle; giderken sana bir armağan bırakırlar. Mina’nın gardırobundan şapka, atkı ve önlük seç.',
        'Kızak servisi, fener kulesi ve dedenin altın heykeli gibi büyük projeleri tamamla. İnternetsiz oynanır.'],
      kbaslik: 'Konuklar ve ekip',
      kmetin: 'Her konuğun huyu başka. Garson Kestane’yi işe al, salonda sana yardım etsin.',
      kisiler: [['waiter', 'Kestane', 'Garson.'], ['rabbit', 'Tavşan', 'Konuk.'], ['fox', 'Tilki', 'Konuk.'], ['bear', 'Ayı', 'Konuk.']],
    },
  },
  en: {
    diger: 'Türkçe', oyunlar: 'Games', iletisim: 'Contact', anasayfa: 'Paytak Labs home',
    tanim: "Paytak Labs is a small mobile game studio. Our games: Penguin's Rainy Café and Cocoa Penguin Lodge.",
    giris: 'We are a small mobile game studio. We have two games. In both of them, penguins run the café.',
    git: "Go to the game's site", oyna: 'Walk the penguin and catch the jumping fish', sayac: 'fish', herkes: 'Everyone is here!',
    soz: { kafe: ['The night is long, words are few…', 'What shall we draw in the foam?', 'One coffee before I hit the road.', 'Purr.'], kulube: ['Welcome in!', 'Your order is on its way!', 'The künefe is ready!', 'One more cocoa, please.'] },
    selam: 'Hello,', imza: 'Paytak Labs', yakinda: 'Coming to Android', indir: 'Get it on Google Play',
    sozluk: 'Turkish for someone who waddles. Like a penguin.', tur: 'adjective',
    hakkinda: 'That is where our name comes from, and why we are fond of penguins. Our games are places you can drop into for a few minutes, even when you are offline.',
    yaz: 'Found a bug, or have an idea? Write to us.', gizlilik: 'Privacy policy', guncel: 'Last updated',
    ekranlar: 'Screens from the game', digerOyun: 'Our other game', yok: 'This page waddled off somewhere else.', don: 'Back to the home page',
    kafe: {
      ad: "Penguin's Rainy Café",
      kisa: 'Rain outside, the smell of coffee inside. Brew a cup, draw in the foam and befriend your regulars.',
      uzun: "It's raining outside, and it smells of coffee inside. You are the penguin barista of this little café.",
      ekran: ['Owl placing an order', 'Coffee at the espresso machine', 'A heart drawn in foam', 'A finished cup', 'Fox on a snowy day', 'A letter from Fox', 'The café cat', 'Decorating the café'],
      baslik: 'No timers, no lives, no losing',
      p: ['Grind the beans, froth the milk and draw whatever you like on the foam. One thumb is enough. Your drawings are kept in a memory album.',
        'Create your own drinks, grow herbs on the windowsill and decorate your café. Spend time with your cat, who wants nothing in return.',
        'Ads never interrupt you. One plays only if you ask for an extra reward.'],
      kbaslik: 'The regulars',
      kmetin: 'As you become friends, handwritten letters arrive in your mailbox. They hold a secret forty years old.',
      kisiler: [['owl', 'Owl', 'Tired.'], ['fox', 'Fox', 'About to hit the road.'], ['turtle', 'Turtle', 'Never in a hurry.'], ['cafe_cat_sit', 'The cat', 'Wants nothing.']],
    },
    kulube: {
      ad: 'Cocoa Penguin Lodge',
      kisa: "Mina has inherited her grandpa's lodge on a snowy mountain. Bake, serve and turn it into the best-loved café up there.",
      uzun: "Mina has inherited her grandpa's lodge high on a snowy mountain. It's dusty and small, but warm at heart. Give her a hand.",
      ekran: ['The busy café floor', 'The second lodge by the lake', 'Finished big projects', 'The observatory on the mountaintop'],
      baslik: 'From a dusty lodge to the best-loved café on the mountain',
      p: ['Unlock recipes from around the world, from hot cocoa to künefe. Keep up with rush hour, build your serving streak and watch the tips grow.',
        'Arrange tables and decorations your way. Open the terrace, the garden and a second lodge by the lake, then climb to the observatory on the mountaintop.',
        "Follow your regulars' stories; each one leaves you a gift when they say goodbye. Pick a hat, scarf and apron from Mina's wardrobe.",
        "Finish big projects: a sleigh service, a lantern tower and Grandpa's golden statue. Plays offline."],
      kbaslik: 'Guests and crew',
      kmetin: 'Every guest has their own habits. Hire Chestnut the waiter to help you on the floor.',
      kisiler: [['waiter', 'Chestnut', 'Waiter.'], ['rabbit', 'Rabbit', 'Guest.'], ['fox', 'Fox', 'Guest.'], ['bear', 'Bear', 'Guest.']],
    },
  },
}

const REKLAM = 'https://policies.google.com/technologies/partner-sites'
const GIZLI = {
  tr: {
    kafe: [
      ['Oyun kaydı', 'İlerlemen ve çizimlerin cihazında saklanır, bize gönderilmez. Telefonunda Google yedeklemesi açıksa Android, kaydını senin Google hesabına yedekleyebilir; bu yedeği biz göremeyiz.'],
      ['Reklamlar', `Yalnızca sen bir ödül için reklam izlemeyi seçtiğinde Google AdMob çalışır. AdMob; cihaz kimliği, IP adresinden çıkarılan yaklaşık konum, reklam etkileşimi ve tanılama verisi işleyebilir. Gereken bölgelerde önce iznin sorulur; tercihini Ayarlar > Reklam Tercihleri'nden değiştirebilirsin. <a href="${REKLAM}">Google bu bilgileri nasıl kullanır?</a>`],
      ['Satın alımlar', "Ödemeleri Google Play yürütür. Kart bilgilerini görmeyiz. Sahip olduğun paketler cihazındaki kayıtta tutulur ve Google Play'den doğrulanır."],
      ['Verilerini silme', 'Oyunu kaldırman cihazdaki kaydı siler. Google yedeğini, Google hesabının yedekleme ayarlarından silebilirsin. Bizde sana ait bir oyun verisi bulunmaz.'],
      ['Çocuklar', 'Oyun 13 yaş altındaki çocuklara yönelik değildir.'],
      ['Değişiklikler', 'Bu metin değişirse bu sayfada güncellenir.']],
    kulube: [
      ['Oyunun kendisi', 'Hesap açman gerekmez. Adını, e-postanı ya da konumunu istemeyiz. Oyun kaydın yalnız telefonunda durur, bize gönderilmez. Uygulamayı silersen kaydın da silinir; telefonunun yedeklemesi açıksa Google hesabındaki yedekte bir kopyası kalabilir.'],
      ['Reklamlar', `Oyunda, izlemeyi senin seçtiğin ödüllü reklamlar vardır. Bunları Google AdMob gösterir. AdMob reklam göstermek, ölçmek ve kötüye kullanımı önlemek için reklam kimliğini, IP adresini (yaklaşık konumu gösterebilir), cihaz bilgisini ve reklamla etkileşimini işleyebilir. <a href="${REKLAM}">Google bu bilgileri nasıl kullanır?</a>`],
      ['Seçimlerin', 'Bulunduğun ülkede gerekiyorsa oyun, reklamlardan önce iznini sorar. Reklam kimliğini telefonunun ayarlarından silebilir ya da sıfırlayabilirsin. Reklam izlemeden de oyunun tamamını oynayabilirsin. İznin sorulduysa tercihini sonradan oyunda Ayarlar > Reklam izinleri bölümünden değiştirebilirsin.'],
      ['Verilerini silme', 'Oyunu kaldırman telefondaki kaydı siler. Google yedeğini Google hesabının yedekleme ayarlarından silebilirsin. Bizde sana ait bir oyun verisi bulunmaz.'],
      ['Çocuklar', 'Oyun 13 yaşından küçüklere yönelik değildir ve onlardan bilerek veri toplamayız.'],
      ['Değişiklikler', 'Politika değişirse yeni hâli bu sayfada yayımlanır.']],
  },
  en: {
    kafe: [
      ['Game save', 'Your progress and drawings are stored on your device and are not sent to us. If Google backup is on, Android may back up your save to your own Google account; we cannot see that backup.'],
      ['Ads', `Google AdMob runs only when you choose to watch an ad for a reward. AdMob may process your device identifier, approximate location derived from your IP address, ad interactions, and diagnostic data. Where required, you are asked for consent first, and you can change your choice in Settings > Ad Preferences. <a href="${REKLAM}">How Google uses this information</a>`],
      ['Purchases', 'Payments are handled by Google Play. We never see your card details. The packs you own are stored in the save on your device and checked with Google Play.'],
      ['Deleting your data', "Uninstalling the game deletes the save on your device. You can delete the Google backup in your Google account's backup settings. We hold no game data about you."],
      ['Children', 'The game is not directed at children under 13.'],
      ['Changes', 'If this text changes, it will be updated on this page.']],
    kulube: [
      ['The game itself', "You don't need an account. We don't ask for your name, email or location. Your progress is stored only on your phone and is not sent to us. Uninstalling the app deletes it; if your phone's backup is on, a copy may remain in your Google account backup."],
      ['Ads', `The game has rewarded ads that you choose to watch. They are served by Google AdMob. To show and measure ads and prevent abuse, AdMob may process your advertising ID, IP address (which can indicate approximate location), device information and ad interactions. <a href="${REKLAM}">How Google uses this information</a>`],
      ['Your choices', "Where required, the game asks for your consent before showing ads. You can delete or reset your advertising ID in your phone's settings. You can play the whole game without watching ads. If you were asked for consent, you can change your choice later in the game under Settings > Ad privacy choices."],
      ['Deleting your data', "Uninstalling the game deletes the save on your phone. You can delete the Google backup in your Google account's backup settings. We hold no game data about you."],
      ['Children', 'The game is not directed at children under 13, and we do not knowingly collect data from them.'],
      ['Changes', 'If this policy changes, the new version is posted on this page.']],
  },
}

// ---------- logo ----------
const ayak = (...x) => x.map(c => `<path class="ayak" d="M${c - 8},206 h16 l19,20 q3,9 -7,8 l-9,-3 -11,4 -11,-4 -9,3 q-10,1 -7,-8z"/>`).join('')
const cizgi = d => `<path class="c" d="${d}"/>`
const penguen = `<path class="govde" d="M0,196 V128 C0,62 34,20 86,20 S172,62 172,128 V196 Q172,220 148,220 H122 V196 a36,30 0 0 0 -72,0 V220 H24 Q0,220 0,196Z"/>
<path class="ak" d="M50,227 V196 a36,30 0 0 1 72,0 V227z M86,80 C72,54 32,58 32,97 C32,129 58,144 86,144 S140,129 140,97 C140,58 100,54 86,80Z"/>
<g class="goz"><ellipse cx="62" cy="98" rx="8" ry="10"/><ellipse cx="110" cy="98" rx="8" ry="10"/></g><path class="ayak" d="M74,112 Q86,103 98,112 Q86,130 74,112Z"/>`
const HARF = {
  P: [142, ayak(12, 48) + cizgi('M30,198 V42 H72 a46,46 0 0 1 0,92 H34')],
  A: [172, ayak(26, 146) + penguen],
  Y: [156, ayak(60, 96) + cizgi('M22,42 L78,118 L134,42 M78,118 V198')],
  T: [160, ayak(62, 98) + cizgi('M22,42 H138 M80,42 V198')],
  K: [156, ayak(20, 132) + cizgi('M22,42 V198 M126,42 L30,130 M66,102 L130,198')],
  L: [130, ayak(30, 92) + cizgi('M22,42 V198 H108')],
  a: [164, ayak(24, 140) + cizgi('M22,198 L82,42 L142,198 M48,150 H116')],
  B: [148, ayak(32, 92) + cizgi('M22,42 V198 H82 a40,40 0 0 0 0,-80 H26 M74,118 a38,38 0 0 0 0,-76 H22')],
  S: [140, ayak(44, 96) + cizgi('M114,64 C98,32 26,34 28,80 C30,124 114,112 114,160 C114,208 38,208 22,174')],
}
const satir = (s, ad, bas = 0, ara = 14) => {
  let x = 4
  const g = [...s].map((h, i) => {
    const [w, ic] = HARF[h], t = `<g transform="translate(${x} 0)"><g class="harf" style="--i:${bas + i}"><rect class="alan" x="-7" y="10" width="${w + 14}" height="230"/>${ic}</g></g>`
    x += w + ara
    return t
  }).join('')
  return `<svg class="${ad}" viewBox="0 8 ${x - ara + 4} 232" aria-hidden="true">${g}</svg>`
}
const logo = `${satir('PAYTAK', 'buyuk')}${satir('LaBS', 'yavru', 6, 26)}`

const ic = { kafe: kafe_sahnesi, kulube: kulube_sahnesi }
const sahne = (o, r, m) => cerceve(ic[o](r, m.soz[o]), o === 'kulube')
const sembol = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="pgn" viewBox="-6 14 184 226" overflow="visible">${HARF.A[1]}</symbol></svg>`

// ---------- sayfa parcalari ----------
const isaret = `<svg class="isaret" viewBox="-6 14 184 226" aria-hidden="true">${HARF.A[1]}</svg>`
const ust = (r, d, karsi) => `<header><a class="marka" href="${r}${YOL[d].ana || './'}" aria-label="${M[d].anasayfa}">${isaret}<b>Paytak Labs</b></a>
<nav><a href="${r}${YOL[d].ana}#oyunlar">${M[d].oyunlar}</a><a href="${r}${YOL[d].ana}#iletisim">${M[d].iletisim}</a><a class="dil" href="${r}${karsi || './'}" lang="${d === 'tr' ? 'en' : 'tr'}" hreflang="${d === 'tr' ? 'en' : 'tr'}">${M[d].diger}</a></nav></header>`
const alt = (r, d) => `<footer><span>© 2026 Paytak Labs</span><nav><a href="mailto:${EPOSTA}">${EPOSTA}</a>${SOSYAL.map(([a, l]) => `<a href="${l}">${a}</a>`).join('')}
${['kafe', 'kulube'].map(o => `<a href="${r}${YOL[d][o]}${YOL[d].gizli}">${M[d][o].ad}: ${M[d].gizlilik.toLocaleLowerCase(d)}</a>`).join('')}</nav></footer>`

function yaz(yol, d, { baslik, tanim, sinif, govde, karsi, resim = 'img/paylasim.jpg', kok }) {
  const r = kok ?? '../'.repeat(yol.split('/').length - 1), dosya = yol.endsWith('.html') ? yol : yol + 'index.html'
  const temiz = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
  const [tr, en] = d === 'tr' ? [yol, karsi] : [karsi, yol]
  const html = `<!doctype html>
<html lang="${d}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${baslik}</title><meta name="description" content="${temiz(tanim)}">
${kok ? '' : `<link rel="canonical" href="${ADRES}/${yol}"><link rel="alternate" hreflang="tr" href="${ADRES}/${tr}"><link rel="alternate" hreflang="en" href="${ADRES}/${en}">
<meta property="og:title" content="${temiz(baslik)}"><meta property="og:description" content="${temiz(tanim)}"><meta property="og:image" content="${ADRES}/${resim}"><meta property="og:url" content="${ADRES}/${yol}"><meta name="twitter:card" content="summary_large_image">`}
<link rel="icon" href="${r}img/simge.svg" type="image/svg+xml"><link rel="preload" href="${r}font/Baloo2.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${r}stil.css">
</head>
<body class="${sinif}">
${sembol}
${govde(r)}
<script src="${r}site.js"></script>
</body>
</html>
`
  mkdirSync(dirname(join(CIKTI, dosya)), { recursive: true })
  writeFileSync(join(CIKTI, dosya), html)
}

const CIKTI = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs')
for (const d of ['tr', 'en']) {
  const m = M[d], y = YOL[d], ky = YOL[d === 'tr' ? 'en' : 'tr']
  yaz(y.ana, d, {
    baslik: 'Paytak Labs', tanim: m.tanim, sinif: 'ana', karsi: ky.ana,
    govde: r => `${ust(r, d, ky.ana)}
<main>
<section class="giris" data-herkes="${m.herkes}" data-sayac="${m.sayac}">${ufuk()}<p class="soz">${m.giris}</p><h1 class="logo" aria-label="Paytak Labs">${logo}</h1>
<div class="oyun-alani" data-r="${r}" data-dost="yavru,mor,yavru,mavi,yavru,mor" aria-hidden="true"><img class="mina" src="${r}svg/paytak.svg" alt="" width="184" height="226" draggable="false"></div>
<p class="sayac" aria-live="polite"><img src="${r}svg/balik.svg" alt="" width="112" height="70"><b>0</b> <span>${m.oyna}</span></p></section>
<div id="oyunlar">${izler()}
${['kafe', 'kulube'].map(o => `<section class="oyun ${o}">${sahne(o, r, m)}<div class="yazi"><h2><a href="${r}${y[o]}">${m[o].ad}</a></h2><p>${m[o].kisa}</p><p class="durum">${m.yakinda}</p><a class="dugme" href="${r}${y[o]}">${m.git}</a></div></section>`).join('\n')}
</div>
<section class="deniz posta-yeri" id="iletisim">${deniz()}<div class="mektup"><p class="el">${m.selam}</p><h2>paytak <small>${m.tur}</small></h2><p class="tanim">${m.sozluk}</p><p>${m.hakkinda}</p><p>${m.yaz}</p><a class="posta" href="mailto:${EPOSTA}">${EPOSTA.replace('@', '<wbr>@')}</a><p class="el imza">${m.imza}</p></div></section>
</main>${alt(r, d)}`,
  })
  for (const o of ['kafe', 'kulube']) {
    const g = m[o], diger = o === 'kafe' ? 'kulube' : 'kafe'
    const ekran = o === 'kafe' ? g.ekran.map((a, i) => [`img/kafe-${i + 1}-${d}.webp`, a, 600, 1067]) : ['kafe', 'gol', `projeler-${d}`, `gozlem-${d}`].map((k, i) => [`img/kulube-${k}.webp`, g.ekran[i], 540, 1055])
    yaz(y[o], d, {
      baslik: `${g.ad} | Paytak Labs`, tanim: g.kisa, sinif: `tanitim ${o}`, karsi: ky[o], resim: o === 'kafe' ? 'img/kafe-paylasim.jpg' : 'img/paylasim.jpg',
      govde: r => `${ust(r, d, ky[o])}
<main>
<section class="tepe">${ufuk()}<div class="oyun ${o}">${sahne(o, r, m)}<div class="yazi"><h1>${g.ad}</h1><p>${g.uzun}</p>${MAGAZA[o] ? `<a class="dugme" href="${MAGAZA[o]}">${m.indir}</a>` : `<p class="durum">${m.yakinda}</p>`}</div></div></section>
<section class="ekranlar ${o}-e" aria-label="${m.ekranlar}" tabindex="0">${ekran.map(([s, a, w, h], i) => `<img src="${r}${s}" alt="${a}" width="${w}" height="${h}"${i > 3 ? ' loading="lazy"' : ''}>`).join('')}</section>
<section class="anlat"><h2>${g.baslik}</h2><div>${g.p.map(p => `<p>${p}</p>`).join('')}</div></section>
<section class="kisiler"><div><h2>${g.kbaslik}</h2><p>${g.kmetin}</p></div><ul>${g.kisiler.map(([k, a, n]) => `<li><span class="yuvarlak"><img src="${r}${o === 'kafe' ? `img/${k}.webp` : `svg/${k}.svg`}" alt="" loading="lazy"></span><b>${a}</b><span>${n}</span></li>`).join('')}</ul></section>
<section class="deniz son">${deniz()}<p>${m.digerOyun}</p><h2>${m[diger].ad}</h2><a class="dugme" href="${r}${y[diger]}">${m.git}</a></section>
</main>${alt(r, d)}`,
    })
    yaz(y[o] + y.gizli, d, {
      baslik: `${m.gizlilik} | ${g.ad}`, tanim: `${g.ad}: ${m.gizlilik}`, sinif: 'metin', karsi: ky[o] + ky.gizli,
      govde: r => `${ust(r, d, ky[o] + ky.gizli)}
<main><h1>${m.gizlilik}</h1><p><a href="${r}${y[o]}">${g.ad}</a> · Paytak Labs · ${m.guncel}: ${TARIH[d]}</p>
${GIZLI[d][o].map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join('\n')}
<h2>${m.iletisim}</h2><p><a href="mailto:${EPOSTA}">${EPOSTA}</a></p></main>${alt(r, d)}`,
    })
  }
}
yaz('404.html', 'tr', { baslik: 'Paytak Labs', tanim: M.tr.yok, sinif: 'metin', kok: '/', karsi: 'en/', govde: r => `${ust(r, 'tr', 'en/')}<main><h1>${M.tr.yok}</h1><p lang="en">${M.en.yok}</p><p><a href="/">${M.tr.don}</a></p></main>` })

const renk = '.c{fill:none;stroke:#20304f;stroke-width:44;stroke-linecap:round;stroke-linejoin:round}.govde,.goz{fill:#20304f}.ak{fill:#fff}.ayak{fill:#f0641e}.alan{fill:none}'
writeFileSync(join(CIKTI, 'img/simge.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 0 252 252"><style>${renk}</style><rect x="-40" width="252" height="252" rx="56" fill="#ffc52e"/>${HARF.A[1]}</svg>`)
for (const [ad, c] of [['paytak', '#20304f'], ['yavru', '#8d86a8'], ['mor', '#5a4a86'], ['mavi', '#3f6f9c']]) writeFileSync(join(CIKTI, `svg/${ad}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 14 184 226" width="184" height="226"><style>${renk.replace('.govde,.goz{fill:#20304f}', `.govde{fill:${c}}.goz{fill:#20304f}`)}</style>${HARF.A[1]}</svg>`)
writeFileSync(join(CIKTI, 'svg/balik.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -4 112 70" width="112" height="70">${baligi('#f0641e', '#ffc52e')}</svg>`)
writeFileSync(join(CIKTI, 'img/logo.svg'), satir('PAYTAK', 'l').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"').replace(/(<svg[^>]*>)/, `$1<style>${renk}</style>`))
writeFileSync(join(CIKTI, '.nojekyll'), '')
writeFileSync(join(CIKTI, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ADRES}/sitemap.xml\n`)
writeFileSync(join(CIKTI, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.values(YOL).flatMap(y => [y.ana, y.kafe, y.kulube, y.kafe + y.gizli, y.kulube + y.gizli]).map(u => `<url><loc>${ADRES}/${u}</loc></url>`).join('')}</urlset>\n`)
console.log('Site docs/ klasorune yazildi.')
