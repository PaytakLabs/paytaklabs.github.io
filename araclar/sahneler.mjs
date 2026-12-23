// Oyunlarin kendi cizimleriyle kurulan pencere sahneleri. soz: karakterlerin baloncuk metinleri. r: docs/ kokune giden goreli yol.
import { readFileSync } from 'node:fs'
const DOCS = new URL('../docs/', import.meta.url)
const kutu = {}
const olcu = ad => (kutu[ad] ??= readFileSync(new URL(`svg/${ad}.svg`, DOCS), 'utf8').match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number))

// svg cizimi: ayaginin bastigi (x,y) noktasi ve boyuyla yerlestirir
const koy = (r, ad, x, y, h, s = '') => { const [, , w0, h0] = olcu(ad), w = w0 * h / h0; return `<image href="${r}svg/${ad}.svg" x="${(x - w / 2).toFixed(1)}" y="${(y - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" ${s}/>` }
const resim = (r, ad, x, y, w, h, s = '') => `<image href="${r}img/${ad}.webp" x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet" ${s}/>`

// ---------- yagmurlu kafe ----------
const damla = Array.from({ length: 60 }, (_, i) => `M${(i * 137.5) % 480 | 0},${(i * 83.7) % 340 | 0}l-4,${16 + i % 3 * 6}`).join('')
const taneler = (c, n, s) => Array.from({ length: n }, (_, i) => `<${c} cx="${(i * 137.5) % 480 | 0}" cy="${(i * 97.3) % 340 | 0}" ${s(i)}/>`).join('')
export const kafe_sahnesi = (r, soz) => {
  const hava = { sonbahar: `<path d="${damla}" stroke="#d3e6f1" stroke-width="2" stroke-linecap="round" opacity=".75"/>`, kis: `<g fill="#fff">${taneler('circle', 46, i => `r="${2 + i % 4}"`)}</g>`, ilkbahar: `<g fill="#f6b7c6">${taneler('ellipse', 30, i => `rx="7" ry="4" transform="rotate(${i * 40 % 90} ${(i * 137.5) % 480 | 0} ${(i * 97.3) % 340 | 0})"`)}</g>` }
  const mevsim = [['sonbahar', 'autumn', ['#4f7389', '#36586c'], '#2c4757', '#233b49'], ['kis', 'winter', ['#8fa9c4', '#c3d3e3'], '#e9f0f7', '#fff'], ['ilkbahar', 'spring', ['#a9d5e8', '#fbe3dc'], '#9cc08a', '#7fae78']]
  return `<div class="sahne" aria-hidden="true"><svg viewBox="0 0 1728 900" preserveAspectRatio="xMaxYMax slice"><defs><clipPath id="cam"><rect x="1056" y="274" width="478" height="306"/></clipPath>
<radialGradient id="lamba-i"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".42"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
${mevsim.map(([a, , [u, l]]) => `<linearGradient id="g-${a}" x2="0" y2="1"><stop stop-color="${u}"/><stop offset="1" stop-color="${l}"/></linearGradient>`).join('')}</defs>
<image href="${r}img/kafe-duvar.webp" width="1728" height="900"/>
<g clip-path="url(#cam)">${mevsim.map(([a, , , t1, t2]) => `<g class="m ${a}"><rect x="1056" y="274" width="478" height="306" fill="url(#g-${a})"/><path d="M1056,500 Q1140,440 1240,490 T1420,470 T1540,490 V590 H1056Z" fill="${t1}"/><path d="M1056,540 Q1180,490 1300,535 T1540,520 V590 H1056Z" fill="${t2}"/><g transform="translate(1056 274)"><g class="yag ${a}"><g>${hava[a]}</g><g transform="translate(0 -340)">${hava[a]}</g></g></g></g>`).join('')}</g>
${resim(r, 'curtain_linen', 1295, 660, 600, 440)}
${mevsim.map(([a, e]) => `<g class="m ${a}">${resim(r, `garland_${e}`, 1295, 322, 560, 130)}</g>`).join('')}
${[84, 780, 948, 1644].map((x, i) => `<circle class="titre" style="--b:-${i}s" cx="${x}" cy="225" r="190" fill="url(#lamba-i)"/>`).join('')}
${resim(r, 'counter_books', 790, 474, 92, 84)}${resim(r, 'counter_gramophone', 885, 474, 120, 130)}${resim(r, 'counter_plant', 975, 474, 80, 96)}${resim(r, 'counter_jar', 1668, 474, 84, 100)}${resim(r, 'counter_radio', 60, 474, 120, 90)}
${resim(r, 'antique_clock', 1650, 690, 90, 170)}${resim(r, 'sky_painting', 880, 670, 170, 150)}
<g class="yal2" style="--b:-1s" data-soz="${soz[0]}">${resim(r, 'owl', 1080, 800, 300, 380)}</g><g class="yal2" style="--b:-2.2s" data-soz="${soz[2]}">${resim(r, 'fox', 1530, 800, 250, 405)}</g>
<g class="yal2" data-soz="${soz[1]}">${resim(r, 'barista_penguin', 1300, 822, 280, 482)}</g>
<image href="${r}img/kafe-tezgah.webp" y="768" width="1728" height="132"/><rect y="764" width="1728" height="7" fill="#1b1412" opacity=".55"/>
${resim(r, 'typewriter', 890, 868, 160, 150)}${resim(r, 'coffee_beans', 1035, 862, 110, 112)}${resim(r, 'swan_latte', 1180, 872, 118, 90)}<path class="buhar" d="M1168,775 q-12,-22 2,-42 t0,-42 M1190,775 q-12,-22 2,-42 t0,-42" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
${mevsim.map(([a, e]) => `<g class="m ${a}">${resim(r, `season_${e}`, 1385, 876, 140, 125)}</g>`).join('')}
<g data-soz="${soz[3]}">${resim(r, 'cafe_cat_sleep', 1572, 872, 235, 139)}</g>${resim(r, 'counter_candles', 720, 860, 130, 105)}${resim(r, 'cinnamon_roll', 590, 866, 120, 90)}${resim(r, 'honey', 470, 862, 90, 105)}${resim(r, 'birthday_cake', 340, 866, 130, 125)}${resim(r, 'lavender', 200, 862, 100, 120)}${resim(r, 'cookie_bag', 80, 866, 110, 125)}
</svg></div>`
}

