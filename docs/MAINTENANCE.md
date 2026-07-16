# 🔧 Panduan Maintenance & Troubleshooting

Panduan ini berisi tips untuk maintenance dan troubleshooting aplikasi Asesmen Diagnostik.

## 📊 Mengelola Data Responses

### Viewing Results di Google Sheets
1. Buka Google Sheets yang sudah Anda buat
2. Semua respons akan otomatis terisi di kolom masing-masing
3. Anda bisa:
   - **Filter** berdasarkan kelas
   - **Sort** berdasarkan timestamp
   - **Create pivot table** untuk analisis

### Export Data ke Excel
1. Di Google Sheets, klik **File → Download → Microsoft Excel (.xlsx)**
2. File akan terunduh dalam format Excel
3. Gunakan untuk analisis lebih lanjut di Excel

### Backup Data
1. Secara berkala (misal setiap minggu) download data:
   - **File → Download → CSV**
   - Simpan dengan nama: `asesmen_backup_[tanggal].csv`
2. Simpan file backup di folder aman atau cloud storage

---

## 🐛 Troubleshooting Umum

### Problem: Form tidak submit/error saat kirim
**Solusi:**
1. Cek browser console (F12 → Console tab)
2. Lihat error message yang muncul
3. Verifikasi:
   - Internet connection stabil
   - Semua field terisi
   - Google Apps Script deployment URL valid

### Problem: Data masuk Google Sheets tapi field kosong
**Solusi:**
1. Periksa struktur data di Google Apps Script
2. Pastikan kolom di Google Sheets sesuai urutan di `doPost()` function
3. Test dengan `testDoPost()` function

### Problem: "Cannot read property 'getSheetByName'"
**Solusi:**
1. Verifikasi SHEET_ID benar di Google Apps Script
2. Pastikan tab "Responses" ada di spreadsheet
3. Jika nama tab berbeda, update di Google Apps Script:
   ```javascript
   const SHEET_NAME = 'Nama_Tab_Anda'; // ubah sesuai nama tab
   ```

### Problem: "CORS Error" atau "Failed to fetch"
**Solusi:**
1. Pastikan Google Apps Script di-deploy dengan akses "Anyone"
2. URL deployment di `config.js` harus benar
3. Deploy ulang jika perlu dengan langkah yang benar

### Problem: Duplicate data dari siswa yang sama
**Solusi:**
1. Tambahkan validasi di Google Apps Script:
   ```javascript
   function doPost(e) {
     const data = JSON.parse(e.postData.contents);
     const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
     const allData = sheet.getDataRange().getValues();
     
     // Cek apakah nama sudah ada
     for (let i = 1; i < allData.length; i++) {
       if (allData[i][1] === data.nama && allData[i][2] === data.kelas) {
         return ContentService
           .createTextOutput(JSON.stringify({
             success: false, 
             message: 'Anda sudah pernah mengisi asesmen ini'
           }))
           .setMimeType(ContentService.MimeType.JSON);
       }
     }
     // Continue with saving...
   }
   ```

2. Atau gunakan form validation dengan token/kode unik per siswa

---

## 📈 Advanced Features

### Add Automatic Timestamp
Data sudah punya timestamp otomatis dari aplikasi. Jika ingin timestamp dari server:

```javascript
// Di Google Apps Script
const row = [
  new Date().toLocaleString('id-ID'), // Timestamp server
  data.nama,
  // ... fields lainnya
];
```

### Add Data Validation
Tambahkan di Google Apps Script untuk validasi kelas:

```javascript
const allowedKelas = ['7A', '7B', '7C', '8A', '8B', '8C', '9A', '9B', '9C'];

if (!allowedKelas.includes(data.kelas)) {
  return ContentService
    .createTextOutput(JSON.stringify({
      success: false, 
      message: 'Kelas tidak valid'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

### Add Email Notification
Kirim email notifikasi setiap ada respons baru:

```javascript
// Di Google Apps Script, tambahkan di doPost()
function sendNotification(data) {
  MailApp.sendEmail(
    'guru@sekolah.com',
    'Asesmen Baru dari ' + data.nama,
    'Siswa ' + data.nama + ' (' + data.kelas + ') baru saja mengisi asesmen.\n' +
    'Waktu: ' + data.timestamp
  );
}
```

---

## 🔐 Security Tips

### Protect Google Sheets
1. Di Google Sheets, klik **Share**
2. Ubah ke **"Restricted"** (hanya Anda dan tim tertentu bisa akses)
3. Google Apps Script akan tetap bisa akses via automation

### Hide Configuration
1. Jangan expose API Key di public repository
2. Gunakan environment variables jika deploy ke server
3. Jangan share `config.js` dengan orang yang tidak perlu

### Monitor Submissions
1. Aktifkan notification di Google Sheets untuk setiap submission
2. Review data secara berkala
3. Report jika ada anomali (spam, data tidak valid, dll)

---

## 🔄 Update & Maintenance

### Update Aplikasi
1. Clone latest version dari repository
2. Update `index.html`, `app.js` jika ada perubahan
3. Test di local terlebih dahulu
4. Deploy ke server

### Check for Updates
Monitor repository untuk updates:
- Fitur baru
- Bug fixes
- Improvement

---

## 📊 Data Analytics

### Basic Analysis dengan Google Sheets Functions

**Count respons per kelas:**
```
=COUNTIF(C:C, "7A")
```

**Count jawaban "Ya" untuk pertanyaan tertentu:**
```
=COUNTIF(F:F, "Ya")
```

**Average atau trend analysis:**
```
=AVERAGEIF(C:C, "7A", E:E)
```

### Create Pivot Table
1. Pilih semua data (including headers)
2. **Data → Pivot Table**
3. Pilih rows, columns, values sesuai kebutuhan
4. Visualisasi data dalam berbagai format

---

## 📝 Logging & Debug

### Check Google Apps Script Logs
1. Buka Google Apps Script editor
2. Klik **"Executions"** tab
3. Lihat status setiap execution
4. Klik untuk detail error

### Enable Debug Mode di Aplikasi
Tambahkan di `app.js`:
```javascript
const DEBUG = true; // Set ke false di production

if (DEBUG) {
  console.log('Data yang dikirim:', data);
  console.log('Response:', result);
}
```

---

## 🆘 Rollback

Jika ada issue serius:

1. **Buat versi backup:**
   ```bash
   git tag v1.0.1-backup
   git push origin v1.0.1-backup
   ```

2. **Revert ke versi sebelumnya:**
   ```bash
   git checkout v1.0.0
   ```

3. **Deploy versi stable**

---

## 📞 Support Checklist

Sebelum hubungi support, cek:
- [ ] Koneksi internet stabil
- [ ] Browser sudah di-update
- [ ] Cache browser sudah di-clear
- [ ] Semua konfigurasi di `config.js` sudah benar
- [ ] Google Apps Script logs sudah di-check
- [ ] Test data sudah di-coba

---

**Maintenance guide selesai. Semoga bermanfaat! 🎉**