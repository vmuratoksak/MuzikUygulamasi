# Müzik Uygulaması (Vanilla JS Web Müzik Çalar)

Basit, hızlı ve tamamen **HTML/CSS/JavaScript (vanilla)** ile yazılmış bir web tabanlı müzik çalar. Çalma listesi, oynat/duraklat, ileri/geri, süre çubuğu (seek), **tekrar** ve **karışık (shuffle)** modları, ses kontrolleri ve **karanlık/aydınlık tema** desteği içerir.

> Bu README, klasörünüzdeki dosya yapısı ve kodlara göre hazırlanmıştır: `index.html`, `style.css`, `app.js`, `img/`, `media/` (3 örnek MP3).

---

## ✨ Özellikler

- ▶️ **Oynat/Duraklat**
- ⏮️⏭️ **Önceki/Sonraki parça**
- ⏱️ **Zaman çubuğu (seek)** ve **geçen/toplam süre** gösterimi
- 🔁 **Tekrar modu**
- 🔀 **Karışık (Shuffle) modu**
- 📜 **Çalma listesi**: aktif parçayı vurgular, tıklayınca çalar
- 🔊 **Ses kontrolleri**: artır/azalt, ses kaydırıcısı, **sessize al (mute)**
- 🌓 **Tema anahtarı**: Karanlık / Aydınlık
- 📱 **Mobil dostu** arayüz (esnek kutu yerleşimi)

---

## 📁 Proje Yapısı

```
Muzik Uygulamasi/
├── index.html
├── style.css
├── app.js
├── img/
│   └── apple-music-note.jpg
└── media/
    ├── music1.mp3
    ├── music2.mp3
    └── music3.mp3
```

---

## 🚀 Çalıştırma

Yerel dosyadan çift tıklayıp **`index.html`** ile de açabilirsiniz; ancak path ve tarayıcı politikaları nedeniyle **basit bir statik sunucu** ile çalıştırmanız önerilir.

### Seçenek A — Python (yerleşik)
```bash
cd "Muzik Uygulamasi"
python -m http.server 5500
```
Tarayıcıdan: <http://localhost:5500>

### Seçenek B — Node (serve)
```bash
npm i -g serve
cd "Muzik Uygulamasi"
serve -l 5500
```
Tarayıcıdan: <http://localhost:5500>

> **Not (Önemli – dosya yolları):** `app.js` içindeki çalma listesi şu an **kök dizine göre** tanımlı:  
> ```js
> const playlist = [
>   { name: "Bekleyenim (Akustik)", file: "/media/music1.mp3" },
>   { name: "Ayri Gitme",           file: "/media/music2.mp3" },
>   { name: "Sana Guvenmiyorum",     file: "/media/music3.mp3" }
> ];
> ```
> Projeyi bir **alt klasörden** servis ediyorsanız bu yollar 404 verebilir. Böyle durumlarda baştaki `/` işaretini kaldırıp **göreli** yapın:
> ```js
> const playlist = [
>   { name: "Bekleyenim (Akustik)", file: "media/music1.mp3" },
>   { name: "Ayri Gitme",           file: "media/music2.mp3" },
>   { name: "Sana Guvenmiyorum",    file: "media/music3.mp3" }
> ];
> ```

---

## 🛠️ Özelleştirme

### 1) Parça ekleme/silme
- `media/` klasörüne MP3 dosyanızı kopyalayın.
- `app.js` içindeki **`playlist`** dizisine yeni öğe ekleyin:
  ```js
  { name: "Parça Adı", file: "media/yeni-parca.mp3" }
  ```

### 2) Kapak/görsel
- `img/apple-music-note.jpg` görselini dilediğiniz görselle değiştirin.
- Gerekirse `index.html` ve/veya `style.css` içindeki ilgili `<img>` ve stil kurallarını güncelleyin.

### 3) Tema (Karanlık/Aydınlık)
- Sağ üstteki **ay/ güneş** ikonuyla tema değişir.
- `body.dark` sınıfına bağlı stilleri `style.css` içinde genişletebilirsiniz.

### 4) Ses başlatma politikaları
- Modern tarayıcılar **kullanıcı etkileşimi** olmadan otomatik oynatmayı kısıtlar. Bu yüzden ilk çalma **buton tıklaması** ile başlatılır.

---

## 🔍 Teknik Notlar

- **Bağımlılıklar:** Font Awesome (ikonlar) — CDN ile `index.html` içinde yükleniyor.
- **Framework yoktur:** Tamamen Vanilla JS ile yazılmıştır.
- **Tarayıcılar:** Chrome/Edge/Firefox’un güncel sürümleriyle test etmeniz önerilir.
- **Kod giriş noktası:** `app.js` içinde `DOMContentLoaded` ile başlatılır.

---

## 🧪 Yol Haritası / İyileştirme Fikirleri (Opsiyonel)

- ⏭️ Kuyruk sistemi (Queue) ve “sonraki olarak ekle”
- 🎚️ Kaydırıcıda klavye kısayolları (←/→), boşluk ile oynat/duraklat
- 💾 Tema & ses seviyesini **LocalStorage**’a kaydetme
- 🔁 Tekrar modunu **Tek Parça / Tüm Liste** olarak zenginleştirme
- 🎨 Albüm kapak desteğini her parça için ayrılaştırma
- 📱 Daha kapsamlı responsive iyileştirmeler

---

## 🤝 Katkı

İyileştirme önerileri veya hata bildirimleri için issue açabilir ya da doğrudan PR gönderebilirsiniz.

---

## 📄 Lisans



