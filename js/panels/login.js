const Login = {
    darkMode: false,

    init: function() {
        console.log('✅ Login module initialized');
        this.setupEventListeners();
    },

    setupEventListeners: function() {
        const loginButton = document.querySelector('.login-button');
        if (loginButton) {
            loginButton.addEventListener('click', () => {
                this.handleLogin();
            });
        }

        const matriculaField = document.getElementById('matricula');
        const passwordField = document.getElementById('password');
        
        if (matriculaField && passwordField) {
            const handleEnterKey = (e) => {
                if (e.key === 'Enter') {
                    this.handleLogin();
                }
            };
            
            matriculaField.addEventListener('keypress', handleEnterKey);
            passwordField.addEventListener('keypress', handleEnterKey);
        }
    },

    handleLogin: function() {
        console.log('🔐 Intentando login...');
        
        const matricula = document.getElementById('matricula').value;
        const password = document.getElementById('password').value;
        
        console.log('Datos ingresados:', { matricula, password });

        if (!matricula || !password) {
            this.showError('Por favor completa todos los campos');
            return;
        }

        const user = users.find(u => u.username === matricula && u.password === password);

        if (user) {
            console.log('✅ Login exitoso:', user);
            currentUser = user;
            this.hideError();
            this.clearForm();
            
            document.getElementById('userInfo').innerHTML = `Usuario: ${user.username}<br>Rol: ${user.role}`;
            
            Navigation.showMainApp();
            Dashboard.showDashboard();
            
            showAlert('Inicio de sesión exitoso', 'success');
        } else {
            console.log('❌ Login fallido');
            this.showError('Matrícula o contraseña incorrecta');
        }
    },

    toggleDarkMode: function() {
        this.darkMode = !this.darkMode;
        console.log('🌙 Modo oscuro:', this.darkMode);
        
        const loginBox = document.querySelector('.login-box');
        const themeButton = document.querySelector('.theme-button');
        
        if (loginBox) {
            if (this.darkMode) {
                loginBox.classList.add('dark-mode');
                if (themeButton) themeButton.textContent = '☀️';
            } else {
                loginBox.classList.remove('dark-mode');
                if (themeButton) themeButton.textContent = '🌙';
            }
        }
    },

    showError: function(message) {
        const errorMessage = document.getElementById('errorMessage');
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.display = 'block';
        }
    },

    hideError: function() {
        const errorMessage = document.getElementById('errorMessage');
        if (errorMessage) {
            errorMessage.textContent = '';
            errorMessage.style.display = 'none';
        }
    },

    clearForm: function() {
        const matriculaField = document.getElementById('matricula');
        const passwordField = document.getElementById('password');
        
        if (matriculaField) matriculaField.value = '';
        if (passwordField) passwordField.value = '';
    }
};

document.addEventListener('DOMContentLoaded', function() {
    Login.init();
});