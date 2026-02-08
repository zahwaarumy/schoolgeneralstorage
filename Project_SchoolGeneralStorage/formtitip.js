// Fungsi untuk placeholder behavior
document.querySelectorAll('.placeholder-text').forEach(input => {
    input.addEventListener('focus', function() {
        if (this.value === this.getAttribute('data-placeholder') || 
            this.value === 'Masukkan Nama' || 
            this.value === 'Masukkan Nama Barang' || 
            this.value === 'DD' || 
            this.value === 'MM' || 
            this.value === 'YYYY' || 
            this.value === 'Masukkan Jumlah Barang') {
            this.value = '';
            this.classList.remove('placeholder-text');
        }
    });
    
    input.addEventListener('blur', function() {
        if (this.value === '') {
            if (this.id === 'namaPenitip') {
                this.value = 'Masukkan Nama';
            } else if (this.id === 'namaBarang') {
                this.value = 'Masukkan Nama Barang';
            } else if (this.id === 'tanggal') {
                this.value = 'DD';
            } else if (this.id === 'bulan') {
                this.value = 'MM';
            } else if (this.id === 'tahun') {
                this.value = 'YYYY';
            } else if (this.id === 'jumlah') {
                this.value = 'Masukkan Jumlah Barang';
            }
            this.classList.add('placeholder-text');
        }
    });
    
    // Set data-placeholder untuk input
    if (input.id === 'namaPenitip') {
        input.setAttribute('data-placeholder', 'Masukkan Nama');
    } else if (input.id === 'namaBarang') {
        input.setAttribute('data-placeholder', 'Masukkan Nama Barang');
    } else if (input.id === 'tanggal' || input.id === 'bulan') {
        input.setAttribute('data-placeholder', input.value);
    } else if (input.id === 'tahun') {
        input.setAttribute('data-placeholder', 'YYYY');
    } else if (input.id === 'jumlah') {
        input.setAttribute('data-placeholder', 'Masukkan Jumlah Barang');
    }
});

// Validasi input tanggal
document.getElementById('tanggal').addEventListener('input', function() {
    if (this.value > 31) this.value = 31;
    if (this.value < 1 && this.value !== '') this.value = 1;
});

document.getElementById('bulan').addEventListener('input', function() {
    if (this.value > 12) this.value = 12;
    if (this.value < 1 && this.value !== '') this.value = 1;
});

// Upload area functionality
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');

uploadArea.addEventListener('click', () => {
    fileInput.click();
});

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '#4a90e2';
    uploadArea.style.backgroundColor = '#e8f4fc';
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.borderColor = '#bdc3c7';
    uploadArea.style.backgroundColor = '#f9fbfd';
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '#bdc3c7';
    uploadArea.style.backgroundColor = '#f9fbfd';
    
    if (e.dataTransfer.files.length) {
        fileInput.files = e.dataTransfer.files;
        showUploadSuccess();
    }
});

fileInput.addEventListener('change', () => {
    if (fileInput.files.length) {
        showUploadSuccess();
    }
});

function showUploadSuccess() {
    uploadArea.innerHTML = `
        <div class="upload-icon" style="color: #27ae60;">
            <i class="fas fa-check-circle"></i>
        </div>
        <div class="upload-text">Foto Berhasil Diunggah</div>
        <div class="upload-subtext">${fileInput.files[0].name}</div>
        <input type="file" id="fileInput" accept="image/*" style="display: none;">
    `;
    uploadArea.style.borderColor = '#27ae60';
    uploadArea.style.backgroundColor = '#f0f9f0';
}

// Form submission
document.getElementById('titipBarangForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validasi sederhana
    const namaPenitip = document.getElementById('namaPenitip');
    const namaBarang = document.getElementById('namaBarang');
    const jumlah = document.getElementById('jumlah');
    
    let isValid = true;
    
    if (namaPenitip.value === '' || namaPenitip.value === 'Masukkan Nama') {
        alert('Harap masukkan nama penitip');
        namaPenitip.focus();
        isValid = false;
    } else if (namaBarang.value === '' || namaBarang.value === 'Masukkan Nama Barang') {
        alert('Harap masukkan nama barang');
        namaBarang.focus();
        isValid = false;
    } else if (jumlah.value === '' || jumlah.value === 'Masukkan Jumlah Barang' || parseInt(jumlah.value) <= 0) {
        alert('Harap masukkan jumlah barang yang valid');
        jumlah.focus();
        isValid = false;
    }
    
    if (isValid) {
        // Tampilkan pesan sukses
        alert('Form penitipan barang berhasil diajukan!');
        
        // Reset form
        this.reset();
        document.querySelectorAll('.form-input').forEach(input => {
            input.classList.add('placeholder-text');
        });
        document.getElementById('namaPenitip').value = 'Masukkan Nama';
        document.getElementById('namaBarang').value = 'Masukkan Nama Barang';
        document.getElementById('tanggal').value = 'DD';
        document.getElementById('bulan').value = 'MM';
        document.getElementById('tahun').value = 'YYYY';
        document.getElementById('jumlah').value = 'Masukkan Jumlah Barang';
        document.getElementById('kategori').selectedIndex = 0;
        
        // Reset upload area
        uploadArea.innerHTML = `
            <div class="upload-icon">
                <i class="fas fa-cloud-upload-alt"></i>
            </div>
            <div class="upload-text">Upload Foto</div>
            <div class="upload-subtext">Klik atau seret file ke sini</div>
            <input type="file" id="fileInput" accept="image/*" style="display: none;">
        `;
        uploadArea.style.borderColor = '#bdc3c7';
        uploadArea.style.backgroundColor = '#f9fbfd';
    }
});

// Auto-focus pada input tanggal
document.getElementById('tanggal').addEventListener('input', function() {
    if (this.value.length === 2) {
        document.getElementById('bulan').focus();
    }
});

document.getElementById('bulan').addEventListener('input', function() {
    if (this.value.length === 2) {
        document.getElementById('tahun').focus();
    }
});

// Menu functionality
const menuBtn = document.getElementById('menuBtn');
const menuOverlay = document.getElementById('menuOverlay');
const closeMenu = document.getElementById('closeMenu');
const backBtn = document.getElementById('backBtn');

menuBtn.addEventListener('click', () => {
    menuOverlay.style.display = 'flex';
});

closeMenu.addEventListener('click', () => {
    menuOverlay.style.display = 'none';
});

backBtn.addEventListener('click', () => {
    if (confirm('Apakah Anda yakin ingin kembali? Perubahan yang belum disimpan akan hilang.')) {
        window.history.back();
    }
});

// Close menu when clicking outside
menuOverlay.addEventListener('click', (e) => {
    if (e.target === menuOverlay) {
        menuOverlay.style.display = 'none';
    }
});

// Menu item functionality
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', function() {
        const itemId = this.id;
        const itemText = this.querySelector('span').textContent;
        
        alert(`Anda memilih: ${itemText}`);
        menuOverlay.style.display = 'none';
    });
});