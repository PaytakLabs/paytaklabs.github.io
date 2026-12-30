// Paytak Labs'in kendi dunyasi: gun batiminda buzullar, buz, deniz alti. Oyunlardan hicbir cizim kullanmaz.
// Penguen, logodaki A harfinin aynisidir (#pgn sembolu, site.mjs'te sayfaya bir kez konur).
const pgn = (x, y, h, s = '', ic = '') => `<g transform="translate(${x} ${y})"><g ${s}><use href="#pgn" x="${(-h * .407).toFixed(1)}" y="${-h}" width="${(h * .814).toFixed(1)}" height="${h}"/>${ic}</g></g>`
export const baligi = (g, a) => `<path d="M4,30 C22,4 62,2 84,28 L108,10 Q102,30 108,50 L84,34 C62,60 22,58 4,30Z" fill="${g}"/><path d="M40,12 Q56,-6 70,14Z M44,48 Q56,64 66,47Z" fill="${a}"/><circle cx="24" cy="26" r="5" fill="#20304f"/>`

// Buzul: isik alan yuz, orta yuz, golge yuzu
const buzul = (x, y, w, h, ters = 1) => `<g transform="translate(${x} ${y}) scale(${ters * w / 100} ${h / 100})"><path d="M-50,0 L-40,-38 L-26,-52 L-12,-100 L6,-84 L18,-92 L30,-46 L42,-34 L50,0Z" fill="#f9c9b6"/><path d="M-50,0 L-40,-38 L-26,-52 L-12,-100 L-6,-62 L-18,-34 L-10,0Z" fill="#fff0de"/><path d="M18,-92 L30,-46 L42,-34 L50,0 H14 L20,-30 L10,-52Z" fill="#a983b4"/><path d="M6,-84 L18,-92 L10,-52 L20,-30 L14,0 H-2 L4,-40Z" fill="#d6a0b4"/></g>
<path d="M${x - w * .5},${y} H${x + w * .5} L${x + w * .36},${y + h * .16} H${x - w * .4}Z" fill="#c78fa8" opacity=".45"/>`
const kuyruk = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12,0 C-10,-40 -14,-56 -62,-80 C-34,-92 -8,-86 0,-66 C8,-86 34,-92 62,-80 C14,-56 10,-40 12,0Z" fill="#33406f"/></g>`
const marti = (x, y, s) => `<path d="M${x - 26 * s},${y - 8 * s} q${14 * s},${-14 * s} ${26 * s},${8 * s} q${12 * s},${-22 * s} ${26 * s},${-8 * s}" fill="none" stroke="#7c4a6b" stroke-width="${5 * s}" stroke-linecap="round" stroke-linejoin="round"/>`

// Ay ve yildizlar yalnizca karanlik temada gorunur (stil.css sonu)
const gok = (x, y, r, en, boy) => `<g class="gok"><g fill="none" stroke-linecap="round">${[["#62e0c2", y * 1.12, 1], ["#b48cf2", y * .72, .8]].flatMap(([c, k, o]) => [150, 96, 44].map(w => `<path d="M${-en * .1},${k + r * 1.6} C${en * .16},${k - r * 2.6} ${en * .34},${k + r * 2.8} ${en * .56},${k - r * .4} S${en * .9},${k - r * 2.4} ${en * 1.1},${k + r * .6}" stroke="${c}" stroke-width="${w * r / 66}" opacity="${.13 * o}"/>`)).join("")}</g><g fill="#fff3cf">${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 397 + 60) % en}" cy="${(i * 173) % boy - boy * .55 | 0}" r="${2 + i % 3}" opacity="${.45 + i % 4 * .15}"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="#fff3cf" opacity=".09"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff3cf"/><g fill="#e6d6ad"><circle cx="${x - r * .35}" cy="${y - r * .2}" r="${r * .2}"/><circle cx="${x + r * .3}" cy="${y + r * .3}" r="${r * .26}"/><circle cx="${x + r * .25}" cy="${y - r * .45}" r="${r * .12}"/></g></g>`

// Karanlik temada kar asagi dogru sayfa rengine karisir
const golge = (id, d, y1, y2) => `<g class="gok"><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${y1}" y2="${y2}"><stop stop-color="#1a1c3d" stop-opacity="0"/><stop offset="1" stop-color="#1a1c3d"/></linearGradient><path d="${d}" fill="url(#${id})"/></g>`

