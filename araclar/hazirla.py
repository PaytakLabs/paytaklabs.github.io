"""Oyun klasorlerinden gorselleri ve yazi tiplerini alip docs/ icine web boyutunda yazar.
Calistir: python araclar/hazirla.py"""
import struct, zlib, shutil
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

KOK = Path(__file__).resolve().parent.parent
OYUN = KOK.parent / "GameStudio"
KAFE, KULUBE = OYUN / "penguen-barista", OYUN / "penguen-kulubesi"
D = KOK / "docs"

HAVUZ = ThreadPoolExecutor(4)  # gorseller dorder dorder islenir
ISLER = []

def webp(*a, **k):
    ISLER.append(HAVUZ.submit(webp_yaz, *a, **k))

def webp_yaz(kaynak, hedef, gen=None, kalite=82):
    cikti = D / "img" / hedef
    if cikti.exists() and cikti.stat().st_mtime > Path(kaynak).stat().st_mtime:
        return  # guncel, yeniden isleme
    im = Image.open(kaynak)
    if gen and im.width > gen:
        im = im.resize((gen, round(im.height * gen / im.width)), Image.LANCZOS)
    im.save(D / "img" / hedef, quality=kalite, method=4)

def harf_kucult(kaynak, hedef):
    """Latin disi harflerin cizimini bosaltir, WOFF olarak sikistirir."""
    b = Path(kaynak).read_bytes()
    n = struct.unpack(">H", b[4:6])[0]
    t = {}
    for i in range(n):
        tag, _, o, l = struct.unpack(">4sLLL", b[12 + 16 * i:28 + 16 * i])
        t[tag.decode()] = b[o:o + l]
    adet = struct.unpack(">H", t["maxp"][4:6])[0]
    uzun = struct.unpack(">h", t["head"][50:52])[0]
    loca = [x if uzun else x * 2 for x in struct.unpack(f">{adet + 1}{'L' if uzun else 'H'}", t["loca"][:(adet + 1) * (4 if uzun else 2)])]
    iste = lambda c: 0x20 <= c <= 0x17F or 0x2010 <= c <= 0x2026 or c in (0x20AC, 0x2192, 0x2190)
    tut, c = {0}, t["cmap"]
    for i in range(struct.unpack(">H", c[2:4])[0]):
        o = struct.unpack(">L", c[8 + 8 * i:12 + 8 * i])[0]
        if struct.unpack(">H", c[o:o + 2])[0] != 4:
            continue
        s = struct.unpack(">H", c[o + 6:o + 8])[0] // 2
        a = lambda k, f="H": struct.unpack(f">{s}{f}", c[k:k + 2 * s])
        son, bas, dlt, rp = a(o + 14), a(o + 16 + 2 * s), a(o + 16 + 4 * s), o + 16 + 6 * s
        rng = a(rp)
        for j in range(s):
            for ch in range(bas[j], son[j] + 1):
                if not iste(ch): continue
                if rng[j]:
                    p = rp + 2 * j + rng[j] + 2 * (ch - bas[j])
                    g = struct.unpack(">H", c[p:p + 2])[0]
                    g = (g + dlt[j]) & 0xFFFF if g else 0
                else:
                    g = (ch + dlt[j]) & 0xFFFF
                tut.add(g)
    glyf, sira = t["glyf"], list(tut)
    while sira:  # birlesik harflerin parcalari
        g = glyf[loca[sira[-1]]:loca[sira.pop() + 1]]
        if len(g) < 10 or struct.unpack(">h", g[:2])[0] >= 0: continue
        p = 10
        while True:
            bay, k = struct.unpack(">HH", g[p:p + 4])
            if k not in tut: tut.add(k); sira.append(k)
            p += 4 + (4 if bay & 1 else 2) + (2 if bay & 8 else 4 if bay & 0x40 else 8 if bay & 0x80 else 0)
            if not bay & 0x20: break
    def topla(veri, ofs):
        y, yo = bytearray(), [0]
        for i in range(adet):
            if i in tut: y += veri[ofs[i]:ofs[i + 1]]
            y += b"\0" * (-len(y) % 4)
            yo.append(len(y))
        return bytes(y), struct.pack(f">{adet + 1}L", *yo)
    t["glyf"], t["loca"] = topla(glyf, loca)
    t["head"] = t["head"][:50] + struct.pack(">h", 1) + t["head"][52:]
    if "gvar" in t:
        g = t["gvar"]
        bay, dizi = struct.unpack(">HL", g[14:20])
        f = f">{adet + 1}{'L' if bay & 1 else 'H'}"
        o = [x if bay & 1 else x * 2 for x in struct.unpack(f, g[20:20 + struct.calcsize(f)])]
        ortak_ofs, ortak_n = struct.unpack(">L", g[8:12])[0], struct.unpack(">H", g[6:8])[0]
        eksen = struct.unpack(">H", g[4:6])[0]
        ortak = g[ortak_ofs:ortak_ofs + ortak_n * eksen * 2]
        veri, yo = topla(g[dizi:], o)
        yb = 20 + len(yo)
        t["gvar"] = g[:8] + struct.pack(">L", yb) + g[12:14] + struct.pack(">HL", bay | 1, yb + len(ortak)) + yo + ortak + veri
    for k in ("DSIG", "GSUB", "GDEF", "GPOS") if "Baloo" in str(kaynak) else ("DSIG", "GSUB"):
        t.pop(k, None)
    def top(d):
        d += b"\0" * (-len(d) % 4)
        return sum(struct.unpack(f">{len(d) // 4}L", d)) & 0xFFFFFFFF
    t["head"] = t["head"][:8] + b"\0" * 4 + t["head"][12:]
    ad = sorted(t)
    es = max(i for i in range(16) if 2 ** i <= len(ad))
    sfnt = struct.pack(">LHHHH", 0x10000, len(ad), 16 * 2 ** es, es, 16 * (len(ad) - 2 ** es))
    o = 12 + 16 * len(ad)
    for k in ad:
        sfnt += struct.pack(">4sLLL", k.encode(), top(t[k]), o, len(t[k])); o += len(t[k]) + (-len(t[k]) % 4)
    toplam = o
    ayar = (0xB1B0AFBA - top(sfnt) - sum(top(t[k]) for k in ad)) & 0xFFFFFFFF
    kontrol = {k: top(t[k]) for k in ad}
    t["head"] = t["head"][:8] + struct.pack(">L", ayar) + t["head"][12:]
    diz, govde, o = b"", b"", 44 + 20 * len(ad)
    for k in ad:
        z = zlib.compress(t[k], 9)
        if len(z) >= len(t[k]): z = t[k]
        diz += struct.pack(">4sLLLL", k.encode(), o + len(govde), len(z), len(t[k]), kontrol[k])
        govde += z + b"\0" * (-len(z) % 4)
    bas = struct.pack(">4sLLHHLHHLLLLL", b"wOFF", 0x10000, o + len(govde), len(ad), 0, toplam, 1, 0, 0, 0, 0, 0, 0)
    (D / "font" / hedef).write_bytes(bas + diz + govde)

