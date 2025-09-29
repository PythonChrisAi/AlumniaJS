const Navigation = {
    showHomePanel: function() {
        this.hideAllPanels();
        document.getElementById('homePanel').style.display = 'flex';
        console.log('Mostrando Home Panel');
    },

    showLoginPanel: function() {
        this.hideAllPanels();
        document.getElementById('loginPanel').style.display = 'flex';
        document.getElementById('errorMessage').textContent = '';
        console.log('Mostrando Login Panel');
    },

    showMainApp: function() {
        this.hideAllPanels();
        document.getElementById('mainApp').style.display = 'flex';
        this.updateMenuVisibility();
        console.log('Mostrando Main App');
    },

    hideAllPanels: function() {
        const panels = document.querySelectorAll('.panel');
        panels.forEach(panel => {
            panel.style.display = 'none';
        });
        console.log('Ocultando todos los paneles');
    },

    setActiveButton: function(buttonText) {
        const buttons = document.querySelectorAll('.menu-button');
        buttons.forEach(button => {
            button.classList.remove('active');
        });
        buttons.forEach(button => {
            if (button.textContent === buttonText) {
                button.classList.add('active');
            }
        });
    },

    updateMenuVisibility: function() {
        if (!currentUser) return;

        const menuButtons = {
            'DASHBOARD': 'dashboard',
            'REGISTRAR ALUMNO': 'registrar',
            'KARDEX': 'kardex',
            'DAR DE BAJA ALUMNO': 'baja',
            'INSCRIPCION': 'inscripcion',
            'EDITAR KARDEX': 'editarKardex',
            'CALIFICACIONES': 'calificaciones',
            'GRUPOS': 'grupos'
        };

        Object.keys(menuButtons).forEach(buttonText => {
            const permission = menuButtons[buttonText];
            const buttons = document.querySelectorAll('.menu-button');
            buttons.forEach(button => {
                if (button.textContent === buttonText) {
                    if (hasPermission(permission)) {
                        button.style.display = 'block';
                    } else {
                        button.style.display = 'none';
                    }
                }
            });
        });
    }
};