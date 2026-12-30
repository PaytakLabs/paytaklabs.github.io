// Siteyi docs/ icine uretir. Calistir: node araclar/site.mjs
// Metinler ve linkler bu dosyanin ust kisminda; degistirip yeniden calistirmak yeterli.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { kafe_sahnesi, kulube_sahnesi } from './sahneler.mjs'
import { ufuk, izler, deniz, cerceve, baligi } from './dunya.mjs'

const ADRES = 'https://paytaklabs.github.io' // kendi alan adin olunca burayi degistir
const EPOSTA = 'paytaklabs@gmail.com'
const SOSYAL = [] // ornek: ['Instagram', 'https://instagram.com/...']
const MAGAZA = { kafe: '', kulube: '' } // Google Play linkleri gelince buraya
// Tester basvurularini alan Google Apps Script adresi (araclar/basvuru.gs). Bos oldukca form ve baglantilari siteye konmaz.
const BASVURU = 'https://script.google.com/macros/s/AKfycbzzzKoXUcl7q-cTMWCYV6X2Y42Zy_igBgZaf8r_ky8wO_NtQikJIVW4npayRHNgXrnC/exec'
const KVKK_TARIH = { tr: '26 Aralık 2026', en: 'December 26, 2026' }
// KVKK aydinlatma metninde gorunen veri sorumlusu
const SORUMLU = { tr: 'Paytak Labs', en: 'Paytak Labs' }
const TARIH = { tr: '23 Aralık 2026', en: 'December 23, 2026' }

const YOL = {
  tr: { ana: '', kafe: 'kafe/', kulube: 'kulube/', gizli: 'gizlilik/', test: 'test/', kvkk: 'test/aydinlatma/' },
  en: { ana: 'en/', kafe: 'en/cafe/', kulube: 'en/lodge/', gizli: 'privacy/', test: 'en/test/', kvkk: 'en/test/privacy/' },
}

