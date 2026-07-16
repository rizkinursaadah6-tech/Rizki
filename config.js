// ==========================================
// KONFIGURASI GOOGLE SHEETS INTEGRATION
// ==========================================

const CONFIG = {
    // Google Sheets API Configuration
    SHEET_ID: 'YOUR_GOOGLE_SHEET_ID_HERE', // Ganti dengan ID Google Sheets Anda
    API_KEY: 'YOUR_API_KEY_HERE', // Ganti dengan API Key Anda
    
    // Sheet Name (nama tab di Google Sheets)
    SHEET_NAME: 'Responses',
    
    // Header columns di Google Sheets (sesuaikan dengan struktur Anda)
    HEADERS: [
        'Timestamp',
        'Nama',
        'Kelas',
        'Perasaan Berangkat',
        'Perasaan Belajar',
        'Nyaman Sekolah',
        'Berani Bertanya',
        'Punya Teman',
        'Pernah Bertengkar',
        'Bangga Diri',
        'Tinggal Bersama',
        'Kebiasaan Sehat',
        'Fasilitas',
        'Hobi',
        'Harapan Guru',
        'Goals Tahun Ini'
    ],
    
    // Validation Rules
    MIN_NAMA_LENGTH: 3,
    MAX_NAMA_LENGTH: 100,
    ALLOWED_KELAS: ['7A', '7B', '7C', '8A', '8B', '8C', '9A', '9B', '9C'], // Sesuaikan dengan kelas yang ada
};

// ==========================================
// GOOGLE APPS SCRIPT DEPLOYMENT URL
// ==========================================
// Anda perlu membuat Google Apps Script dan deploy sebagai Web App
// Lihat docs/SETUP.md untuk panduan lengkap

const APPS_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';

// ==========================================
// HELPER FUNCTIONS
// ==========================================

/**
 * Validasi apakah konfigurasi sudah lengkap
 */
function isConfigComplete() {
    return CONFIG.SHEET_ID !== 'YOUR_GOOGLE_SHEET_ID_HERE' &&
           APPS_SCRIPT_URL !== 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
}

/**
 * Get current timestamp dalam format ISO
 */
function getCurrentTimestamp() {
    return new Date().toISOString();
}