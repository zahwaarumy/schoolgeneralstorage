document.addEventListener('DOMContentLoaded', function() {
    // Mendapatkan elemen DOM
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const usernameError = document.getElementById('username-error');
    const passwordError = document.getElementById('password-error');
    const signupLink = document.getElementById('signup-link');
    const forgotPasswordLink = document.getElementById('forgot-password-link');
    
    // Fungsi untuk menampilkan pesan error
    function showError(inputElement, errorElement, message) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        inputElement.style.borderColor = '#ff3333';
    }
    
    // Fungsi untuk menyembunyikan pesan error
    function hideError(inputElement, errorElement) {
        errorElement.style.display = 'none';
        inputElement.style.borderColor = '#dddfe2';
    }
    
    // Fungsi untuk validasi form
    function validateForm() {
        let isValid = true;
        
        // Validasi username
        if (!usernameInput.value.trim()) {
            showError(usernameInput, usernameError, 'Username harus diisi');
            isValid = false;
        } else {
            hideError(usernameInput, usernameError);
        }
        
        // Validasi password
        if (!passwordInput.value.trim()) {
            showError(passwordInput, passwordError, 'Password harus diisi');
            isValid = false;
        } else {
            hideError(passwordInput, passwordError);
        }
        
        return isValid;
    }
    
    // Fungsi untuk simulasi login
    function simulateLogin(username) {
        const loginButton = document.querySelector('.login-button');
        loginButton.textContent = 'Logging in...';
        loginButton.disabled = true;
        
        // Simulasi request API dengan timeout
        setTimeout(function() {
            // Simulasi login berhasil
            alert('Login berhasil! Selamat datang, ' + username);
            
            // Reset button state
            loginButton.textContent = 'LOGIN';
            loginButton.disabled = false;
            
            // Reset form
            loginForm.reset();
        }, 1500);
    }
    
    // Event listener untuk submit form
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        if (validateForm()) {
            // Simulasi proses login
            simulateLogin(usernameInput.value);
        }
    });
    
    // Event listener untuk input username
    usernameInput.addEventListener('input', function() {
        if (usernameInput.value.trim()) {
            hideError(usernameInput, usernameError);
        }
    });
    
    // Event listener untuk input password
    passwordInput.addEventListener('input', function() {
        if (passwordInput.value.trim()) {
            hideError(passwordInput, passwordError);
        }
    });
    
    // Event listener untuk link sign up
    signupLink.addEventListener('click', function(event) {
        event.preventDefault();
        alert('Fitur pendaftaran akan segera tersedia!');
    });
    
    // Event listener untuk link forgot password
    forgotPasswordLink.addEventListener('click', function(event) {
        event.preventDefault();
        
        // Tampilkan dialog reset password
        const userEmail = prompt('Masukkan email Anda untuk reset password:');
        if (userEmail) {
            if (userEmail.includes('@')) {
                alert('Instruksi reset password telah dikirim ke: ' + userEmail);
            } else {
                alert('Email tidak valid. Silakan coba lagi.');
            }
        }
    });
    
    // Validasi real-time saat user keluar dari field
    usernameInput.addEventListener('blur', function() {
        if (!usernameInput.value.trim()) {
            showError(usernameInput, usernameError, 'Username harus diisi');
        }
    });
    
    passwordInput.addEventListener('blur', function() {
        if (!passwordInput.value.trim()) {
            showError(passwordInput, passwordError, 'Password harus diisi');
        }
    });
});