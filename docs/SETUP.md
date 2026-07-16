# 📋 Panduan Setup Lengkap

Panduan ini akan membantu Anda mengatur aplikasi Asesmen Diagnostik Non-Kognitif dengan integrasi Google Sheets.

## 📋 Daftar Isi
1. [Persiapan Google Sheets](#persiapan-google-sheets)
2. [Membuat Google Apps Script](#membuat-google-apps-script)
3. [Konfigurasi Aplikasi](#konfigurasi-aplikasi)
4. [Testing](#testing)
5. [Deployment](#deployment)

---

## 🔧 Persiapan Google Sheets

### Langkah 1: Buat Google Sheets Baru
1. Buka [Google Sheets](https://sheets.google.com)
2. Klik **"+ Blank"** untuk membuat spreadsheet baru
3. Beri nama: **"Asesmen Diagnostik 2026-2027"
4. Simpan

### Langkah 2: Buat Header Kolom
Pada baris pertama, masukkan kolom-kolom berikut:

| A | B | C | D | E | F | G | H | I | J | K | L | M | N | O | P |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Timestamp | Nama | Kelas | Perasaan Berangkat | Perasaan Belajar | Nyaman Sekolah | Berani Bertanya | Punya Teman | Pernah Bertengkar | Bangga Diri | Tinggal Bersama | Kebiasaan Sehat | Fasilitas | Hobi | Harapan Guru | Goals Tahun Ini |

### Langkah 3: Dapatkan Google Sheets ID
1. Buka spreadsheet Anda
2. URL akan terlihat seperti: `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit`
3. Salin bagian `YOUR_SHEET_ID` (string panjang di antara `/d/` dan `/edit`)
4. Catat ID ini, akan digunakan nanti

### Langkah 4: Rename Sheet Tab (Opsional)
1. Di bawah spreadsheet, klik kanan tab **"Sheet1"**
2. Pilih **"Rename"**
3. Ubah nama menjadi **"Responses"**

---

## 🔐 Membuat Google Apps Script

Google Apps Script akan menangani penerimaan data dari aplikasi dan menyimpannya ke Google Sheets.

### Langkah 1: Buka Google Apps Script
1. Buka [Google Apps Script](https://script.google.com)
2. Klik **"New Project"**
3. Beri nama: **"Asesmen Handler"**

### Langkah 2: Salin Kode Script
Hapus semua kode default dan paste kode berikut:

```javascript
// Sheet Configuration
const SHEET_ID = 'YOUR_SHEET_ID_HERE'; // Ganti dengan Sheet ID Anda
const SHEET_NAME = 'Responses';

/**
 * Receive POST request from form dan simpan ke Google Sheets
 */
function doPost(e) {
  try {
    // Parse data dari request
    const data = JSON.parse(e.postData.contents);
    
    // Buka spreadsheet dan sheet
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    
    // Siapkan row data
    const row = [
      data.timestamp,
      data.nama,
      data.kelas,
      data.perasaan_berangkat,
      data.perasaan_belajar,
      data.q_se_1,
      data.q_se_2,
      data.q_se_3,
      data.q_se_4,
      data.q_se_5,
      data.tinggal_bersama,
      data.habits,
      data.facility,
      data.hobi,
      data.harapan_guru,
      data.goals
    ];
    
    // Append row ke sheet
    sheet.appendRow(row);
    
    // Log untuk debugging
    Logger.log('Data saved: ' + JSON.stringify(data));
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({success: true, message: 'Data berhasil disimpan'}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('Error: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({success: false, message: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Test function untuk debugging
 */
function testDoPost() {
  const testData = {
    timestamp: new Date().toISOString(),
    nama: 'Test Student',
    kelas: '7A',
    perasaan_berangkat: 'Senang',
    perasaan_belajar: 'Penasaran',
    q_se_1: 'Ya',
    q_se_2: 'Ya',
    q_se_3: 'Ya',
    q_se_4: 'Tidak',
    q_se_5: 'Ya',
    tinggal_bersama: 'Ayah, Ibu, Kakak',
    habits: 'Makan Teratur, Beribadah',
    facility: 'Tempat Nyaman, Alat Lengkap',
    hobi: 'Olahraga, Menggambar',
    harapan_guru: 'Jadi siswa yang rajin',
    goals: 'Nilai 90, Masuk olimpiade'
  };
  
  const e = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  const result = doPost(e);
  Logger.log(result.getContent());
}
```

### Langkah 3: Replace Sheet ID
1. Ganti `YOUR_SHEET_ID_HERE` dengan Sheet ID yang sudah Anda catat
2. Contoh: 
   ```javascript
   const SHEET_ID = '1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t';
   ```

### Langkah 4: Deploy sebagai Web App
1. Klik tombol **"Deploy"** (atas kanan)
2. Pilih **"New Deployment"**
3. Pilih type: **"Web app"**
4. Isi detail:
   - **Execute as:** Pilih account Google Anda
   - **Who has access:** Pilih **"Anyone"**
5. Klik **"Deploy"**
6. Izinkan akses jika diminta
7. Copy URL deployment yang muncul (akan terlihat seperti: `https://script.google.com/macros/d/.../usercache`)

---

## ⚙️ Konfigurasi Aplikasi

### Langkah 1: Update `config.js`
Buka file `config.js` dan update:

```javascript
const CONFIG = {
    SHEET_ID: 'YOUR_GOOGLE_SHEET_ID_HERE',  // ← Ganti dengan Sheet ID Anda
    API_KEY: 'YOUR_API_KEY_HERE',            // ← Ganti dengan API Key Anda (jika perlu)
    // ...
};

const APPS_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'; // ← Ganti dengan URL deployment
```

### Langkah 2: Isi Konfigurasi
1. **SHEET_ID**: Gunakan ID yang sudah Anda catat di langkah sebelumnya
2. **APPS_SCRIPT_URL**: Gunakan URL deployment dari Google Apps Script

Contoh lengkap:
```javascript
const CONFIG = {
    SHEET_ID: '1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t',
    API_KEY: 'AIzaSyDummyKey123456789',
    SHEET_NAME: 'Responses',
    // ...
};

const APPS_SCRIPT_URL = 'https://script.google.com/macros/d/1a2b3c4d5e/usercache';
```

---

## ✅ Testing

### Test Local
1. Buka file `index.html` di browser
2. Isi form dengan data test:
   - Nama: "Budi Santoso"
   - Kelas: "7A"
   - Pilih opsi-opsi
   - Klik "Kirim Jawaban"
3. Cek Google Sheets apakah data masuk

### Debugging di Google Apps Script
1. Buka Google Apps Script editor
2. Klik **"Executions"** untuk lihat log
3. Cari entry terakhir dan lihat error (jika ada)

---

## 🚀 Deployment

### Opsi 1: GitHub Pages (Gratis & Recommended)
1. Push aplikasi ke GitHub repository
2. Buka **Settings → Pages**
3. Pilih branch sebagai source
4. Aplikasi akan accessible di: `https://username.github.io/Rizki`

### Opsi 2: Hosting sendiri
1. Upload semua file ke server Anda
2. Pastikan HTTPS enabled (Google Sheet API memerlukan HTTPS)

### Opsi 3: Share Link Sederhana
Karena ini HTML statis, Anda bisa:
1. Zip semua file
2. Extract dan buka `index.html` di local
3. Share link ke siswa via Google Classroom, WhatsApp, dll

---

## 🔍 Troubleshooting

### "Configuration incomplete" Error
- Pastikan `config.js` sudah benar diisi
- Reload halaman di browser
- Clear browser cache

### Data tidak masuk ke Google Sheets
- Cek Google Apps Script logs (Executions)
- Verifikasi SHEET_ID dan APPS_SCRIPT_URL
- Pastikan URL deployment benar
- Coba function `testDoPost()` di Google Apps Script

### CORS Error
- Google Apps Script harus di-deploy dengan "Anyone" access
- Pastikan URL di `config.js` benar

### Duplicate Data
- Tambahkan validasi di Google Apps Script untuk cek nama duplikat
- Lihat `docs/MAINTENANCE.md`

---

## 📞 Bantuan Lebih Lanjut

- **Google Sheets API**: https://developers.google.com/sheets/api
- **Google Apps Script**: https://developers.google.com/apps-script
- **Forum**: Hubungi IT Support sekolah

---

**Setup selesai! Sekarang aplikasi siap digunakan. 🎉**