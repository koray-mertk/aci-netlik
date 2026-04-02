#!/usr/bin/env python3
import os, json, re
from pathlib import Path
from datetime import datetime

VAULT_YOLU = r"C:\Users\Koray Mert\Documents"
CIKTI_KLASORU = "data"

def frontmatter_oku(icerik):
    if not icerik.startswith("---"):
        return {}, icerik
    parcalar = icerik.split("---", 2)
    if len(parcalar) < 3:
        return {}, icerik
    yaml_blogu = parcalar[1].strip()
    govde = parcalar[2].strip()
    meta = {}
    for satir in yaml_blogu.splitlines():
        satir = satir.strip()
        if ":" in satir:
            anahtar, deger = satir.split(":", 1)
            anahtar = anahtar.strip()
            deger = deger.strip().strip('"').strip("'")
            if deger.startswith("[") and deger.endswith("]"):
                deger = [x.strip().strip('"').strip("'") for x in deger[1:-1].split(",") if x.strip()]
            elif deger.lower() == "true":
                deger = True
            elif deger.lower() == "false":
                deger = False
            elif deger.isdigit():
                deger = int(deger)
            meta[anahtar] = deger
    return meta, govde

def klasor_tara(klasor_yolu, destekli_durumlar=["yayinda"]):
    dosyalar = []
    klasor = Path(klasor_yolu)
    if not klasor.exists():
        print(f"  Klasor bulunamadi: {klasor_yolu}")
        return dosyalar
    for md_dosya in klasor.rglob("*.md"):
        try:
            icerik = md_dosya.read_text(encoding="utf-8")
            meta, govde = frontmatter_oku(icerik)
            if meta.get("durum", "taslak") not in destekli_durumlar:
                continue
            slug = re.sub(r'[^\w-]', '-', md_dosya.stem.lower())
            if "kategori" not in meta:
                meta["kategori"] = md_dosya.parent.name.capitalize()
            dosyalar.append({"slug": slug, "dosya": md_dosya.name, "govde": govde, **meta})
        except Exception as e:
            print(f"  Hata ({md_dosya.name}): {e}")
    return dosyalar

def tarihe_gore_sirala(liste):
    def tarih_coz(item):
        t = item.get("tarih", "1970-01-01")
        try: return datetime.strptime(str(t), "%Y-%m-%d")
        except: return datetime.min
    return sorted(liste, key=tarih_coz, reverse=True)

def json_yaz(veri, dosya_adi):
    os.makedirs(CIKTI_KLASORU, exist_ok=True)
    yol = os.path.join(CIKTI_KLASORU, dosya_adi)
    with open(yol, "w", encoding="utf-8") as f:
        json.dump(veri, f, ensure_ascii=False, indent=2)
    sayi = len(veri) if isinstance(veri, list) else "-"
    print(f"  OK {yol} ({sayi} oge)")

def build():
    print("\nAci Netlik Build Basliyor...")
    vault = Path(VAULT_YOLU)
    yazilar = tarihe_gore_sirala(klasor_tara(vault / "yazilar"))
    json_yaz(yazilar, "yazilar.json")
    kitaplar = tarihe_gore_sirala(klasor_tara(vault / "kitaplar"))
    json_yaz(kitaplar, "kitaplar.json")
    yazarlar = sorted(klasor_tara(vault / "yazarlar", ["yayinda","taslak"]), key=lambda x: x.get("ad",""))
    json_yaz(yazarlar, "yazarlar.json")
    alıntilar = klasor_tara(vault / "aliintilar")
    json_yaz(alıntilar, "alıntilar.json")
    analizler = tarihe_gore_sirala(klasor_tara(vault / "analizler"))
    json_yaz(analizler, "analizler.json")
    one_cikan_aliinti = next((a for a in alıntilar if a.get("one_cikan")), alıntilar[0] if alıntilar else None)
    anasayfa = {
        "one_cikanlar": [y for y in yazilar if y.get("one_cikan")][:6] or yazilar[:6],
        "son_yazilar_strip": [{"baslik": y.get("baslik",""), "kategori": y.get("kategori","")} for y in yazilar[:10]],
        "one_cikan_aliinti": one_cikan_aliinti,
        "istatistikler": {"toplam_yazi": len(yazilar), "kitap_incelemesi": len(kitaplar), "analiz": len(analizler)}
    }
    json_yaz(anasayfa, "anasayfa.json")
    print(f"\nBuild tamamlandi! Yazilar:{len(yazilar)} Kitaplar:{len(kitaplar)}\n")

if __name__ == "__main__":
    build()
