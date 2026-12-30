// Eski telefonlar icin: ?. , ??, bos catch ve AbortSignal.timeout kullanma; tek biri butun betigi durdurur.
{
  // Dil: ilk ziyarette tarayicisi Turkce olmayanlari Ingilizce ana sayfaya gonderir, secimi hatirlar.
  let dil = null
  try { dil = localStorage.getItem('dil') } catch (_) {}
  const ana = document.body.classList.contains('ana'), tr = document.documentElement.lang === 'tr'
  if (ana && tr && !dil && !/^tr/i.test(navigator.language)) location.replace('en/' + location.hash)
  const dilDugme = document.querySelector('.dil')
  if (dilDugme) dilDugme.addEventListener('click', () => { try { localStorage.setItem('dil', tr ? 'en' : 'tr') } catch (_) {} })

  // Telefonda ic sayfalarin menusu
  const menu = document.querySelector('.menu'), bas = document.querySelector('header')
  const ac = a => { bas.classList.toggle('acik', a); menu.setAttribute('aria-expanded', a) }
  if (menu) menu.addEventListener('click', () => ac(!bas.classList.contains('acik')))
  addEventListener('click', e => { if (menu && !e.target.closest('.menu')) ac(false) })
  addEventListener('keydown', e => { if (e.key === 'Escape' && bas && bas.classList.contains('acik')) { ac(false); menu.focus() } })

  // Logo: dokunulan harf yerinde yalpalar, A penguenleri imlece bakar.
  const logo = document.querySelector('.ana .logo')
  if (logo) setTimeout(() => {
    logo.classList.add('geldi')
    for (const h of logo.querySelectorAll('.harf')) {
      h.addEventListener('pointerenter', () => h.classList.add('sek'))
      h.addEventListener('animationend', e => { if (e.animationName === 'yalpa') h.classList.remove('sek') })
    }
  }, 2300)
  const gozler = document.querySelectorAll('.ana .buyuk .bak')
  addEventListener('pointermove', e => {
    for (const g of gozler) {
      const k = g.closest('.harf').getBoundingClientRect(), x = e.clientX - k.x - k.width / 2, y = e.clientY - k.y - k.height * .4, u = Math.hypot(x, y) || 1, n = Math.min(8, u / 20)
      g.setAttribute('transform', `translate(${(x / u * n).toFixed(1)} ${(y / u * n).toFixed(1)})`)
    }
  }, { passive: true })

  // Ekranda olmayan sahnelerin hareketi durur
  const bekci = new IntersectionObserver(l => { for (const g of l) g.target.classList.toggle('dur', !g.isIntersecting) })
  for (const e of document.querySelectorAll('.giris, .tepe, .cerceve, .deniz')) bekci.observe(e)

  const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches
  if (sakin) for (const s of document.querySelectorAll('svg.koy')) s.pauseAnimations()

  // Pencereler: karakterler sirayla konusur, dokunulan hemen cevap verir; arada mevsim ya da gunun saati degisir.
  for (const cam of document.querySelectorAll('.cam')) {
    const o = cam.closest('.oyun'), balon = cam.querySelector('.balon'), kisiler = [...cam.querySelectorAll('[data-soz]')]
    const son = o.classList.contains('kafe') ? 3 : 2
    let sira = 0, saat = 0, tur = 0
    const konus = k => {
      const c = cam.getBoundingClientRect(), b = k.getBoundingClientRect()
      balon.textContent = k.dataset.soz
      const en = balon.offsetWidth, boy = balon.offsetHeight, orta = b.x + b.width / 2 - c.x - cam.clientLeft
      const x = Math.max(8, Math.min(cam.clientWidth - en - 8, orta - en / 2)), y = Math.max(8, b.y - c.y - cam.clientTop - boy - 12)
      balon.style.left = x + 'px'; balon.style.top = y + 'px'; balon.style.setProperty('--uc', Math.max(18, Math.min(en - 18, orta - x)) + 'px')
      balon.classList.remove('acik'); void balon.offsetWidth; balon.classList.add('acik')
      clearTimeout(saat); saat = setTimeout(sonraki, 4200)
    }
    const sonraki = () => {
      if (!sakin && ++tur % 3 === 0) { const n = (+(o.dataset.m || 0) + 1) % son; if (n) o.dataset.m = n; else delete o.dataset.m }
      konus(kisiler[sira++ % kisiler.length])
    }
    for (const k of kisiler) k.addEventListener('click', () => konus(k))
    new IntersectionObserver(([g]) => { clearTimeout(saat); if (g.isIntersecting) saat = setTimeout(sonraki, 900) }, { threshold: .4 }).observe(cam)
  }

  // Tester basvurusu: Google Apps Script'e gonderir, ancak kaydedildigi yaniti gelince tesekkur gosterir.
  const form = document.querySelector('.basvuru form')
  if (form) {
    const dugme = form.querySelector('button'), hata = form.querySelector('.hata')
    form.addEventListener('submit', async e => {
      e.preventDefault()
      const ad = dugme.textContent
      const v = {}
      new FormData(form).forEach((d, k) => { v[k] = d })
      v.telefon = `${v.platform}: ${v.telefon}` // tabloda tek sutun
      dugme.disabled = true; dugme.textContent = form.dataset.bekle; hata.hidden = true
      const iptal = window.AbortController ? new AbortController() : null, sure = setTimeout(() => { if (iptal) iptal.abort() }, 30000)
      try {
        const y = await fetch(form.action, { method: 'POST', body: JSON.stringify(v), signal: iptal ? iptal.signal : undefined })
        if (!(await y.json()).tamam) throw 0
        const t = document.querySelector('.tamam')
        document.querySelector('.basvuru .yazi').hidden = form.hidden = true; form.parentNode.classList.add('bitti'); t.hidden = false; t.focus({ preventScroll: true }); document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 0)
      } catch (_) { hata.hidden = false }
      clearTimeout(sure)
      dugme.disabled = false; dugme.textContent = ad
    })
  }

  // Paytak oyunu: penguen imleci (ya da parmagi, ok tuslarini) izler, denizden ziplayan baligi yakalar; her 3 balikta arkasina bir dost takilir.
  const alan = document.querySelector('.oyun-alani')
  if (alan) {
    const giris = alan.parentNode, mina = alan.querySelector('.mina'), kok = alan.dataset.r, dostlar = alan.dataset.dost.split(',')
    const sayi = giris.querySelector('.sayac b'), yazi = giris.querySelector('.sayac span')
    let G = 0, Y = 0, su = 0, x = 0, hedef = 0, puan = 0, once = 0, gorunur = false, dogum = 0, tus = 0, yon = 1, yol = 0
    const iz = [], kuyruk = [], cekler = []
    const olc = () => { G = giris.clientWidth; Y = giris.clientHeight; su = matchMedia('(max-width:600px)').matches ? Y - G * .39 : Y * .74 } // su: baliklarin ciktigi kiyi
    const ekle = (ad, sinif) => { const i = new Image(); i.src = `${kok}svg/${ad}.svg`; i.alt = ''; i.className = sinif; alan.append(i); return i }
    const ciz = (e, ex, ey, aci = 0, ters = 1) => { e.style.transform = `translate(${ex}px,${ey}px) translate(-50%,-100%) rotate(${aci}deg) scaleX(${ters})` }
    const taban = () => Y - 58
    olc(); addEventListener('resize', olc)
    x = hedef = G * .5
    // Fare: pointer olaylari. Parmak: touch olaylari, cunku sayfa kaymaya baslayinca tarayici pointermove'u keser, touchmove surer.
    let parmak = false
    const git = e => { if (e.pointerType !== 'touch') hedef = e.clientX }
    const dokun = e => { parmak = true; hedef = e.touches[0].clientX }
    const birak = e => { parmak = e.touches.length > 0 }
    for (const ad of ['pointermove', 'pointerdown']) giris.addEventListener(ad, git, { passive: true })
    for (const ad of ['touchstart', 'touchmove']) giris.addEventListener(ad, dokun, { passive: true })
    for (const ad of ['touchend', 'touchcancel']) giris.addEventListener(ad, birak, { passive: true })
    addEventListener('keydown', e => { if (gorunur && /^Arrow(Left|Right)$/.test(e.key)) tus = e.key === 'ArrowLeft' ? -1 : 1 })
    addEventListener('keyup', () => { tus = 0 })
    const kare = t => {
      if (!gorunur) return
      const dt = Math.min(.05, (t - once) / 1000 || 0); once = t
      if (tus) hedef = x + tus * 60
      hedef = Math.max(40, Math.min(G - 40, hedef))
      const f = hedef - x, hiz = parmak ? Math.abs(f) * 16 : Math.min(Math.abs(f) * 4, Math.max(360, G * .45)), adim = Math.sign(f) * hiz * dt
      if (Math.abs(f) > 3) { x += adim; yol += Math.abs(adim); if (Math.abs(f) > 12) yon = Math.sign(f); iz.unshift([x, yol]); if (iz.length > 900) iz.pop() }
      ciz(mina, x, taban() - Math.abs(Math.sin(yol / 17)) * 5, Math.sin(yol / 17) * 8, yon)
      kuyruk.forEach((k, i) => {
        const ist = yol - 82 - i * 58, n = iz.find(p => p[1] <= ist), kx = n ? n[0] : k.x + Math.sign(x - k.x) * Math.min(Math.abs(x - k.x), 0)
        if (n) k.x = kx
        ciz(k.e, k.x, taban() + 4, n ? Math.sin(ist / 15) * 8 : 0)
      })
      if (!sakin && (dogum -= dt) < 0 && cekler.length < 5) { dogum = .9 + Math.random() * .8; const e = ekle('balik', 'cek'), bx = 40 + Math.random() * (G - 80); cekler.push({ e, x: bx, y: su, v: -Y * (.62 + Math.random() * .16), vx: (G / 2 - bx) * (.1 + Math.random() * .3) }) }
      for (let i = cekler.length; i--;) {
        const c = cekler[i]; c.v += Y * .62 * dt; c.y += c.v * dt; c.x += c.vx * dt; ciz(c.e, c.x, c.y, Math.atan2(c.v, Math.abs(c.vx) + 40) * 57.3 * (c.vx < 0 ? -1 : 1), c.vx < 0 ? 1 : -1)
        const yakin = c.v > 0 && Math.abs(c.x - x) < 58 && c.y > taban() - mina.clientHeight && c.y < taban()
        if (yakin || c.y > taban() + 6) { c.e.remove(); cekler.splice(i, 1) }
        if (yakin) {
          sayi.textContent = ++puan; yazi.textContent = giris.dataset.sayac
          if (puan % 3 === 0 && kuyruk.length < dostlar.length) { const e = ekle(dostlar[kuyruk.length], 'dost'); alan.prepend(e); kuyruk.push({ e, x: -60 }); if (kuyruk.length === dostlar.length) yazi.textContent = giris.dataset.herkes }
        }
      }
      requestAnimationFrame(kare)
    }
    ciz(mina, x, taban())
    new IntersectionObserver(([g]) => { const v = gorunur; gorunur = g.isIntersecting; if (gorunur && !v) { once = performance.now(); requestAnimationFrame(kare) } }).observe(giris)
  }
}
