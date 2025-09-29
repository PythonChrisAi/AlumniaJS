const Auth = {
    login: function() {
        this.performLogin();
    },

    loginFromAnimation: function() {
        this.performLogin();
    },

    performLogin: function() {
        const matricula = document.getElementById('matricula').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');

        console.log('Intentando login con:', { matricula, password });

        const user = users.find(u => u.username === matricula && u.password === password);

        if (user) {
            currentUser = user;
            console.log('✅ Login exitoso:', user);
            
            const loginBox = document.querySelector('.login-box-transformed');
            const overlay = document.querySelector('.animation-overlay');
            
            if (loginBox) document.body.removeChild(loginBox);
            if (overlay) document.body.removeChild(overlay);
            
            document.getElementById('userInfo').innerHTML = `Usuario: ${user.username}<br>Rol: ${user.role}`;
            
            Navigation.showMainApp();
            Dashboard.showDashboard();
            
            showAlert('Inicio de sesión exitoso', 'success');
            
            document.getElementById('matricula').value = '';
            document.getElementById('password').value = '';
        } else {
            console.log('❌ Login fallido');
            errorMessage.textContent = '❌ Matrícula o contraseña incorrecta';
        }
    },

    logout: function() {
        currentUser = null;
        Navigation.showHomePanel();
        showAlert('Sesión cerrada correctamente', 'success');
    },

    exitApp: function() {
        if (confirm('¿Estás seguro de que deseas salir de la aplicación?')) {
            window.close();
        }
    }
};