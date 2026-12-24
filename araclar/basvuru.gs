/** @OnlyCurrentDoc
 * Tester basvurularini bagli oldugu Google E-Tablosuna yazar.
 * Kurulum: E-Tablo > Uzantilar > Apps Script > bu dosyayi yapistir > Dagit > Yeni dagitim > Web uygulamasi
 * (Yurutme: Ben, Erisim: Herkes). Verilen adres araclar/site.mjs icindeki BASVURU'ya yazilir.
 * Guncelleme: dosyayi yapistir, kaydet, "denemeEpostasi"ni calistirip izin ver, sonra
 * Dagit > Dagitimlari yonet > Duzenle > Yeni surum (adres ayni kalir).
 */
const ALANLAR = { isim: 80, eposta: 120, yas: 5, telefon: 80, oyun: 6, neden: 1000, dil: 2 }
const BASLIK = ['Tarih', 'Ad', 'E-posta', 'Yaş', 'Telefon', 'Oyun', 'Neden', 'Dil', 'Durum']
const EN_COK = 2000 // tablo bu kadar satira ulasinca yeni basvuru alinmaz
const EPOSTA = 'paytaklabs@gmail.com' // bildirimler buraya gelir, basvuranin yaniti da buraya gider
const OYUNLAR = { kafe: 'Penguenin Yağmurlu Kafesi', kulube: 'Penguen Kakao Kulübesi', ikisi: 'İki oyun' }
// Formda yazilanlar e-postaya konmaz: baskasinin adresini yazan biri ona mesaj gonderemesin.
const ONAY = {
  tr: ['Başvurunu aldık', 'Merhaba,\n\nPaytak Labs test başvurun bize ulaştı. Seçilirsen test davetini bu adrese göndereceğiz.\n\nBaşvurunun silinmesini istersen veya bu başvuruyu sen yapmadıysan bu e-postayı yanıtlaman yeterli.\n\nPaytak Labs\nhttps://paytaklabs.github.io'],
  en: ['We have received your application', 'Hello,\n\nWe have received your Paytak Labs tester application. If you are selected, we will send the test invitation to this address.\n\nIf you would like your application deleted, or if you did not make this application, just reply to this email.\n\nPaytak Labs\nhttps://paytaklabs.github.io/en/'],
}

// E-posta gitmezse (gunluk sinir, izin eksigi) basvuru yine gecerlidir; hata Yurutmeler ekraninda gorunur.
function postala(kime, konu, metin) {
  try { MailApp.sendEmail(kime, konu, metin, { name: 'Paytak Labs', replyTo: EPOSTA }) } catch (h) { console.error('E-posta gonderilemedi: ' + h) }
}

// Betik baska bir hesaptaysa basvurana yazilmaz; yoksa o hesabin adresi gonderen olarak gorunur.
function dogruHesap() {
  try { return Session.getEffectiveUser().getEmail().toLowerCase() === EPOSTA } catch (_) { return false }
}

// Apps Script ekraninda bir kez elle calistirilir: izin ister ve deneme e-postasi yollar.
function denemeEpostasi() {
  const dogru = dogruHesap()
  MailApp.sendEmail(EPOSTA, 'Paytak Labs deneme e-postası', dogru ? 'E-posta ayarı çalışıyor. Başvuranlara onay, sana bildirim gönderilecek.' : 'Bildirimler çalışıyor ama betik ' + EPOSTA + ' hesabında değil. Bu yüzden başvuranlara onay e-postası gönderilmeyecek.')
  console.log(dogru ? 'Tamam: hesap doğru, deneme e-postası gönderildi.' : 'DİKKAT: betik ' + EPOSTA + ' hesabında değil, başvuranlara e-posta gitmeyecek.')
}

function doPost(e) {
  const yanit = tamam => ContentService.createTextOutput(JSON.stringify({ tamam })).setMimeType(ContentService.MimeType.JSON)
  let g
  try { g = JSON.parse(e.postData.contents) } catch (_) { return yanit(false) }
  if (!g || typeof g !== 'object') return yanit(false)
  if (g.website) return yanit(true) // gizli kutuyu yalnizca botlar doldurur
  const v = {}
  for (const k in ALANLAR) {
    v[k] = String(g[k] == null ? '' : g[k]).trim()
    if (!v[k] || v[k].length > ALANLAR[k]) return yanit(false)
  }
  if (g.onay !== 'evet' || !/^[^\s@,;:<>()"]+@[^\s@,;:<>()"]+\.[^\s@,;:<>()"]+$/.test(v.eposta)) return yanit(false)
  if (!['18-24', '25-34', '35-44', '45+'].includes(v.yas) || !['kafe', 'kulube', 'ikisi'].includes(v.oyun) || !['tr', 'en'].includes(v.dil)) return yanit(false)

  const kilit = LockService.getScriptLock()
  try { kilit.waitLock(15000) } catch (_) { return yanit(false) }
  let ilk, tablo
  try {
    const kitap = SpreadsheetApp.getActiveSpreadsheet()
    const sayfa = kitap.getSheetByName('Başvurular') || kitap.insertSheet('Başvurular')
    if (!sayfa.getLastRow()) { sayfa.appendRow(BASLIK); sayfa.setFrozenRows(1) }
    if (sayfa.getLastRow() > EN_COK) return yanit(false)
    const satir = sayfa.getLastRow() + 1
    ilk = satir === 2 || !sayfa.getRange(2, 3, satir - 2, 1).getValues().some(r => String(r[0]).trim().toLowerCase() === v.eposta.toLowerCase())
    tablo = kitap.getUrl()
    const degerler = [v.isim, v.eposta, v.yas, v.telefon, v.oyun, v.neden, v.dil, 'Yeni']
    // Once duz metin bicimi: "=" ile baslayan yazilar formul, "18-24" tarih sayilmaz.
    sayfa.getRange(satir, 2, 1, degerler.length).setNumberFormat('@').setValues([degerler])
    sayfa.getRange(satir, 1).setValue(new Date())
    SpreadsheetApp.flush()
  } finally { kilit.releaseLock() }
  if (ilk && dogruHesap()) postala(v.eposta, ONAY[v.dil][0], ONAY[v.dil][1]) // ayni adrese bir kez
  postala(EPOSTA, 'Yeni test başvurusu: ' + OYUNLAR[v.oyun], (ilk ? 'Yeni bir test başvurusu geldi.' : 'Daha önce başvurmuş bir adresten yeni bir başvuru geldi.') + '\n\nOyun: ' + OYUNLAR[v.oyun] + '\nTelefon: ' + v.telefon + '\n\nBaşvuruların tamamı: ' + tablo)
  return yanit(true)
}