def manzara():
    """Oyunun dis manzara cizimlerinden gokyuzu seritlerini ve tek tek agac, kardan adam, lamba parcalarini ayirir."""
    import re, xml.etree.ElementTree as ET
    ET.register_namespace("", "http://www.w3.org/2000/svg")
    N = "{http://www.w3.org/2000/svg}"
    def kaydet(ad, kutu, parcalar):
        k = ET.Element(N + "svg", {"viewBox": kutu, "width": kutu.split()[2], "height": kutu.split()[3]})
        k.extend(parcalar)
        ET.ElementTree(k).write(D / "svg" / ad, encoding="utf-8")
    for kaynak, ad, agac in (("peak-outside", "gece", 523), ("outside", "gunduz", 318)):
        r = list(ET.parse(KULUBE / f"assets/art/iso/{kaynak}.svg").getroot())
        orman = [i for i, e in enumerate(r) if re.match(r"translate\([\d.]+,8[34]\d", e.get("transform", ""))]
        kaydet(f"{ad}.svg", "0 60 2500 800", r[: orman[-1] + 1])
        if ad == "gunduz":
            for i, isim, kutu in ((318, "cam", "-80 -200 160 230"), (323, "kardanadam", "-80 -150 160 180"), (326, "lamba", "-60 -190 120 210")):
                e = r[i]; e.set("transform", ""); kaydet(f"{isim}.svg", kutu, [e])

