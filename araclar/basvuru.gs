/** @OnlyCurrentDoc
 * Tester basvurularini bagli oldugu Google E-Tablosuna yazar.
 * Kurulum: E-Tablo > Uzantilar > Apps Script > bu dosyayi yapistir > Dagit > Yeni dagitim > Web uygulamasi
 * (Yurutme: Ben, Erisim: Herkes). Verilen adres araclar/site.mjs icindeki BASVURU'ya yazilir.
 * Guncelleme: dosyayi yapistir, kaydet, Dagit > Dagitimlari yonet > Duzenle > Yeni surum (adres ayni kalir).
 * E-posta gondermez; basvurular yalnizca tabloya yazilir.
 */
const ALANLAR = { isim: 80, eposta: 120, yas: 5, telefon: 80, oyun: 6, neden: 1000, dil: 2 }
const BASLIK = ['Tarih', 'Ad', 'E-posta', 'Yaş', 'Telefon', 'Oyun', 'Neden', 'Dil', 'Durum']
const EN_COK = 2000 // tablo bu kadar satira ulasinca yeni basvuru alinmaz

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
  try {
    const kitap = SpreadsheetApp.getActiveSpreadsheet()
    const sayfa = kitap.getSheetByName('Başvurular') || kitap.insertSheet('Başvurular')
    if (!sayfa.getLastRow()) { sayfa.appendRow(BASLIK); sayfa.setFrozenRows(1) }
    if (sayfa.getLastRow() > EN_COK) return yanit(false)
    const satir = sayfa.getLastRow() + 1
    const degerler = [v.isim, v.eposta, v.yas, v.telefon, v.oyun, v.neden, v.dil, 'Yeni']
    // Once duz metin bicimi: "=" ile baslayan yazilar formul, "18-24" tarih sayilmaz.
    sayfa.getRange(satir, 2, 1, degerler.length).setNumberFormat('@').setValues([degerler])
    sayfa.getRange(satir, 1).setValue(new Date())
    SpreadsheetApp.flush()
    return yanit(true)
  } finally { kilit.releaseLock() }
}
