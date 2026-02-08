// Fungsi untuk placeholder behavior
document.querySelectorAll('.placeholder-text').forEach(input => {
    input.addEventListener('focus', function() {
        if (this.value === this.getAttribute('data-placeholder') || 
            this.value === 'Masukkan Nama' || 
            this.value === 'Masukkan Nama Barang' || 
            this.value === 'DD' || 
            this.value === 'MM' || 
            this.value === 'YYYY' || 
            this.value === 'Masukkan Tujuan Peminjaman') {
            this.value = '';
            this.classList.remove('placeholder-text');
        }
    });
    
    input.addEventListener('blur', function() {
        if (this.value === '') {
            if (this.id === 'namaPeminjam') {
                this.value = 'Masukkan Nama';
            } else if (this.id === 'barangDipinjam') {
                this.value = 'Masukkan Nama Barang';
            } else if (this.id === 'pinjamHari' || this.id === 'kembaliHari') {
                this.value = 'DD';
            } else if (this.id === 'pinjamBulan' || this.id === 'kembaliBulan') {
                this.value = 'MM';
            } else if (this.id === 'pinjamTahun' || this.id === 'kembaliTahun') {
                this.value = 'YYYY';
            } else if (this.id === 'tujuan') {
                this.value = 'Masukkan Tujuan Peminjaman';
            }
            this.classList.add('placeholder-text');
        }
    });
    
    // Set data-placeholder untuk input
    if (input.id === 'namaPeminjam') {
        input.setAttribute('data-placeholder', 'Masukkan Nama');
    } else if (input.id === 'barangDipinjam') {
        input.setAttribute('data-placeholder', 'Masukkan Nama Barang');
    } else if (input.id.includes('Hari') || input.id.includes('Bulan')) {
        input.setAttribute('data-placeholder', input.value);
    } else if (input.id.includes('Tahun')) {
        input.setAttribute('data-placeholder', 'YYYY');
    } else if (input.id === 'tujuan') {
        input.setAttribute('data-placeholder', 'Masukkan Tujuan Peminjaman');
    }
});

// Validasi input tanggal
const dateInputs = ['pinjamHari', 'pinjamBulan', 'kembaliHari', 'kembaliBulan'];

dateInputs.forEach(inputId => {
    document.getElementById(inputId).addEventListener('input', function() {
        let maxValue = 31;
        if (inputId.includes('Bulan')) {
            maxValue = 12;
        }
        
        if (this.value > maxValue) this.value = maxValue;
        if (this.value < 1 && this.value !== '') this.value = 1;
    });
});

// Auto-focus pada input tanggal
document.getElementById('pinjamHari').addEventListener('input', function() {
    if (this.value.length === 2) {
        document.getElementById('pinjamBulan').focus();
    }
});

document.getElementById('pinjamBulan').addEventListener('input', function() {
    if (this.value.length === 2) {
        document.getElementById('pinjamTahun').focus();
    }
});

document.getElementById('kembaliHari').addEventListener('input', function() {
    if (this.value.length === 2) {
        document.getElementById('kembaliBulan').focus();
    }
});

document.getElementById('kembaliBulan').addEventListener('input', function() {
    if (this.value.length === 2) {
        document.getElementById('kembaliTahun').focus();
    }
});

// Menu functionality
const menuBtn = document.getElementById('menuBtn');
const menuOverlay = document.getElementById('menuOverlay');
const closeMenu = document.getElementById('closeMenu');
const backBtn = document.getElementById('backBtn');

menuBtn.addEventListener('click', () => {
    menuOverlay.style.display = 'flex';
    // Highlight menu aktif
    document.getElementById('menuPinjam').classList.add('active');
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
        
        // Remove active class from all items
        document.querySelectorAll('.menu-item').forEach(i => {
            i.classList.remove('active');
        });
        
        // Add active class to clicked item
        this.classList.add('active');
        
        if (itemId === 'menuTitip') {
            // Redirect ke form titip barang
            setTimeout(() => {
                window.location.href = 'form-titip.html';
            }, 300);
        } else if (itemId === 'menuPinjam') {
            // Sudah di form pinjam, tutup menu saja
            setTimeout(() => {
                menuOverlay.style.display = 'none';
            }, 300);
        } else {
            alert(`Anda memilih: ${itemText}`);
            menuOverlay.style.display = 'none';
        }
    });
});

// Form submission
document.getElementById('peminjamanForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validasi sederhana
    const namaPeminjam = document.getElementById('namaPeminjam');
    const barangDipinjam = document.getElementById('barangDipinjam');
    const tujuan = document.getElementById('tujuan');
    
    let isValid = true;
    
    if (namaPeminjam.value === '' || namaPeminjam.value === 'Masukkan Nama') {
        alert('Harap masukkan nama peminjam');
        namaPeminjam.focus();
        isValid = false;
    } else if (barangDipinjam.value === '' || barangDipinjam.value === 'Masukkan Nama Barang') {
        alert('Harap masukkan nama barang yang dipinjam');
        barangDipinjam.focus();
        isValid = false;
    } else if (tujuan.value === '' || tujuan.value === 'Masukkan Tujuan Peminjaman') {
        alert('Harap masukkan tujuan peminjaman');
        tujuan.focus();
        isValid = false;
    }
    
    // Validasi tanggal
    const pinjamHari = document.getElementById('pinjamHari').value;
    const pinjamBulan = document.getElementById('pinjamBulan').value;
    const pinjamTahun = document.getElementById('pinjamTahun').value;
    const kembaliHari = document.getElementById('kembaliHari').value;
    const kembaliBulan = document.getElementById('kembaliBulan').value;
    const kembaliTahun = document.getElementById('kembaliTahun').value;
    
    if (pinjamHari === 'DD' || pinjamBulan === 'MM' || pinjamTahun === 'YYYY') {
        alert('Harap masukkan tanggal pinjam yang lengkap');
        isValid = false;
    }
    
    if (kembaliHari === 'DD' || kembaliBulan === 'MM' || kembaliTahun === 'YYYY') {
        alert('Harap masukkan tanggal pengembalian yang lengkap');
        isValid = false;
    }
    
    // Validasi tanggal pengembalian harus setelah tanggal pinjam
    if (isValid) {
        const pinjamDate = new Date(`${pinjamTahun}-${pinjamBulan}-${pinjamHari}`);
        const kembaliDate = new Date(`${kembaliTahun}-${kembaliBulan}-${kembaliHari}`);
        
        if (kembaliDate <= pinjamDate) {
            alert('Tanggal pengembalian harus setelah tanggal pinjam');
            isValid = false;
        }
    }
    
    if (isValid) {
        // Tampilkan pesan sukses
        alert('Form peminjaman barang berhasil diajukan!');
        
        // Reset form
        this.reset();
        document.querySelectorAll('.form-input').forEach(input => {
            input.classList.add('placeholder-text');
        });
        document.getElementById('namaPeminjam').value = 'Masukkan Nama';
        document.getElementById('barangDipinjam').value = 'Masukkan Nama Barang';
        document.getElementById('pinjamHari').value = 'DD';
        document.getElementById('pinjamBulan').value = 'MM';
        document.getElementById('pinjamTahun').value = 'YYYY';
        document.getElementById('kembaliHari').value = 'DD';
        document.getElementById('kembaliBulan').value = 'MM';
        document.getElementById('kembaliTahun').value = 'YYYY';
        document.getElementById('tujuan').value = 'Masukkan Tujuan Peminjaman';
    }
});