const M = {
  tr: {
    diger: 'English', menu: 'Menü', oyunlar: 'Oyunlar', iletisim: 'İletişim', anasayfa: 'Paytak Labs ana sayfa',
    tanim: 'Paytak Labs, mobil oyunlar geliştiren bağımsız bir stüdyodur. Oyunlarımız: Penguenin Yağmurlu Kafesi ve Penguen Kakao Kulübesi.',
    giris: 'Paytak Labs, mobil oyunlar geliştiren bağımsız bir oyun stüdyosudur.',
    oyunlarimiz: 'Oyunlarımız', git: 'Oyunu incele', oyna: 'Pengueni sürükle, balıkları yakala', sayac: 'balık', herkes: 'balık, bütün penguenler toplandı',
    soz: { kafe: ['Bir latte alabilir miyim?', 'Hemen hazırlıyorum.', 'Bir Türk kahvesi, lütfen.', 'Miyav.'], kulube: ['Hoş geldiniz!', 'Siparişiniz geliyor.', 'Künefe hazır.', 'Bir sıcak çikolata, lütfen.'] },
    yakinda: 'Android için hazırlanıyor', indir: "Google Play'den indir",
    hakkimizda: 'Hakkımızda',
    hakkinda: ['Kısa molalarda da uzun akşamlarda da oynanabilen, sakin tempolu oyunlar yapıyoruz. Oyunlarımız internet bağlantısı olmadan oynanır ve reklamlar yalnızca oyuncu isterse gösterilir.',
      'Şu anda ilk iki oyunumuzu Android için yayına hazırlıyoruz.'],
    yaz: 'Soru, öneri ve hata bildirimlerin için bize <span class="tek">e-posta</span> gönderebilirsin.', gizlilik: 'Gizlilik politikası', guncel: 'Son güncelleme',
    ekranlar: 'Oyundan görüntüler', ozellikler: 'Oyunun özellikleri', sss: 'Sık sorulan sorular', digerOyun: 'Diğer oyunumuz',
    bilgi: [['Platform', 'Android'], ['Diller', 'Türkçe, İngilizce'], ['İnternet', 'Oynamak için gerekmez']],
    yok: 'Sayfa bulunamadı', yokMetin: 'Aradığın sayfa taşınmış veya kaldırılmış olabilir.', don: 'Ana sayfaya dön',
    kafe: {
      ad: 'Penguenin Yağmurlu Kafesi',
      kisa: 'Küçük bir kafede kahve hazırladığın, süresiz ve sakin bir mobil oyun. Siparişleri adım adım hazırla, köpüğe latte art çiz, müşterilerini tanı.',
      uzun: 'Kafenin penguen baristası sensin. Siparişleri adım adım hazırlar, köpüğün üstüne latte art çizer ve müşterilerini tanırsın. Dost oldukça sana mektup yazarlar; kasabanın hikâyesi bu mektuplarda ilerler.',
      ekran: ['Müşterinin siparişini al', 'İçeceği adım adım hazırla', 'Köpüğün üstüne çiz', 'Dostlarından gelen mektupları oku', 'Kafeni düzenle', 'Kafenin kedisiyle ilgilen', 'Dört mevsimi ve özel günleri yaşa', 'Hazır siparişi servis et'],
      ozellik: [
        ['Kahveyi kendin hazırla', 'Çekirdeği öğüt, espressoyu demle, sütü köpürt. Latte, Türk kahvesi, salep ve limonata dahil 14 içecek var; yeni tarifler oynadıkça açılır.'],
        ['Latte art çiz', 'Köpüğün üstüne parmağınla çiz. Şablonları izleyebilir veya serbest çizebilir, beğendiklerini anı albümünde saklayabilirsin.'],
        ['Mektuplarla ilerleyen hikâye', 'On bir müşterinin her birinin kendi hikâyesi var. 50’den fazla mektup, kasabanın kırk yıllık sırrını yavaş yavaş anlatır.'],
        ['Acele yok', 'Süre, can veya kaybetme yok. Oyun tek elle ve internetsiz oynanır.'],
        ['Kafeni düzenle', 'Duvar rengini, ışığı, perdeyi ve süslerin yerini seç. Kafenin kedisiyle ilgilen, pencere önünde nane, lavanta ve papatya yetiştir.'],
        ['Kendi içeceğini yarat', 'Malzemeleri birleştir, içeceğine ad ver ve menüye ekle. Müşteriler onu sipariş edip yorum yapar.']],
      gruplar: [['Karakterler', 'Zamanla kasabaya yeni müşteriler de katılır.', [
        ['owl', 'Baykuş', 'Geceleri roman yazar.'], ['fox', 'Tilki', 'Gezgin fotoğrafçı; gittiği yerlerden kartpostal yollar.'], ['turtle', 'Kaplumbağa', 'Emekli saat ustası.'],
        ['hedgehog', 'Kirpi', 'Kasabanın kuryesi; şemsiyesini hep unutur.'], ['red_panda', 'Kızıl Panda', 'Mimarlık öğrencisi.'], ['cafe_cat_sit', 'Tekir', 'Kafenin kedisi. Oyunda ona istediğin adı verebilirsin.']]]],
      sorular: [
        ['Oyunda reklam var mı?', 'Yalnızca ek bir ödül için reklam izlemeyi seçersen. Kendiliğinden açılan reklam veya banner yok.'],
        ['Oyun içi satın alma var mı?', 'Evet, isteğe bağlı: reklamsız ödül bileti, tema paketi, ek bir hikâye ve geliştiriciye destek paketi. Ana hikâye için satın alma gerekmez.'],
        ['İnternetsiz oynanır mı?', 'Evet. İnternet yalnızca ödüllü reklam ve satın alma için gerekir.'],
        ['Kaydım nerede durur?', 'Telefonunda. Android yedeklemesi açıksa Google hesabına da yedeklenebilir.']],
    },
    kulube: {
      ad: 'Penguen Kakao Kulübesi',
      kisa: 'Karlı bir dağda penguenlerle kafe işlettiğin sakin bir yönetim oyunu. Siparişleri götür, yeni tarifler aç ve kafeni büyüt.',
      uzun: 'Genç penguen Mina, dedesinden kalan eski kafeyi yeniden açıyor. Ekibin içecekleri ve tatlıları hazırlar; sen siparişleri götürür, mutfağın malzemesini toplar ve kazandığın altınla kafeyi büyütürsün. Kafe zamanla göl kenarına, ardından dağın tepesindeki gözlemevine uzanır.',
      ekran: ['Dedenin kafesi', 'Göl kenarı kulübesi', 'Dağın tepesindeki gözlemevi', 'Düzenleme ekranı', 'Tarif albümü', 'Kafenin çevresindeki projeler'],
      ozellik: [
        ['Kafeni işlet', 'Konuklar masaya oturur ve sipariş verir. Siparişi bekletmeden götürürsen daha çok bahşiş kazanırsın.'],
        ['Üç mekân', 'Dedenin kafesiyle başlarsın. İlerledikçe göl kenarı kulübesi ve gözlemevi açılır; ikisinin de kendine özel konukları ve tarifleri vardır.'],
        ['24 tarif', 'Sıcak çikolata, baklava, künefe, kruvasan, tiramisu, mochi ve daha fazlası. Çok sattığın tariflerde ustalaşıp fiyatlarını artırabilirsin.'],
        ['Kafeni düzenle', 'Masaları, tezgâhı ve dekorları istediğin yere taşı. Dekorlar kafeyi daha sıcak bir yer yapar, bahşişleri artırır.'],
        ['Müdavimler', 'Altı müdavimin her birinin dört bölümlük bir hikâyesi var. Onları iyi ağırladıkça hikâyeleri ilerler.'],
        ['Büyük projeler', 'Fener kulesi, teleferik ve kakao çeşmesi gibi yedi projeyi tamamla. Her biri hem çevrede görünür hem de kafeye kalıcı bir katkı sağlar.']],
      gruplar: [['Ekip', '', [
        ['mina', 'Mina', 'Dedesinin kafesini yeniden açan genç penguen. Siparişleri masalara o götürür.'], ['barista', 'Fındık', 'Kakao makinesinin başında, sıcak içecekleri hazırlar.'], ['baker', 'Tarçın', 'Fırından sorumlu; kruvasan ve çörekleri pişirir.'],
        ['cook', 'Badem', 'Ocakta çalışır, salep ve churros gibi tarifleri yapar.'], ['waiter', 'Kestane', 'İşe alabileceğin garson. Boş fincanları toplar, sonra servise de yardım eder.'], ['runner', 'Fıstık', 'İşe alabileceğin mutfak yardımcısı. Malzemeleri depoya taşır.']]],
      ['Müdavimler', '', [
        ['regular-ponpon', 'Ponpon', 'Dağdaki her şeyin resmini yapan küçük tavşan.'], ['regular-ruzgar', 'Postacı Rüzgâr', 'Dağın bütün yollarını bilen tilki postacı.'], ['regular-mese', 'Meşe Usta', 'Az konuşan, işinin ehli marangoz.'],
        ['regular-luna', 'Profesör Luna', 'Geceleri yıldızları sayan gökbilimci.'], ['regular-yosun', 'Yosun Nine', 'Dağdaki herkesin atkısını ören, hiç acele etmeyen örgücü.'], ['regular-yildiz', 'Kızakçı Yıldız', 'Yol hikâyeleri bitmeyen emekli kızakçı.']]]],
      sorular: [
        ['Oyun ne zaman çıkacak?', 'Oyun Android için hazırlanıyor. Tarih kesinleşince bu sayfada duyuracağız.'],
        ['Ücretli mi?', 'Oyun ücretsiz olacak. Oyun içinde gerçek parayla satın alma yok.'],
        ['Reklam var mı?', 'Yalnız sen istersen, bir ödül karşılığında reklam izlersin. Oyunun tamamı reklam izlemeden oynanabilir.'],
        ['İnternet gerekir mi?', 'Oynamak için gerekmez. İnternet yalnız ödüllü reklamlar için kullanılır.'],
        ['Hangi dillerde?', 'Türkçe ve İngilizce.']],
    },
  },
  en: {
    diger: 'Türkçe', menu: 'Menu', oyunlar: 'Games', iletisim: 'Contact', anasayfa: 'Paytak Labs home',
    tanim: "Paytak Labs is an independent studio making mobile games. Our games: Penguin's Rainy Café and Cocoa Penguin Lodge.",
    giris: 'Paytak Labs is an independent studio making mobile games.',
    oyunlarimiz: 'Our games', git: 'View game', oyna: 'Drag the penguin to catch the fish', sayac: 'fish', herkes: 'fish, all the penguins are here',
    soz: { kafe: ['Could I have a latte?', "I'll make it right away.", 'A Turkish coffee, please.', 'Meow.'], kulube: ['Welcome!', 'Your order is on its way.', 'The künefe is ready.', 'A hot chocolate, please.'] },
    yakinda: 'Coming to Android', indir: 'Get it on Google Play',
    hakkimizda: 'About us',
    hakkinda: ['We make calm games that suit a short break as well as a long evening. They can be played without an internet connection, and ads are shown only when the player asks for one.',
      'We are currently preparing our first two games for release on Android.'],
    yaz: 'For questions, suggestions and bug reports, you can reach us by email.', gizlilik: 'Privacy policy', guncel: 'Last updated',
    ekranlar: 'Screenshots', ozellikler: 'Features', sss: 'Frequently asked questions', digerOyun: 'Our other game',
    bilgi: [['Platform', 'Android'], ['Languages', 'Turkish, English'], ['Internet', 'Not needed to play']],
    yok: 'Page not found', yokMetin: 'The page you are looking for may have been moved or removed.', don: 'Back to the home page',
    kafe: {
      ad: "Penguin's Rainy Café",
      kisa: 'A calm, untimed mobile game about making coffee in a small café. Prepare each order step by step, draw latte art and get to know your customers.',
      uzun: "You play the café's penguin barista. You prepare each order step by step, draw latte art on the foam and get to know your customers. As you become friends they write you letters, and the town's story unfolds in them.",
      ekran: ["Take your customer's order", 'Prepare the drink step by step', 'Draw on the foam', 'Read letters from your friends', 'Decorate your café', 'Look after the café cat', 'Enjoy four seasons and special days', 'Serve the finished order'],
      ozellik: [
        ['Make every cup yourself', 'Grind the beans, pull the espresso and froth the milk. There are 14 drinks, including latte, Turkish coffee, salep and lemonade, and new recipes unlock as you play.'],
        ['Draw latte art', 'Draw on the foam with your finger. Follow a pattern or draw freely, and keep your favourites in a memory album.'],
        ['A story told in letters', 'Each of the eleven customers has a story of their own. More than 50 letters slowly reveal a secret the town has kept for forty years.'],
        ['No rush', 'There are no timers, no lives and no way to lose. You can play with one hand, and offline.'],
        ['Make the café your own', 'Choose the wall colour, lighting and curtains, and place the decorations. Look after the café cat and grow mint, lavender and chamomile on the windowsill.'],
        ['Create your own drinks', 'Combine ingredients, name your drink and add it to the menu. Customers will order it and tell you what they think.']],
      gruplar: [['Characters', 'New customers arrive over time.', [
        ['owl', 'Owl', 'Writes novels at night.'], ['fox', 'Fox', 'A travelling photographer who sends postcards from the road.'], ['turtle', 'Turtle', 'A retired clockmaker.'],
        ['hedgehog', 'Hedgehog', 'The town courier, who always forgets the umbrella.'], ['red_panda', 'Red Panda', 'An architecture student.'], ['cafe_cat_sit', 'Tabby', 'The café cat. You can give it any name you like.']]]],
      sorular: [
        ['Are there ads?', 'Only if you choose to watch one for an extra reward. There are no pop-up ads or banners.'],
        ['Are there in-app purchases?', 'Yes, all optional: a ticket for ad-free rewards, a theme pack, an extra story and a supporter pack. The main story needs no purchase.'],
        ['Can I play offline?', 'Yes. You only need a connection for reward ads and purchases.'],
        ['Where is my progress saved?', 'On your phone. If Android backup is on, it may also be backed up to your Google account.']],
    },
    kulube: {
      ad: 'Cocoa Penguin Lodge',
      kisa: 'A cozy management game about running a café with penguins on a snowy mountain. Serve orders, unlock new recipes and make the café bigger.',
      uzun: 'Mina, a young penguin, is reopening the old café her grandpa left her. Your team prepares the drinks and desserts while you serve orders, collect kitchen supplies and spend your coins on making the café bigger. In time you expand to the lakeside, then to the observatory on the mountaintop.',
      ekran: ["Grandpa's café", 'The lakeside cabin', 'The observatory on the mountaintop', 'Edit mode', 'The recipe album', 'Projects around the café'],
      ozellik: [
        ['Run your café', 'Guests take a seat and place their orders. Serve them quickly to earn bigger tips.'],
        ['Three places to run', "You start in Grandpa's café. Later you open the lakeside cabin and the observatory, each with its own guests and recipes."],
        ['24 recipes', 'Hot chocolate, baklava, künefe, croissants, tiramisu, mochi and more. Master your best-selling recipes to raise their prices.'],
        ['Decorate your café', 'Move tables, the counter and decorations wherever you like. Decorations make the café warmer and increase tips.'],
        ['Regular guests', 'Six regulars each have a story told in four parts. Look after them well and their stories move forward.'],
        ['Big projects', 'Complete seven projects, including a lantern tower, a cable car and a cocoa fountain. Each one appears around the café and gives it a lasting bonus.']],
      gruplar: [['The team', '', [
        ['mina', 'Mina', "The young penguin reopening her grandpa's café. She brings orders to the tables."], ['barista', 'Hazel', 'Runs the cocoa machine and makes the hot drinks.'], ['baker', 'Cinnamon', 'In charge of the oven; bakes croissants and rolls.'],
        ['cook', 'Almond', 'Works the stove, making recipes such as salep and churros.'], ['waiter', 'Chestnut', 'A waiter you can hire. Clears empty cups and later helps serve.'], ['runner', 'Peanut', 'A kitchen helper you can hire. Brings supplies to storage.']]],
      ['The regulars', '', [
        ['regular-ponpon', 'Pompom', 'A little rabbit who draws everything on the mountain.'], ['regular-ruzgar', 'Breeze the Postie', 'A fox who delivers the mail and knows every path on the mountain.'], ['regular-mese', 'Master Oak', 'A skilled carpenter of few words.'],
        ['regular-luna', 'Professor Luna', 'An astronomer who counts the stars at night.'], ['regular-yosun', 'Granny Moss', "An unhurried knitter who makes everyone's scarves."], ['regular-yildiz', 'Star the Sledder', 'A retired sled puller with plenty of stories from the road.']]]],
      sorular: [
        ['When will it be released?', 'The game is in development for Android. We will announce the date on this page.'],
        ['Is it free?', 'The game will be free, with no in-app purchases.'],
        ['Are there ads?', 'Ads are shown only if you choose to watch one for a reward. The whole game can be played without them.'],
        ['Do I need an internet connection?', 'Not to play. A connection is used only for the optional ads.'],
        ['Which languages are supported?', 'Turkish and English.']],
    },
  },
}