def kafe_sahnesi():
    """Kafe duvarini aynalayip genis bir sahne yapar; soldaki pencereyi duvar dokusuyla kapatir."""
    from PIL import ImageFilter, ImageOps
    a = Image.open(KAFE / "assets/backgrounds/cafe_interior.png").convert("RGB").resize((864, 1536), Image.LANCZOS)
    sol = ImageOps.mirror(a)
    yama = sol.crop((150, 5, 714, 235)).resize((604, 420), Image.LANCZOS)
    maske = Image.new("L", yama.size, 0); maske.paste(255, (22, 22, 582, 398))
    sol.paste(yama, (130, 218), maske.filter(ImageFilter.GaussianBlur(9)))
    g = Image.new("RGB", (1728, 900)); g.paste(sol.crop((0, 0, 864, 900)), (0, 0)); g.paste(a.crop((0, 0, 864, 900)), (864, 0))
    g.save(D / "img/kafe-duvar.webp", quality=82, method=4)
    g.crop((0, 768, 1728, 900)).save(D / "img/kafe-tezgah.webp", quality=82, method=4)
    ahsap = a.crop((0, 790, 864, 1536)); m = Image.new("RGB", (1728, 1492))
    m.paste(ahsap, (0, 0)); m.paste(ImageOps.mirror(ahsap), (864, 0)); m.paste(ImageOps.flip(m.crop((0, 0, 1728, 746))), (0, 746))
    m.save(D / "img/ahsap.webp", quality=72, method=4)
    s = KAFE / "assets/sprites"
    for ad in ("counter_gramophone", "counter_books", "counter_plant", "counter_jar", "counter_candles", "counter_radio", "antique_clock", "typewriter",
               "garland_autumn", "garland_winter", "garland_spring", "garland_summer", "season_autumn", "season_winter", "season_spring", "season_summer",
               "curtain_linen", "sky_painting", "postcard", "teddy_bear", "umbrella_stand", "acorn_mailbox"):
        webp(s / f"decor/{ad}.png", f"{ad}.webp", 620 if ad.startswith(("garland", "curtain")) else 340, 86)
    for ad in ("swan_latte", "birthday_cake", "coffee_beans", "cinnamon_roll", "jam_cookie", "ceramic_cup", "cookie_bag", "two_cups", "carrot_cake", "lavender", "toy_yarn", "honey"):
        webp(s / f"items/{ad}.png", f"{ad}.webp", 340, 86)
    for ad in ("cafe_cat_walk", "cafe_cat_sit", "bear", "frog", "red_panda", "hedgehog"):
        webp(s / f"characters/{ad}.png", f"{ad}.webp", None, 86)

if __name__ == "__main__":
    for k in ("img", "font", "svg"): (D / k).mkdir(parents=True, exist_ok=True)
    k = KAFE / "assets/sprites/characters"
    for ad in ("barista_penguin", "owl", "fox", "turtle", "cafe_cat_sleep"):
        webp(k / f"{ad}.png", f"{ad}.webp", kalite=88)
    for dil in ("tr", "en"):
        for f in sorted((KAFE / "store/ekran" / dil).glob("*.png")):
            webp(f, f"kafe-{f.stem[0]}-{dil}.webp", 600)
    for f in sorted((KOK / "istem-penguen-kakao-klubesi/gorseller").glob("*.jpg")):  # 1-kafe-tr.jpg -> kulube-1-tr.webp
        webp(f, f"kulube-{f.stem[0]}-{f.stem[-2:]}.webp", 600, 84)
    Image.open(KAFE / "store/feature_graphic_1024x500.png").convert("RGB").save(D / "img/kafe-paylasim.jpg", quality=85)
    for ad in ("mina", "lodge", "rabbit", "fox", "waiter", "cocoa-cup", "owl", "otter", "turtle", "squirrel", "leopard", "reindeer",
               "bear", "walrus", "barista", "baker", "cook", "runner", "skater", "skater-2", "cocoa-bean",
               "baklava", "kunefe", "croissant", "cinnamon-roll", "marshmallow-cocoa", "salep", "cheesecake", "churros"):
        shutil.copy(KULUBE / f"assets/art/{ad}.svg", D / "svg")
    for ad in ("ponpon", "ruzgar", "mese", "luna", "yosun", "yildiz"):
        shutil.copy(KULUBE / f"godot/assets/art/regular-{ad}.svg", D / "svg")
    for ad in ("room", "table", "chair-s", "chair-e", "counter", "counter-back", "cocoa-machine", "oven", "stove", "fireplace", "piano", "bookshelf",
               "armchair", "floor-lamp", "rug-round", "xmas-tree", "plant", "flower-pot", "snow-globe", "milk-churn", "cocoa-grinder", "sugar-jar",
               "flour-mill", "fence-front", "project-bigtree", "project-lantern", "project-sleigh", "project-cablecar", "project-mailbox", "project-grandpa", "project-fountain"):
        shutil.copy(KULUBE / f"assets/art/iso/{ad}.svg", D / "svg")
    manzara()
    kafe_sahnesi()
    for ad in ("Baloo2", "Nunito"):
        harf_kucult(KULUBE / f"assets/fonts/{ad}.ttf", f"{ad}.woff")
        shutil.copy(KULUBE / f"site/OFL-{ad}.txt", D / "font")
    for i in ISLER:
        i.result()
