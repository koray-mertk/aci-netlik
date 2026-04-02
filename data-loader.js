/**
 * Acı Netlik — Dinamik Veri Yükleyici
 * Obsidian build.py tarafından üretilen JSON dosyalarını okur
 * ve siteyi günceller.
 */

const AciNetlik = {

  // Veri önbelleği
  veri: {
    anasayfa: null,
    yazilar: null,
    kitaplar: null,
    yazarlar: null,
    alıntilar: null,
    analizler: null,
  },

  // ─── JSON yükleyici ───────────────────────────────────────
  async yukle(dosya) {
    try {
      const yanit = await fetch(`data/${dosya}.json?v=${Date.now()}`);
      if (!yanit.ok) throw new Error(`${dosya}.json bulunamadı`);
      return await yanit.json();
    } catch (hata) {
      console.warn(`⚠️ ${dosya}.json yüklenemedi:`, hata.message);
      return null;
    }
  },

  // ─── Tarih formatla ───────────────────────────────────────
  tarihFormatla(tarihStr) {
    if (!tarihStr) return '';
    const aylar = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran',
                   'Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
    const d = new Date(tarihStr);
    return `${d.getDate()} ${aylar[d.getMonth()]} ${d.getFullYear()}`;
  },

  // ─── İstatistikleri güncelle ──────────────────────────────
  istatistikleriGuncelle(stats) {
    if (!stats) return;
    const elemanlar = {
      '[data-stat="yazi"]':   stats.toplam_yazi,
      '[data-stat="kitap"]':  stats.kitap_incelemesi,
      '[data-stat="analiz"]': stats.analiz,
    };
    Object.entries(elemanlar).forEach(([secici, deger]) => {
      const el = document.querySelector(secici);
      if (el && deger !== undefined) el.textContent = deger;
    });
  },

  // ─── Strip'i güncelle (kayan yazı bandı) ─────────────────
  stripGuncelle(yazilar) {
    if (!yazilar || !yazilar.length) return;
    const strip = document.querySelector('.featured-strip-inner');
    if (!strip) return;

    const icerik = yazilar.map(y =>
      `<span class="sep">·</span><span>${y.baslik || ''}</span>
       <span class="sep">/</span>
       <span class="accent">${y.kategori || ''}</span>`
    ).join('');

    strip.innerHTML = icerik + icerik; // Döngü için iki kez
  },

  // ─── Öne çıkan yazıyı hero'ya yaz ────────────────────────
  heroGuncelle(anasayfa) {
    if (!anasayfa) return;

    // İstatistikler
    this.istatistikleriGuncelle(anasayfa.istatistikler);

    // Öne çıkan yazı (sağ panel)
    const oneCikan = anasayfa.one_cikanlar?.[0];
    if (oneCikan) {
      const baslik = document.querySelector('.hero-feature-title');
      const excerpt = document.querySelector('.hero-feature-excerpt');
      const kategori = document.querySelector('.hero-feature-category');
      const meta = document.querySelector('.hero-feature-meta');

      if (baslik) baslik.textContent = oneCikan.baslik || '';
      if (excerpt) excerpt.textContent = oneCikan.ozet || '';
      if (kategori) kategori.innerHTML = `<span></span>${oneCikan.kategori || ''}`;
      if (meta) {
        meta.innerHTML = `
          <span>${this.tarihFormatla(oneCikan.tarih)}</span>
          <div class="hero-feature-dot"></div>
          <span>${oneCikan.okuma_suresi || '?'} dk okuma</span>
        `;
      }
    }

    // Manifesto alıntısı
    const aliinti = anasayfa.one_cikan_aliinti;
    if (aliinti) {
      const el = document.querySelector('.hero-manifesto-text');
      const attr = document.querySelector('.hero-manifesto-attr');
      if (el) el.textContent = aliinti.metin || '';
      if (attr) attr.textContent = `— ${aliinti.kaynak || 'Acı Netlik'}`;
    }
  },

  // ─── Makale kartı HTML'i üret ────────────────────────────
  kartHtmlUret(yazi, sinif = '') {
    return `
      <article class="article-card ${sinif} reveal">
        <div class="card-bg bg-pattern-1"></div>
        ${yazi.one_cikan ? '<div class="card-tag">Öne Çıkan</div>' : ''}
        <div class="card-inner">
          <div class="card-category">${yazi.kategori || ''}</div>
          <h3 class="card-title">${yazi.baslik || ''}</h3>
          <p class="card-excerpt">${yazi.ozet || ''}</p>
          <div class="card-meta">
            <span>${this.tarihFormatla(yazi.tarih)}</span>
            <div class="card-meta-dot"></div>
            <span>${yazi.okuma_suresi || '?'} dk okuma</span>
          </div>
        </div>
      </article>`;
  },

  // ─── Son Yazılar bölümünü doldur ─────────────────────────
  yazilariGuncelle(yazilar) {
    if (!yazilar || !yazilar.length) return;
    const grid = document.querySelector('.magazine-grid');
    if (!grid) return;

    const siniflar = [
      'card-featured', 'card-tall', 'card-wide',
      'card-bottom-1', 'card-bottom-2', 'card-bottom-3'
    ];

    grid.innerHTML = yazilar.slice(0, 6).map((yazi, i) =>
      this.kartHtmlUret(yazi, siniflar[i] || '')
    ).join('');

    // Reveal observer'ı yeni kartlara da uygula
    this.revealUygula(grid.querySelectorAll('.reveal'));
  },

  // ─── Kitapları güncelle ───────────────────────────────────
  kitaplariGuncelle(kitaplar) {
    if (!kitaplar || !kitaplar.length) return;
    const grid = document.querySelector('.book-grid');
    if (!grid) return;

    const kapakSiniflari = ['cover-1','cover-2','cover-3','cover-4','cover-5','cover-6'];

    grid.innerHTML = kitaplar.slice(0, 6).map((kitap, i) => {
      const yildizlar = Array.from({length: 5}, (_, j) =>
        `<span class="${j < (kitap.puan || 0) ? 'star' : 'star-empty'}">★</span>`
      ).join('');

      return `
        <div class="book-card reveal">
          <span class="book-number">0${i + 1}</span>
          <div class="book-cover-art">
            <div class="book-cover-art-inner ${kapakSiniflari[i % 6]}">
              <div class="cover-text">
                <span class="cover-title-mini">${kitap.baslik || ''}</span>
                <span class="cover-author-mini">${kitap.yazar || ''}</span>
              </div>
            </div>
          </div>
          <div class="book-meta">${kitap.kategori || 'Roman'}</div>
          <div class="book-title">${kitap.baslik || ''}</div>
          <div class="book-author">${kitap.yazar || ''}</div>
          <p class="book-excerpt">${kitap.ozet || ''}</p>
          <div class="book-rating">${yildizlar}</div>
        </div>`;
    }).join('');

    this.revealUygula(grid.querySelectorAll('.reveal'));
  },

  // ─── Alıntı bölümünü güncelle ────────────────────────────
  aliintiGuncelle(aliintilar) {
    if (!aliintilar || !aliintilar.length) return;
    const oneCikan = aliintilar.find(a => a.one_cikan) || aliintilar[0];
    if (!oneCikan) return;

    const metin = document.querySelector('.quote-text');
    const attr  = document.querySelector('.quote-attr');
    if (metin) metin.textContent = oneCikan.metin || '';
    if (attr)  attr.textContent  = `— ${oneCikan.kaynak || ''}`;
  },

  // ─── Scroll reveal observer ───────────────────────────────
  revealUygula(elemanlar) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    elemanlar.forEach(el => observer.observe(el));
  },

  // ─── ANA BAŞLAT ───────────────────────────────────────────
  async baslat() {
    console.log('🔄 Acı Netlik veri yükleniyor...');

    // Paralel yükle
    const [anasayfa, yazilar, kitaplar, aliintilar] = await Promise.all([
      this.yukle('anasayfa'),
      this.yukle('yazilar'),
      this.yukle('kitaplar'),
      this.yukle('alıntilar'),
    ]);

    // Güncelle
    this.heroGuncelle(anasayfa);
    this.stripGuncelle(anasayfa?.son_yazilar_strip || yazilar?.slice(0,10));
    this.yazilariGuncelle(anasayfa?.one_cikanlar || yazilar);
    this.kitaplariGuncelle(kitaplar);
    this.aliintiGuncelle(aliintilar);

    console.log('✅ Veri yüklendi.');
  }
};

// Sayfa yüklenince başlat
document.addEventListener('DOMContentLoaded', () => AciNetlik.baslat());