// Telefon icin dikey manzara: olculer genislige bagli, alttan hizali. Logo buz parcasinin ustunde durur (stil.css .logo ile birlikte degisir).
const dar = () => `<svg class="ufuk dar" viewBox="0 0 780 1200" aria-hidden="true">
<rect y="-2400" width="780" height="3000" fill="#f98a6c"/>
${[[860, '#fc9871'], [660, '#ffaa78'], [500, '#ffc085'], [370, '#ffd698']].map(([a, c]) => `<circle cx="390" cy="450" r="${a}" fill="${c}"/>`).join('')}<circle class="gunes-d" cx="390" cy="450" r="250" fill="#fff3cf"/>${gok(400, 330, 62, 780, 900)}
<g fill="#fff0de" opacity=".75"><path class="bulut" d="M40,196 h170 a22,22 0 0 0 0,-44 h-26 a37,37 0 0 0 -70,-12 a28,28 0 0 0 -48,17 h-26 a20,20 0 0 0 0,39Z"/><path class="bulut b2" d="M590,120 h130 a18,18 0 0 0 0,-36 h-20 a32,32 0 0 0 -60,-10 a25,25 0 0 0 -42,14 h-8 a16,16 0 0 0 0,32Z"/></g>
<g class="marti">${marti(300, 250, .9)}${marti(362, 224, .65)}${marti(520, 270, .75)}</g>
<path d="M0,624 L60,570 L170,590 L250,556 L340,592 L430,574 L520,596 L610,560 L780,590 V640 H0Z" fill="#dd8f9c"/>
<rect y="618" width="780" height="600" fill="#d58fa6"/><rect y="690" width="780" height="500" fill="#c181a8"/>
<g class="pariltilar" fill="#ffd698"><rect x="270" y="632" width="240" height="8" rx="4"/><rect x="60" y="846" width="150" height="8" rx="4"/><rect x="300" y="862" width="210" height="8" rx="4"/><rect x="600" y="842" width="120" height="8" rx="4"/></g>
${buzul(84, 650, 330, 330)}${buzul(700, 656, 370, 400, -1)}${buzul(292, 632, 130, 92, -1)}
<g class="parca"><path d="M14,744 L70,676 L250,662 L430,672 L610,660 L722,680 L768,752 L700,806 L520,796 L330,812 L110,800Z" fill="#fff6ee"/><path d="M14,744 L110,800 L330,812 L520,796 L700,806 L768,752 L756,784 L700,836 L520,824 L330,842 L110,830 L26,778Z" fill="#c9b6dc"/></g>
<path d="M0,906 L90,892 L200,904 L330,890 L470,906 L610,892 L780,902 V3000 H0Z" fill="#fff6ee"/><path d="M0,906 L90,892 L200,904 L330,890 L470,906 L610,892 L780,902 V918 L610,908 L470,922 L330,906 L200,920 L90,908 L0,922Z" fill="#d9d3ee"/>
<path d="M60,1010 L190,990 L300,1006 L200,1024Z M470,1120 L610,1102 L740,1118 L620,1136Z" fill="#fbe3d6"/>${golge("golge-d", "M0,920 L330,908 L780,916 V3000 H0Z", 915, 1130)}
<g class="sirada" style="--s:52s">${pgn(0, 972, 58, 'class="yal"')}${pgn(-56, 974, 40, 'class="yal" style="--g:#8d86a8"')}${pgn(-98, 974, 38, 'class="yal" style="--g:#8d86a8"')}</g>
</svg>`

