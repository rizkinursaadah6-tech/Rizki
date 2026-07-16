// ==========================================
// APLIKASI ASESMEN DIAGNOSTIK NON-KOGNITIF
// ==========================================

class AssessmentApp {
    constructor() {
        this.steps = document.querySelectorAll('.step');
        this.nextBtn = document.getElementById('nextBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.submitBtn = document.getElementById('submitBtn');
        this.progressBar = document.getElementById('progress');
        this.form = document.getElementById('assessmentForm');
        this.finishMessage = document.getElementById('finishMessage');
        this.errorMessage = document.getElementById('errorMessage');
        this.loadingIndicator = document.getElementById('loadingIndicator');
        this.errorText = document.getElementById('errorText');
        
        this.currentStep = 0;
        this.init();
    }

    init() {
        // Cek konfigurasi
        if (!isConfigComplete()) {
            this.showError('Aplikasi belum dikonfigurasi. Hubungi administrator untuk setup Google Sheets.');
            return;
        }

        // Event listeners
        this.nextBtn.addEventListener('click', () => this.nextStep());
        this.prevBtn.addEventListener('click', () => this.prevStep());
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        this.updateStep();
    }

    /**
     * Update tampilan step saat ini
     */
    updateStep() {
        // Show/hide steps
        this.steps.forEach((s, i) => {
            s.classList.toggle('active', i === this.currentStep);
        });

        // Update buttons
        this.prevBtn.classList.toggle('hidden', this.currentStep === 0);
        
        if (this.currentStep === this.steps.length - 1) {
            this.nextBtn.classList.add('hidden');
            this.submitBtn.classList.remove('hidden');
        } else {
            this.nextBtn.classList.remove('hidden');
            this.submitBtn.classList.add('hidden');
        }

        // Update progress bar
        const percent = ((this.currentStep + 1) / this.steps.length) * 100;
        this.progressBar.style.width = percent + '%';

        // Scroll to top
        window.scrollTo(0, 0);
    }

    /**
     * Validasi field di step saat ini
     */
    validateCurrentStep() {
        const currentStepEl = this.steps[this.currentStep];
        const inputs = currentStepEl.querySelectorAll('input[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            let hasValue = false;

            if (input.type === 'radio') {
                // Untuk radio, cek apakah ada yang terpilih dalam group
                hasValue = currentStepEl.querySelector(`input[name="${input.name}"]:checked`) !== null;
            } else if (input.type === 'checkbox') {
                hasValue = true; // Checkbox optional, skip validation
            } else {
                hasValue = input.value.trim() !== '';
            }

            if (!hasValue) {
                isValid = false;
                input.classList.add('border-red-500');
            } else {
                input.classList.remove('border-red-500');
            }
        });

        return isValid;
    }

    /**
     * Pindah ke step berikutnya
     */
    nextStep() {
        if (this.validateCurrentStep()) {
            this.currentStep++;
            this.updateStep();
        } else {
            alert('Mohon isi bagian yang penting terlebih dahulu ya. 📝');
        }
    }

    /**
     * Kembali ke step sebelumnya
     */
    prevStep() {
        this.currentStep--;
        this.updateStep();
    }

    /**
     * Collect form data
     */
    collectFormData() {
        const formData = new FormData(this.form);
        const data = {
            timestamp: getCurrentTimestamp(),
            nama: formData.get('nama'),
            kelas: formData.get('kelas'),
            perasaan_berangkat: formData.get('perasaan_berangkat'),
            perasaan_belajar: formData.get('perasaan_belajar'),
            q_se_1: formData.get('q_se_1'),
            q_se_2: formData.get('q_se_2'),
            q_se_3: formData.get('q_se_3'),
            q_se_4: formData.get('q_se_4'),
            q_se_5: formData.get('q_se_5'),
            tinggal_bersama: formData.get('tinggal_bersama'),
            habits: formData.getAll('habits').join(', '),
            facility: formData.getAll('facility').join(', '),
            hobi: formData.getAll('hobi').join(', '),
            harapan_guru: formData.get('harapan_guru'),
            goals: formData.get('goals'),
        };
        return data;
    }

    /**
     * Validasi data sebelum submit
     */
    validateFormData(data) {
        const errors = [];

        // Validasi nama
        if (!data.nama || data.nama.trim().length < CONFIG.MIN_NAMA_LENGTH) {
            errors.push('Nama harus minimal 3 karakter.');
        }

        if (data.nama.length > CONFIG.MAX_NAMA_LENGTH) {
            errors.push('Nama terlalu panjang.');
        }

        // Validasi kelas
        if (!data.kelas || data.kelas.trim() === '') {
            errors.push('Kelas harus diisi.');
        }

        return errors;
    }

    /**
     * Submit form
     */
    async handleSubmit(e) {
        e.preventDefault();

        const data = this.collectFormData();
        const errors = this.validateFormData(data);

        if (errors.length > 0) {
            this.showError(errors.join('\n'));
            return;
        }

        // Show loading indicator
        this.form.classList.add('hidden');
        this.progressBar.parentElement.classList.add('hidden');
        this.finishMessage.classList.remove('hidden');
        this.loadingIndicator.classList.remove('hidden');

        try {
            // Send data to Google Apps Script
            const response = await fetch(APPS_SCRIPT_URL, {
                method: 'POST',
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            if (result.success) {
                console.log('Data berhasil tersimpan:', result);
                this.loadingIndicator.classList.add('hidden');
                // Show success message (already visible in finishMessage)
            } else {
                throw new Error(result.message || 'Gagal menyimpan data');
            }
        } catch (error) {
            console.error('Error:', error);
            this.finishMessage.classList.add('hidden');
            this.form.classList.remove('hidden');
            this.progressBar.parentElement.classList.remove('hidden');
            this.showError('Gagal menyimpan data. Pastikan koneksi internet Anda stabil. Error: ' + error.message);
        }
    }

    /**
     * Show error message
     */
    showError(message) {
        this.errorMessage.classList.remove('hidden');
        this.errorText.textContent = message;
        this.form.classList.add('hidden');
        this.progressBar.parentElement.classList.add('hidden');
        window.scrollTo(0, 0);
    }
}

// ==========================================
// Initialize App
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    new AssessmentApp();
});