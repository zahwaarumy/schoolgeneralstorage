// ===== FUNGSIONALITAS UTAMA =====

// Menunggu hingga halaman sepenuhnya dimuat
document.addEventListener('DOMContentLoaded', function() {
    console.log('Halaman Locker.ID siap!');
    
    // ===== INISIALISASI VARIABEL =====
    const navbar = document.querySelector('.navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const pinjamBtn = document.getElementById('pinjam-btn');
    const simpanBtn = document.getElementById('simpan-btn');
    
    // ===== EFEK SCROLL PADA NAVBAR =====
    window.addEventListener('scroll', function() {
        // Menambahkan class 'scrolled' pada navbar saat di-scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Mengaktifkan menu navigasi berdasarkan posisi scroll
        activateNavLinkOnScroll();
    });
    
    // ===== TOGGLE MENU MOBILE =====
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        // Mengubah ikon menu
        const icon = this.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // ===== SCROLL HALUS (SMOOTH SCROLL) =====
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Hanya berlaku untuk link internal (yang memiliki hash)
            if (this.hash !== '') {
                e.preventDefault();
                
                const targetId = this.hash;
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Menutup menu mobile jika terbuka
                    navMenu.classList.remove('active');
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                    
                    // Animasi scroll halus
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Mengaktifkan link yang diklik
                    navLinks.forEach(item => item.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
    });
    
    // ===== ANIMASI HOVER PADA TOMBOL =====
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        // Efek saat mouse masuk
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
        });
        
        // Efek saat mouse keluar
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        // Efek saat tombol ditekan
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        // Efek saat tombol dilepas
        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-5px)';
        });
    });
    
    // ===== ANIMASI PADA TOMBOL UTAMA =====
    pinjamBtn.addEventListener('click', function(e) {
        e.preventDefault();
        animateButton(this, '#8e44ad');
        showNotification('Fitur Pinjam Barang akan segera tersedia!');
    });
    
    simpanBtn.addEventListener('click', function(e) {
        e.preventDefault();
        animateButton(this, '#9b59b6');
        showNotification('Fitur Simpan Barang akan segera tersedia!');
    });
    
    // ===== EFEK MASUK PADA HERO SECTION =====
    // Efek ini sudah diatur melalui CSS animation, 
    // namun kita tambahkan untuk memastikan animasi berjalan
    const heroText = document.querySelector('.hero-text');
    const heroImage = document.querySelector('.hero-image');
    
    // Reset animasi untuk dipicu kembali saat halaman dimuat
    setTimeout(() => {
        heroText.style.animation = 'none';
        heroImage.style.animation = 'none';
        
        // Trigger reflow
        void heroText.offsetWidth;
        void heroImage.offsetWidth;
        
        // Setel ulang animasi
        heroText.style.animation = 'fadeInUp 1s ease forwards 0.3s';
        heroImage.style.animation = 'fadeInRight 1s ease forwards 0.6s';
    }, 100);
    
    // ===== FUNGSI BANTU =====
    
    // Fungsi untuk mengaktifkan link navigasi berdasarkan posisi scroll
    function activateNavLinkOnScroll() {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Fungsi untuk animasi tombol
    function animateButton(button, color) {
        // Efek ripple pada tombol
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            top: ${y}px;
            left: ${x}px;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        // Hapus elemen ripple setelah animasi selesai
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    // Fungsi untuk menampilkan notifikasi
    function showNotification(message) {
        // Cek apakah sudah ada notifikasi sebelumnya
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Buat elemen notifikasi
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: rgba(142, 68, 173, 0.9);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 10000;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            animation: slideInRight 0.5s ease, fadeOut 0.5s ease 2.5s forwards;
        `;
        
        // Tambahkan notifikasi ke body
        document.body.appendChild(notification);
        
        // Hapus notifikasi setelah 3 detik
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
    
    // Tambahkan style untuk animasi notifikasi
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            to {
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // ===== FORM SUBMIT HANDLER =====
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
            this.reset();
        });
    }
});