// ---------- kakao kulubesi: oyundaki yerlesim, ayni izometrik hesap ----------
const TABAK = ['baklava', 'kunefe', 'croissant', 'cinnamon-roll', 'marshmallow-cocoa', 'salep', 'cheesecake', 'churros']
export const kulube_sahnesi = (r, soz) => {
  const p = (x, y) => [(x - y) * 62, (x + y) * 31], es = []
  const esya = (ad, x, y, dz = 0) => { const [vx, vy, w, h] = olcu(ad), [X, Y] = p(x, y); es.push([x + y + dz, `<image href="${r}svg/${ad}.svg" x="${X + vx}" y="${Y + vy}" width="${w}" height="${h}"/>`]) }
  const kisi = (ad, x, y, h = 104, dz = 0, yuk = 0, s = '') => { const [X, Y] = p(x, y); es.push([x + y + dz, `<g class="yal2" style="--b:-${(x * 1.3 % 3).toFixed(1)}s"${s ? ` data-soz="${s}"` : ''}>${koy(r, ad, X, Y + 8 - yuk, h)}</g>`]) }
  esya('rug-round', 3.6, 6.9, -20)
  esya('counter-back', 10.7, .1); esya('cocoa-machine', 11.2, .4, .1); esya('oven', 13, .4, .1); esya('stove', 14.8, .4, .1)
  kisi('barista', 11.95, 1, 100, 0, 18); kisi('baker', 13.75, 1, 112, 0, 18); kisi('cook', 15.55, 1, 106, 0, 18, soz[2])
  esya('counter', 10.7, 1.45, .8)
  esya('milk-churn', 17.7, 2.8); esya('cocoa-grinder', 17.7, .9); esya('sugar-jar', 19.3, 2.8); esya('flour-mill', 19.3, .8)
  esya('fireplace', 5.6, .9); esya('bookshelf', 1, .7); esya('piano', .9, 5.4); esya('armchair', 2.4, 6.2); esya('floor-lamp', .8, 7.6); esya('xmas-tree', 8.6, .9)
  esya('plant', 10.4, 6.2); esya('plant', 19.5, 13.5); esya('flower-pot', .6, 13.4); esya('snow-globe', 19.3, 6.4)
  const konuk = ['rabbit', 'owl', 'fox', 'otter', 'bear', 'turtle', 'squirrel', 'walrus', 'leopard', 'reindeer']
  ;[[12.5, 4.7, 2], [15.8, 4.7, 1], [3.6, 3, 2], [7.4, 4.5, 2], [3, 10.4, 2], [7.2, 11.4, 1], [12.8, 10, 2], [17.2, 10.6, 1]].forEach(([x, y, n], i) => {
    esya('chair-s', x - .75, y + .55, -.3); esya('chair-e', x + .75, y - .55, -.3)
    kisi(konuk[i % 10], x - .68, y + .62, 100, -.1, 24, i === 2 ? soz[3] : ''); if (n > 1) kisi(konuk[(i + 5) % 10], x + .68, y - .62, 100, -.1, 24)
    esya('table', x, y, .4)
    const [X, Y] = p(x, y); es.push([x + y + .5, koy(r, TABAK[i], X, Y - 36, 40)])
  })
  kisi('waiter', 9.7, 7.6, 118, 0, 0, soz[1]); kisi('mina', 14.4, 7.2, 126, 0, 0, soz[0]); kisi('runner', 5.4, 8.2, 108)
  es.sort((a, b) => a[0] - b[0])
  const [rx, ry, rw, rh] = olcu('room')
  const disari = (ad, x, y, h) => koy(r, ad, x, y, h)
  return `<div class="sahne" aria-hidden="true"><div class="gun"></div><div class="gece"></div><svg viewBox="-960 -430 2330 1580" preserveAspectRatio="xMidYMid slice">
<defs><radialGradient id="soba"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>
<path class="kar-z" d="M-1020,150 Q0,60 900,140 T2900,120 T6000,140 V4000 H-1020Z"/>
${disari('cam', -880, 330, 230)}${disari('cam', -720, 210, 170)}${disari('cam', 1330, 330, 220)}${disari('cam', 1480, 240, 170)}${disari('project-lantern', -650, 440, 400)}
<path d="M-868,434 L372,1054 L1240,620 L1262,672 L372,1118 L-890,486Z" fill="#4a5a86" opacity=".22"/>
<image href="${r}svg/room.svg" x="${rx}" y="${ry}" width="${rw}" height="${rh}"/>
<circle class="titre" cx="300" cy="190" r="260" fill="url(#soba)"/>
${es.map(e => e[1]).join('\n')}
${disari('kardanadam', -640, 1010, 200)}${disari('cam', -850, 1130, 300)}${disari('project-sleigh', -330, 1200, 190)}${disari('project-mailbox', 960, 1010, 210)}${disari('lamba', 760, 1110, 230)}${disari('cam', 1290, 1330, 310)}${disari('kardanadam', 1110, 1300, 190)}${disari('project-fountain', 1650, 1390, 330)}${disari('cam', 2010, 1330, 260)}${disari('cam', 1850, 330, 240)}${disari('cam', 2500, 300, 200)}${disari('cam', 2660, 380, 260)}${disari('cam', 2620, 1400, 330)}${disari('kardanadam', 2330, 1400, 190)}${disari('cam', -560, 1390, 250)}
</svg><svg class="kar" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">${[0, 400].map(y => Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 137.5) % 400 | 0}" cy="${y + (i * 83.7) % 400 | 0}" r="${1.2 + i % 3 * .8}"/>`).join('')).join('')}</svg></div>`
}