export const ufuk = () => `${dar()}<svg class="ufuk genis" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<rect y="-900" width="1600" height="1800" fill="#f98a6c"/>
${[[900, '#fc9871'], [720, '#ffaa78'], [560, '#ffc085'], [420, '#ffd698']].map(([a, c]) => `<circle cx="800" cy="440" r="${a}" fill="${c}"/>`).join('')}<circle class="gunes" cx="800" cy="440" r="292" fill="#fff3cf"/>${gok(800, 268, 66, 1600, 760)}
<g fill="#fff0de" opacity=".75"><path class="bulut" d="M120,210 h210 a26,26 0 0 0 0,-52 h-30 a44,44 0 0 0 -84,-14 a34,34 0 0 0 -58,20 h-38 a23,23 0 0 0 0,46Z"/><path class="bulut b2" d="M1230,150 h230 a24,24 0 0 0 0,-48 h-40 a40,40 0 0 0 -76,-12 a32,32 0 0 0 -54,18 h-60 a21,21 0 0 0 0,42Z"/><path class="bulut b2" d="M1130,322 h120 a16,16 0 0 0 0,-32 h-120 a16,16 0 0 0 0,32Z"/><path class="bulut" d="M330,330 h140 a15,15 0 0 0 0,-30 h-140 a15,15 0 0 0 0,30Z"/></g>
${marti(430, 268, 1)}${marti(498, 240, .7)}${marti(1200, 262, .9)}${marti(1146, 236, .6)}
<path d="M0,545 L90,505 L170,520 L260,478 L330,512 L430,498 L520,535 L640,545Z M960,545 L1080,508 L1160,520 L1270,470 L1360,510 L1450,488 L1600,530 V545Z" fill="#dd8f9c"/>
<rect y="540" width="1600" height="360" fill="#d58fa6"/><rect y="590" width="1600" height="310" fill="#c181a8"/>
<g class="pariltilar" fill="#ffd698"><rect x="560" y="552" width="480" height="9" rx="4.5"/><rect x="610" y="574" width="380" height="8" rx="4"/><rect x="540" y="597" width="210" height="8" rx="4"/><rect x="800" y="597" width="270" height="8" rx="4"/><rect x="650" y="620" width="330" height="8" rx="4"/><rect x="590" y="642" width="140" height="7" rx="3.5"/><rect x="860" y="642" width="160" height="7" rx="3.5"/></g>
${buzul(210, 590, 420, 330)}${buzul(1420, 600, 470, 390, -1)}${buzul(500, 566, 170, 116, -1)}${buzul(1130, 562, 150, 96)}
<g class="kuyruk"><g>${kuyruk(1050, 640, .75)}</g></g>
<g class="yuzer"><path d="M470,640 L500,622 H690 L716,640 L690,656 H492Z" fill="#fff0de"/><path d="M470,640 H716 L690,660 H492Z" fill="#c9b6dc"/>${pgn(545, 634, 46, 'class="yal"')}${pgn(590, 636, 54)}${pgn(636, 634, 40, 'class="yal" style="--g:#8d86a8"')}</g>
<path d="M0,668 L120,650 L260,664 L420,652 L610,668 L820,654 L1010,668 L1220,650 L1400,664 L1600,648 V900 H0Z" fill="#fff6ee"/>
<path d="M0,668 L120,650 L260,664 L420,652 L610,668 L820,654 L1010,668 L1220,650 L1400,664 L1600,648 V664 L1400,682 L1220,668 L1010,686 L820,672 L610,686 L420,670 L260,682 L120,668 L0,686Z" fill="#d9d3ee"/>
<g fill="#fbe3d6"><path d="M60,760 L210,738 L330,752 L240,772Z M1240,748 L1420,734 L1540,752 L1390,770Z M620,850 L800,834 L980,848 L820,866Z"/></g>${golge("golge-g", "M0,684 L420,672 L1010,688 L1600,664 V901 H0Z", 680, 872)}
<g class="sirada" style="--s:70s">${pgn(0, 742, 62, 'class="yal"')}${pgn(-62, 744, 54, 'class="yal"')}${pgn(-114, 743, 40, 'class="yal" style="--g:#8d86a8"')}${pgn(-156, 744, 38, 'class="yal" style="--g:#8d86a8"')}</g>
<g class="sirada ters" style="--s:92s">${pgn(0, 772, 70, 'class="yal"')}${pgn(76, 770, 60, 'class="yal" style="--g:#5a4a86"')}</g>
${pgn(170, 806, 104, 'class="yal2"')}${pgn(262, 812, 66, 'class="yal2" style="--g:#8d86a8;--b:-1s"')}${pgn(1390, 800, 92, 'class="yal2" style="--b:-2s;--g:#5a4a86"')}${pgn(1478, 810, 112, 'class="yal2"')}
</svg>`

// Karda ayak izleri: iki oyun arasindan denize inen yol
export const izler = () => {
  const s = [], f = t => [800 + 560 * Math.sin(t * 5.4 - .4), t * 1800]
  for (let i = 0; i < 64; i++) {
    const t = i / 64, [x, y] = f(t), [x2, y2] = f(t + .002), a = Math.atan2(y2 - y, x2 - x), k = i % 2 ? 17 : -17
    s.push(`<path transform="translate(${(x - Math.sin(a) * k).toFixed()} ${(y + Math.cos(a) * k).toFixed()}) rotate(${(a * 57.3 + 90 + (i % 2 ? 12 : -12)).toFixed()})" d="M0,14 Q-8,8 -13,-10 L-6,-5 L0,-15 L6,-5 L13,-10 Q8,8 0,14Z"/>`)
  }
  return `<svg class="izler" viewBox="0 0 1600 1800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s.join('')}</svg>`
}