const TEST = {
  tr: {
    ad: 'Tester ol', baslik: 'Oyunlarımızı yayınlanmadan önce dene', kisa: 'Oyunlarımızı yayınlanmadan önce denemek ve görüşlerini paylaşmak istersen test ekibimize başvurabilirsin.',
    giris: 'Android için hazırladığımız oyunları test edecek oyuncular arıyoruz. Seçilirsen oyunu Google Play üzerinden ücretsiz kurar, birkaç hafta boyunca oynar ve karşılaştığın sorunları bize yazarsın.',
    isim: 'Adın', eposta: 'E-posta adresin', epostaNot: 'Android kullanıyorsan Google Play hesabının adresini yaz; davet bu hesaba tanımlanır.',
    yas: 'Yaş aralığın', yasNot: 'Başvurular 18 yaş ve üzeri içindir.', sec: 'Seç', telefon: 'Telefonunun modeli', telefonNot: 'Örneğin Samsung Galaxy A54 veya iPhone 14',
    platform: 'Hangi telefonu kullanıyorsun?', platformNot: 'Testler şimdilik yalnızca Android’de yapılıyor. iPhone kullanıyorsan başvurunu kaydederiz; iPhone testi açılırsa sana yazarız.',
    neden: 'Neden test etmek istiyorsun?', nedenNot: 'Daha önce oyun test ettiysen veya benzer oyunlar oynuyorsan yazabilirsin.',
    okudum: a => `${a('Aydınlatma metnini')} okudum.`, onay: 'Bilgilerimin, Google’ın yurt dışındaki sunucularında saklanması amacıyla yurt dışına aktarılmasına açık rıza veriyorum.', gonder: 'Başvuruyu gönder', bekle: 'Gönderiliyor',
    tamam: 'Başvurun alındı', tamamMetin: 'Teşekkür ederiz. Seçilirsen test davetini yazdığın adrese <span class="tek">e-postayla</span> göndereceğiz.',
    hata: 'Başvurun gönderilemedi. İnternet bağlantını kontrol edip yeniden dene. Sorun sürerse bize e-posta yaz:',
    kvkkAd: 'Aydınlatma metni', kvkkAlt: 'Test başvurusu',
    kvkk: [
      ['Veri sorumlusu', `Başvuru formundaki kişisel verilerin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusu olarak ${SORUMLU.tr} tarafından işlenir. Bize ${EPOSTA} adresinden ulaşabilirsin.`],
      ['Hangi verileri topluyoruz?', 'Adın, e-posta adresin, yaş aralığın, telefonunun türü ve modeli, başvuru nedenin, başvuru dilin ve başvuru tarihin. Sağlık, inanç veya siyasi görüş gibi özel nitelikli bilgiler istemiyoruz; lütfen bunları forma yazma.'],
      ['Verilerini hangi amaçla kullanıyoruz?', 'Başvurunu değerlendirmek, test katılımcılarını seçmek, test daveti göndermek ve test süresince seninle iletişim kurmak için. Verilerini reklam için kullanmayız ve satmayız.'],
      ['Verilerini nasıl topluyoruz, hukuki sebebi nedir?', 'Verilerini internet sitemizdeki form aracılığıyla, senin doldurmanla elektronik ortamda topluyoruz. Hukuki sebep, talebin üzerine test katılımının kurulması ve yürütülmesi için veri işlemenin gerekli olmasıdır (KVKK madde 5/2-c). Yurt dışına aktarım için ayrıca açık rızanı alırız (KVKK madde 9/6-a).'],
      ['Verilerini kimlere aktarıyoruz?', 'Başvurular, Paytak Labs’ın Google hesabındaki, herkese açık olmayan bir Google E-Tablosunda saklanır. Seçilirsen e-posta adresin, davet için Google Play’in test listesine eklenir. Google’ın sunucuları yurt dışında bulunabileceği için bu saklama yurt dışına aktarım sayılır. Verilerin aktarıldığı ülkede Türkiye’deki kadar koruma bulunmayabilir ve haklarını orada kullanman daha zor olabilir. Verilerini bunun dışında, kanunen zorunlu olmadıkça kimseyle paylaşmayız.'],
      ['Verilerini ne kadar saklıyoruz?', 'Test süreci bittiğinde başvuruları sileriz. Daha önce silinmesini istersen veya açık rızanı geri alırsan başvurunu daha erken sileriz.'],
      ['Hakların', 'KVKK madde 11’e göre verilerinin işlenip işlenmediğini öğrenme, işlenmişse bilgi isteme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı kişileri bilme, eksik veya yanlış verilerin düzeltilmesini isteme, verilerinin silinmesini veya yok edilmesini isteme, düzeltme ve silme işlemlerinin verilerin aktarıldığı kişilere bildirilmesini isteme, yalnızca otomatik sistemlerle yapılan analiz sonucunda aleyhine çıkan bir sonuca itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğrarsan zararının giderilmesini isteme hakkın var.'],
      ['Nasıl başvurabilirsin?', 'Bu haklarını kullanmak için bize e-posta gönder. İsteğini en geç 30 gün içinde ücretsiz olarak sonuçlandırırız. Yanıtımızı yeterli bulmazsan Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsin.']],
  },
  en: {
    ad: 'Become a tester', baslik: 'Try our games before release', kisa: 'If you would like to try our games before release and share your feedback, you can apply to join our test team.',
    giris: 'We are looking for players to test the games we are preparing for Android. If selected, you install the game free of charge through Google Play, play it over a few weeks and tell us about any problems you find.',
    isim: 'Your name', eposta: 'Your email address', epostaNot: 'If you use Android, enter the address of your Google Play account; the invitation is linked to it.',
    yas: 'Your age group', yasNot: 'You must be 18 or older to apply.', sec: 'Select', telefon: 'Your phone model', telefonNot: 'For example, Samsung Galaxy A54 or iPhone 14',
    platform: 'Which phone do you use?', platformNot: 'Testing is currently on Android only. If you use an iPhone, we will keep your application and write to you if an iPhone test opens.',
    neden: 'Why would you like to be a tester?', nedenNot: 'You can mention any testing experience or similar games you play.',
    okudum: a => `I have read the ${a('privacy notice')}.`, onay: 'I give my explicit consent to my information being transferred abroad so that it can be stored on Google servers outside Türkiye.', gonder: 'Send application', bekle: 'Sending',
    tamam: 'We have received your application', tamamMetin: 'Thank you. If you are selected, we will send the test invitation to the email address you entered.',
    hata: 'Your application could not be sent. Check your internet connection and try again. If the problem continues, email us:',
    kvkkAd: 'Privacy notice', kvkkAlt: 'Tester application',
    kvkk: [
      ['Who is responsible for your data?', `The personal data in the application form is processed by ${SORUMLU.en} as the data controller under the Turkish Personal Data Protection Law No. 6698 (KVKK). You can reach us at ${EPOSTA}.`],
      ['What data do we collect?', 'Your name, email address, age group, phone type and model, your reason for applying, your application language and the application date. We do not ask for sensitive information such as health, beliefs or political views; please do not include it in the form.'],
      ['Why do we use your data?', 'To review your application, select testers, send test invitations and contact you during the test. We do not use your data for advertising or sell it.'],
      ['How do we collect it, and on what legal basis?', 'We collect your data electronically through the form on our website, which you fill in yourself. The legal basis is that processing is necessary to set up and run your participation in the test at your request (KVKK Article 5/2-c). For the transfer abroad we also ask for your explicit consent (KVKK Article 9/6-a).'],
      ['Who do we share it with?', "Applications are stored in a private Google Sheets file in Paytak Labs' Google account. If you are selected, your email address is added to the test list on Google Play so you can be invited. Because Google's servers may be outside Türkiye, this counts as a transfer abroad. The country your data is transferred to may not offer the same level of protection as Türkiye, and it may be harder to exercise your rights there. We share your data with no one else unless the law requires it."],
      ['How long do we keep it?', 'We delete applications when testing ends. If you ask us to delete yours sooner, or withdraw your consent, we delete it earlier.'],
      ['Your rights', 'Under KVKK Article 11 you can ask whether your data is processed and request information about it, learn the purpose and whether it is used accordingly, know who it is transferred to in Türkiye or abroad, ask for incomplete or incorrect data to be corrected, ask for your data to be erased or destroyed, ask for those who received it to be told about corrections and deletions, object to a result against you that comes solely from automated analysis, and claim compensation for damage caused by unlawful processing.'],
      ['How can you use these rights?', 'Email us. We will respond to your request free of charge within 30 days at the latest. If you are not satisfied with our answer, you can file a complaint with the Turkish Personal Data Protection Board.']],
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
<g class="bak"><g class="goz"><ellipse cx="62" cy="98" rx="8" ry="10"/><ellipse cx="110" cy="98" rx="8" ry="10"/></g></g><path class="ayak" d="M74,112 Q86,103 98,112 Q86,130 74,112Z"/>`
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
    const [w, ic] = HARF[h], t = `<g transform="translate(${x} 0)"><g class="gelen" style="--i:${bas + i}"><g class="harf"><rect class="alan" x="-7" y="10" width="${w + 14}" height="230"/>${ic}</g></g></g>`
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
<nav><button class="menu" type="button" aria-expanded="false" aria-controls="menu">${M[d].menu}</button><span class="baglar" id="menu"><a href="${r}${YOL[d].ana}#oyunlar">${M[d].oyunlar}</a>${BASVURU ? `<a href="${r}${YOL[d].test}">${TEST[d].ad}</a>` : ''}<a href="${r}${YOL[d].ana}#iletisim">${M[d].iletisim}</a></span><a class="dil" href="${r}${karsi || './'}" lang="${d === 'tr' ? 'en' : 'tr'}" hreflang="${d === 'tr' ? 'en' : 'tr'}">${M[d].diger}</a></nav></header>`
const alt = (r, d) => `<footer><span>© 2026 Paytak Labs</span><nav><a href="mailto:${EPOSTA}">${EPOSTA}</a>${SOSYAL.map(([a, l]) => `<a href="${l}">${a}</a>`).join('')}
${['kafe', 'kulube'].map(o => `<a href="${r}${YOL[d][o]}${YOL[d].gizli}">${M[d][o].ad}: ${M[d].gizlilik.toLocaleLowerCase(d)}</a>`).join('')}</nav></footer>`

// Dosya degisince adresi de degisir; tarayici eski kopyayi kullanmaz.
const surum = f => '?' + createHash('md5').update(readFileSync(join(CIKTI, f))).digest('hex').slice(0, 8)
function yaz(yol, d, { baslik, tanim, sinif, govde, karsi, resim = 'img/paylasim.jpg', kok }) {
  const r = kok ?? '../'.repeat(yol.split('/').length - 1), dosya = yol.endsWith('.html') ? yol : yol + 'index.html'
  const temiz = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
  const [tr, en] = d === 'tr' ? [yol, karsi] : [karsi, yol]
  const html = `<!doctype html>
<html lang="${d}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#ffaa78" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#1f2150" media="(prefers-color-scheme:dark)">
<title>${baslik}</title><meta name="description" content="${temiz(tanim)}">
${kok ? '' : `<link rel="canonical" href="${ADRES}/${yol}"><link rel="alternate" hreflang="tr" href="${ADRES}/${tr}"><link rel="alternate" hreflang="en" href="${ADRES}/${en}">
<meta property="og:title" content="${temiz(baslik)}"><meta property="og:description" content="${temiz(tanim)}"><meta property="og:image" content="${ADRES}/${resim}"><meta property="og:url" content="${ADRES}/${yol}"><meta name="twitter:card" content="summary_large_image">`}
<link rel="icon" href="${r}img/simge.svg" type="image/svg+xml"><link rel="preload" href="${r}font/Baloo2.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${r}stil.css${surum('stil.css')}">
</head>
<body class="${sinif}">
${sembol}
${govde(r)}
<script src="${r}site.js${surum('site.js')}"></script>
</body>
</html>
`
  mkdirSync(dirname(join(CIKTI, dosya)), { recursive: true })
  writeFileSync(join(CIKTI, dosya), html)
}

const CIKTI = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs')

// stil.css'i docs/ icine eski tarayicilarin (2018 ve sonrasi) anlayacagi yedeklerle yazar. Tarayici anlamadigi satiri atlar, ustundeki yedegi kullanir.
const ilk = v => { // clamp/min/max yerine ilk degeri koyar
  for (let m; (m = /\b(clamp|min|max)\(/.exec(v));) {
    let i = m.index + m[0].length, d = 1, son = -1
    for (; d; i++) { if (v[i] === '(') d++; else if (v[i] === ')') d--; else if (v[i] === ',' && d === 1 && son < 0) son = i }
    v = v.slice(0, m.index) + v.slice(m.index + m[0].length, son) + v.slice(i)
  }
  return v
}
const uyumlu = css => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/([{;]\s*)([a-z-]+):([^;{}]+)(?=[;}])/g, (tum, bas, ad, deger) => {
  if (/^(translate|scale|rotate|aspect-ratio)$/.test(ad)) throw Error(`Eski tarayicilar bilmiyor: ${ad}:${deger}`)
  if (ad === 'inset') { const [u, s = u, a = u, l = s] = deger.trim().split(/ (?![^(]*\))/); return `${bas}top:${u};right:${s};bottom:${a};left:${l}` }
  if (ad === 'gap') return `${bas}grid-gap:${ilk(deger)};gap:${deger}`
  if (ad.startsWith('--') || !/\b(clamp|min|max)\(|\dsvh/.test(deger)) return tum
  if (deger.includes('var(')) throw Error(`var() ile clamp/min/max ayni satirda olmaz, yedek calismaz: ${ad}:${deger}`)
  return `${bas}${ad}:${ilk(deger.replace(/svh/g, 'vh'))};${ad}:${deger}`
})
{
  const css = readFileSync(new URL('stil.css', import.meta.url), 'utf8')
  if (/:(is|has|where)\(/.test(css)) throw Error('stil.css: :is/:has/:where eski tarayicilarda butun kurali dusurur')
  writeFileSync(join(CIKTI, 'stil.css'), uyumlu(css))
}
for (const d of ['tr', 'en']) {
  const m = M[d], y = YOL[d], ky = YOL[d === 'tr' ? 'en' : 'tr']
  yaz(y.ana, d, {
    baslik: 'Paytak Labs', tanim: m.tanim, sinif: 'ana', karsi: ky.ana,
    govde: r => `${ust(r, d, ky.ana)}
<main>
<section class="giris" data-herkes="${m.herkes}" data-sayac="${m.sayac}">${ufuk()}<p class="soz">${m.giris}</p><h1 class="logo" aria-label="Paytak Labs">${logo}</h1>
<div class="oyun-alani" data-r="${r}" data-dost="yavru,mor,yavru,mavi,yavru,mor" aria-hidden="true"><img class="mina" src="${r}svg/paytak.svg" alt="" width="184" height="226" draggable="false"></div>
<p class="sayac" aria-live="polite"><img src="${r}svg/balik.svg" alt="" width="112" height="70"><b>0</b> <span>${m.oyna}</span></p></section>
<div id="oyunlar">${izler()}<h2 class="bolum">${m.oyunlarimiz}</h2>
${['kafe', 'kulube'].map(o => `<section class="oyun ${o}">${sahne(o, r, m)}<div class="yazi"><h2><a href="${r}${y[o]}">${m[o].ad}</a></h2><p>${m[o].kisa}</p><p class="durum">${m.yakinda}</p><a class="dugme" href="${r}${y[o]}">${m.git}</a></div></section>`).join('\n')}
${BASVURU ? `<section class="davet"><h2>${TEST[d].baslik}</h2><p>${TEST[d].kisa}</p><a class="dugme" href="${r}${y.test}">${TEST[d].ad}</a></section>` : ''}
</div>
<section class="deniz posta-yeri" id="iletisim">${deniz()}<div class="studyo"><div><h2>${m.hakkimizda}</h2>${m.hakkinda.map(p => `<p>${p}</p>`).join('')}</div><div><h2>${m.iletisim}</h2><p>${m.yaz}</p><a class="posta" href="mailto:${EPOSTA}">${EPOSTA.replace('@', '<wbr>@')}</a></div></div></section>
</main>${alt(r, d)}`,
  })
  for (const o of ['kafe', 'kulube']) {
    const g = m[o], diger = o === 'kafe' ? 'kulube' : 'kafe'
    const ekran = (o === 'kafe' ? [1, 2, 3, 6, 8, 7, 5, 4] : [1, 2, 3, 4, 5, 6]).map((n, i) => [`img/${o}-${n}-${d}.webp`, g.ekran[i]])
    yaz(y[o], d, {
      baslik: `${g.ad} | Paytak Labs`, tanim: g.kisa, sinif: `tanitim ${o}`, karsi: ky[o], resim: o === 'kafe' ? 'img/kafe-paylasim.jpg' : 'img/paylasim.jpg',
      govde: r => `${ust(r, d, ky[o])}
<main>
<section class="tepe">${ufuk()}<div class="oyun ${o}">${sahne(o, r, m)}<div class="yazi"><h1>${g.ad}</h1><p>${g.uzun}</p>${MAGAZA[o] ? `<a class="dugme" href="${MAGAZA[o]}">${m.indir}</a>` : `<p class="durum">${m.yakinda}</p>${BASVURU ? `<a class="dugme" href="${r}${y.test}">${TEST[d].ad}</a>` : ''}`}</div></div></section>
<dl class="bilgi">${m.bilgi.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<section class="ekranlar ${o}-e" aria-label="${m.ekranlar}" tabindex="0">${ekran.map(([s, a], i) => `<figure><img src="${r}${s}" alt="" width="600" height="1067"${i > 3 ? ' loading="lazy"' : ''}><figcaption>${a}</figcaption></figure>`).join('')}</section>
<section class="kisim"><div class="panel"><h2>${m.ozellikler}</h2><ul class="ozellikler">${g.ozellik.map(([b, p]) => `<li><h3>${b}</h3><p>${p}</p></li>`).join('')}</ul></div></section>
${g.gruplar.map(([b, not, k]) => `<section class="kisim"><h2>${b}</h2>${not ? `<p class="not">${not}</p>` : ''}<ul class="kisiler">${k.map(([f, a, n]) => `<li><span class="yuvarlak"><img src="${r}${o === 'kafe' ? `img/${f}.webp` : `svg/${f}.svg`}" alt="" loading="lazy"></span><div><h3>${a}</h3><p>${n}</p></div></li>`).join('')}</ul></section>`).join('\n')}
<section class="kisim sss"><h2>${m.sss}</h2><dl>${g.sorular.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl></section>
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
  if (BASVURU) {
    const t = TEST[d], alan = (ad, etiket, ic, not) => `<div class="alan-kutu"><label for="${ad}">${etiket}</label>${ic}${not ? `<small id="${ad}-not">${not}</small>` : ''}</div>`
    const posta = `<a href="mailto:${EPOSTA}">${EPOSTA}</a>`
    yaz(y.test, d, {
      baslik: `${t.ad} | Paytak Labs`, tanim: t.kisa, sinif: 'test', karsi: ky.test,
      govde: r => `${ust(r, d, ky.test)}
<main><section class="tepe">${ufuk()}<div class="basvuru"><div class="yazi"><h1>${t.baslik}</h1><p>${t.giris}</p></div>
<form action="${BASVURU}" method="post" data-bekle="${t.bekle}">
${alan('isim', t.isim, '<input id="isim" name="isim" autocomplete="name" required maxlength="80">')}
${alan('eposta', t.eposta, '<input id="eposta" name="eposta" type="email" autocomplete="email" required maxlength="120" aria-describedby="eposta-not">', t.epostaNot)}
<fieldset><legend>${t.platform}</legend>${['Android', 'iPhone'].map(a => `<label><input type="radio" name="platform" value="${a}" required> ${a}${a === 'iPhone' ? ' (iOS)' : ''}</label>`).join('')}<small>${t.platformNot}</small></fieldset>
<div class="ikili">${alan('yas', t.yas, `<select id="yas" name="yas" required aria-describedby="yas-not"><option value="">${t.sec}</option>${['18-24', '25-34', '35-44', '45+'].map(a => `<option>${a}</option>`).join('')}</select>`, t.yasNot)}
${alan('telefon', t.telefon, '<input id="telefon" name="telefon" required maxlength="60" aria-describedby="telefon-not">', t.telefonNot)}</div>
${alan('neden', t.neden, '<textarea id="neden" name="neden" rows="4" required maxlength="1000" aria-describedby="neden-not"></textarea>', t.nedenNot)}
<label class="tuzak" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><input type="hidden" name="dil" value="${d}"><input type="hidden" name="oyun" value="ikisi">
<label class="onay"><input type="checkbox" name="okudum" value="evet" required><span>${t.okudum(x => `<a href="${r}${y.kvkk}" target="_blank">${x}</a>`)}</span></label>
<label class="onay"><input type="checkbox" name="onay" value="evet" required><span>${t.onay}</span></label>
<button class="dugme">${t.gonder}</button><p class="hata" role="alert" hidden>${t.hata} ${posta}</p></form>
<div class="tamam" tabindex="-1" hidden><h2>${t.tamam}</h2><p>${t.tamamMetin}</p><a class="dugme" href="${r}${y.ana || './'}">${m.don}</a></div></div></section></main>${alt(r, d)}`,
    })
    yaz(y.kvkk, d, {
      baslik: `${t.kvkkAd} | ${t.ad} | Paytak Labs`, tanim: `${t.kvkkAlt}: ${t.kvkkAd}`, sinif: 'metin', karsi: ky.kvkk,
      govde: r => `${ust(r, d, ky.kvkk)}
<main><h1>${t.kvkkAd}</h1><p><a href="${r}${y.test}">${t.kvkkAlt}</a> · Paytak Labs · ${m.guncel}: ${KVKK_TARIH[d]}</p>
${t.kvkk.map(([h, p]) => `<h2>${h}</h2><p>${p.replace(EPOSTA, posta)}</p>`).join('\n')}</main>${alt(r, d)}`,
    })
  }
}
yaz('404.html', 'tr', { baslik: 'Paytak Labs', tanim: M.tr.yok, sinif: 'metin', kok: '/', karsi: 'en/', govde: r => `${ust(r, 'tr', 'en/')}<main><h1>${M.tr.yok}</h1><p>${M.tr.yokMetin}</p><p lang="en">${M.en.yok}. ${M.en.yokMetin}</p><p><a href="/">${M.tr.don}</a></p></main>` })

const renk = '.c{fill:none;stroke:#20304f;stroke-width:44;stroke-linecap:round;stroke-linejoin:round}.govde,.goz{fill:#20304f}.ak{fill:#fff}.ayak{fill:#f0641e}.alan{fill:none}'
writeFileSync(join(CIKTI, 'img/simge.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 0 252 252"><style>${renk}</style><rect x="-40" width="252" height="252" rx="56" fill="#ffc52e"/>${HARF.A[1]}</svg>`)
const GECE = { '#20304f': '#27306b', '#5a4a86': '#6a56ad', '#8d86a8': '#8a86bd', '#3f6f9c': '#3f6f9c' } // karanlik temada ay isigi gibi acik kenar cizgisi alirlar
for (const [ad, c] of [['paytak', '#20304f'], ['yavru', '#8d86a8'], ['mor', '#5a4a86'], ['mavi', '#3f6f9c']]) writeFileSync(join(CIKTI, `svg/${ad}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 14 184 226" width="184" height="226"><style>${renk.replace('.govde,.goz{fill:#20304f}', `.govde{fill:${c}}.goz{fill:#20304f}`)}${GECE[c] ? `@media(prefers-color-scheme:dark){.govde{fill:${GECE[c]};stroke:#dfe3ff;stroke-width:8;paint-order:stroke}}` : ''}</style>${HARF.A[1]}</svg>`)
writeFileSync(join(CIKTI, 'svg/balik.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -4 112 70" width="112" height="70">${baligi('#f0641e', '#ffc52e')}</svg>`)
writeFileSync(join(CIKTI, 'img/logo.svg'), satir('PAYTAK', 'l').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"').replace(/(<svg[^>]*>)/, `$1<style>${renk}</style>`))
writeFileSync(join(CIKTI, '.nojekyll'), '')
writeFileSync(join(CIKTI, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ADRES}/sitemap.xml\n`)
writeFileSync(join(CIKTI, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.values(YOL).flatMap(y => [y.ana, y.kafe, y.kulube, y.kafe + y.gizli, y.kulube + y.gizli, ...(BASVURU ? [y.test, y.kvkk] : [])]).map(u => `<url><loc>${ADRES}/${u}</loc></url>`).join('')}</urlset>\n`)
console.log('Site docs/ klasorune yazildi.')
