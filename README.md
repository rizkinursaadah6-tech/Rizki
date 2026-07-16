# Asesmen Diagnostik Non-Kognitif 2026/2027

Aplikasi web interaktif untuk mengumpulkan data diagnostik non-kognitif siswa dengan integrasi Google Sheets.

## 🎯 Fitur Utama

- ✅ **Form Multi-Step** dengan 5 tahap pengisian
- ✅ **Mobile-Friendly** responsif di semua perangkat
- ✅ **Emoji-Based Questions** untuk engagement siswa
- ✅ **Progress Bar** menunjukkan kemajuan pengisian
- ✅ **Data Validation** memastikan semua field terisi
- ✅ **Google Sheets Integration** simpan hasil langsung ke spreadsheet
- ✅ **Cegah Duplikasi** siswa tidak bisa isi 2x dengan nama sama
- ✅ **Real-time Sync** lihat hasil pengisian langsung di spreadsheet

## 📋 Aspek yang Diukur

1. **Identitas Siswa** - Nama dan Kelas
2. **Aspek Sosial Emosional** - Perasaan dan persepsi
3. **Pernyataan Diri** - Kenyamanan, keberani bertanya, persahabatan
4. **Dukungan Belajar** - Kebiasaan sehat dan fasilitas rumah
5. **Minat & Harapan** - Bakat, hobi, dan target pembelajaran

## 🚀 Setup Awal

### Persyaratan
- Browser modern (Chrome, Firefox, Safari, Edge)
- Koneksi internet
- Google Account

### Langkah Setup
1. Clone repository ini
2. Buka `index.html` di browser
3. Konfigurasi Google Sheets API (lihat `docs/SETUP.md`)
4. Mulai gunakan!

## 📁 Struktur File

```
Rizki/
├── index.html              # File utama aplikasi
├── config.js               # Konfigurasi Google Sheets
├── app.js                  # Logic aplikasi
├── styles.css              # Custom styling
├── docs/
│   ├── SETUP.md           # Panduan setup lengkap
│   └── MAINTENANCE.md     # Panduan maintenance
└── README.md              # File ini
```

## 🔧 Konfigurasi

Lihat `config.js` untuk mengatur:
- Google Sheets ID
- Range data
- Validation rules

## 📊 Hasil Data

Semua respons siswa otomatis tersimpan di Google Sheets dengan kolom:
- Timestamp
- Nama
- Kelas
- Perasaan (Berangkat Sekolah)
- Perasaan (Belajar)
- Pernyataan Diri (5 pertanyaan)
- Dukungan Belajar
- Minat & Harapan

## 📞 Support

Untuk bantuan atau pertanyaan, hubungi admin sekolah.

---

**Dibuat dengan ❤️ untuk pendidikan yang lebih baik**