// Deniz alti: buzun kenarindan asagi
const dalgic = (y, s, b, o, ters, renk = '') => `<g class="dalgic${ters ? ' ters' : ''}" style="--s:${s}s;--b:-${b}s${renk}"><g transform="translate(0 ${y}) scale(${ters ? -o : o} ${o})"><g class="sal"><path class="ayak" d="M-92,-8 l-34,-14 q-6,10 4,18 q-10,8 -4,18 l34,-10Z"/><path class="govde" d="M-100,0 C-70,-42 20,-50 66,-30 C92,-26 104,-10 104,2 C104,18 88,28 66,28 C20,46 -70,38 -100,0Z"/><path class="ak" d="M-74,10 C-40,38 24,42 62,27 C40,16 -20,6 -74,10Z M66,-22 C84,-22 96,-10 96,2 C96,14 84,22 70,20 C56,12 52,-14 66,-22Z"/><path class="ayak" d="M100,-7 L130,4 L99,11Z"/><circle cx="80" cy="-5" r="5.5" fill="#20304f"/><path d="M14,-6 C-6,-2 -44,10 -58,34 C-30,34 6,20 22,2Z" fill="#131f38"/></g><g fill="#fff" opacity=".6"><circle cx="-140" cy="-6" r="6"/><circle cx="-164" cy="8" r="9"/><circle cx="-196" cy="-4" r="5"/><circle cx="-222" cy="10" r="7"/></g></g></g>`
const suru = (x, y, n, o, c, a, cls) => `<g class="suru ${cls}"><g transform="translate(${x} ${y}) scale(${o})">${Array.from({ length: n }, (_, i) => `<g transform="translate(${(i * 97) % 330} ${(i * 61) % 150})">${baligi(c, a)}</g>`).join('')}</g></g>`
export const deniz = () => `<svg class="buz-kenari" viewBox="0 0 1600 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0,0 H1600 V52 L1490,84 L1380,60 L1240,104 L1110,66 L960,92 L820,58 L660,112 L520,70 L390,96 L250,60 L120,90 L0,56Z" fill="#a9d3dd"/><path d="M0,0 H1600 V22 L1490,50 L1380,30 L1240,62 L1110,34 L960,56 L820,28 L660,68 L520,38 L390,58 L250,30 L120,54 L0,26Z" fill="#fff6ee"/></svg>
<svg class="derin" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<g fill="#fff" opacity=".07"><path d="M260,-20 L420,-20 L250,900 L-60,900Z M700,-20 L790,-20 L820,900 L600,900Z M1120,-20 L1330,-20 L1600,900 L1240,900Z"/></g>
<path d="M0,900 V760 L110,700 L210,742 L330,690 L470,790 L600,900Z M1010,900 L1150,770 L1290,810 L1400,700 L1500,740 L1600,680 V900Z" fill="#1b3557"/>
<g fill="none" stroke-linecap="round" stroke-width="15"><g class="yosun" stroke="#2f8f8a"><path d="M150,900 C120,830 180,790 150,710"/><path d="M196,900 C220,850 176,820 204,770"/></g><g class="yosun y2" stroke="#f0785f"><path d="M1440,900 V800 M1440,850 q-44,-6 -40,-56 M1440,836 q44,-6 38,-54"/></g><g class="yosun" stroke="#2f8f8a"><path d="M1530,900 C1500,840 1560,800 1526,740"/></g></g>
${suru(1180, 150, 7, .42, '#ffc52e', '#f0641e', '')}${suru(120, 480, 8, .34, '#ff9b73', '#fff0de', 's2')}
${dalgic(130, 21, 3, .9, 0)}${dalgic(230, 30, 17, .62, 1, ';--g:#5a4a86')}${dalgic(800, 26, 9, .78, 0)}${dalgic(850, 34, 30, .5, 1)}
<g fill="#fff" opacity=".35">${Array.from({ length: 16 }, (_, i) => `<circle class="kabar" style="--b:-${i * 1.3}s" cx="${(i * 223) % 1600}" cy="${880 - (i * 131) % 500}" r="${4 + i % 4 * 3}"/>`).join('')}</g>
</svg>`

// Her oyun ayni cerceveden gorunur; ustunde studyo penguenleri durur
export const cerceve = (ic, k) => `<div class="cerceve"><svg class="ustu" viewBox="0 0 1000 120" aria-hidden="true">${(k ? [[690, 92, ''], [770, 66, '--g:#8d86a8;'], [880, 104, '--g:#5a4a86;']] : [[120, 104, ''], [214, 72, '--g:#8d86a8;'], [280, 64, '--g:#8d86a8;']]).map(([x, h, c], i) => pgn(x, 119, h, `class="${i === 1 ? 'yal' : 'yal2'}" style="${c}--b:-${i}s"`)).join('')}</svg><div class="cam">${ic}<p class="balon" aria-hidden="true"></p></div></div>`
