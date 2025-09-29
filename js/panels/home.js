const Home = {
    animateToLogin: function(button) {
        const buttonRect = button.getBoundingClientRect();
        const buttonCenterX = buttonRect.left + buttonRect.width / 2;
        const buttonCenterY = buttonRect.top + buttonRect.height / 2;
        
        const overlay = document.createElement('div');
        overlay.className = 'animation-overlay';
        document.body.appendChild(overlay);
        
        document.getElementById('homePanel').style.display = 'none';
        
        const buttonCopy = document.createElement('div');
        buttonCopy.style.position = 'fixed';
        buttonCopy.style.left = buttonCenterX + 'px';
        buttonCopy.style.top = buttonCenterY + 'px';
        buttonCopy.style.transform = 'translate(-50%, -50%)';
        buttonCopy.style.width = buttonRect.width + 'px';
        buttonCopy.style.height = buttonRect.height + 'px';
        buttonCopy.style.backgroundColor = 'white';
        buttonCopy.style.borderRadius = '30px';
        buttonCopy.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
        buttonCopy.style.zIndex = '1000';
        buttonCopy.style.display = 'flex';
        buttonCopy.style.alignItems = 'center';
        buttonCopy.style.justifyContent = 'center';
        buttonCopy.style.fontSize = '18px';
        buttonCopy.style.fontWeight = 'bold';
        buttonCopy.style.color = '#42A5F5';
        buttonCopy.style.overflow = 'hidden';
        buttonCopy.style.cursor = 'default';
        
        const buttonText = document.createElement('span');
        buttonText.textContent = 'LOG-IN';
        buttonCopy.appendChild(buttonText);
        
        document.body.appendChild(buttonCopy);
        
        buttonCopy.offsetHeight;
        
        setTimeout(() => {
            buttonCopy.classList.add('button-expand-animation');
            
            setTimeout(() => {
                this.transformToLoginBox(buttonCopy, overlay);
            }, 800); 
        }, 50);
    },

    transformToLoginBox: function(buttonCopy, overlay) {
        buttonCopy.style.width = '600px';
        buttonCopy.style.height = '450px';
        buttonCopy.style.padding = '40px';
        buttonCopy.style.background = 'white'; 
        
        buttonCopy.className = 'login-box-transformed';
        
        const loginContent = `
            <div class="login-title" style="color: #3ba6f7; font-size: 40px; font-weight: bold; text-align: center; margin-bottom: 40px;">ALUMNIA</div>
            <div class="input-group" style="margin-bottom: 25px;">
                <label class="input-label" style="font-weight: bold; font-size: 20px; margin-bottom: 8px; display: block; text-align: center;">Matrícula:</label>
                <input type="text" class="input-field" id="matricula" placeholder="Ingrese su matrícula" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 16px; max-width: 300px; margin: 0 auto; display: block; transition: border-color 0.3s;">
            </div>
            <div class="input-group" style="margin-bottom: 30px;">
                <label class="input-label" style="font-weight: bold; font-size: 20px; margin-bottom: 8px; display: block; text-align: center;">Contraseña:</label>
                <input type="password" class="input-field" id="password" placeholder="Ingrese su contraseña" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 16px; max-width: 300px; margin: 0 auto; display: block; transition: border-color 0.3s;">
            </div>
            <button class="login-button" onclick="Auth.loginFromAnimation()" style="background-color: #0057d8; color: white; border: none; padding: 12px 40px; font-size: 16px; font-weight: bold; border-radius: 20px; cursor: pointer; transition: all 0.3s; margin: 0 auto 20px auto; display: block;">INGRESAR</button>
            <div id="errorMessage" class="error-message" style="color: red; text-align: center; margin: 10px 0; font-weight: bold; min-height: 20px;"></div>
            
            <!-- BOTONES ABAJO - Izquierda y Derecha -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
                <button class="back-button" onclick="Home.returnToHome()" style="background-color: transparent; color: #3ba6f7; border: none; font-weight: bold; cursor: pointer; padding: 8px 15px; border-radius: 15px; transition: all 0.3s;">← Regresar</button>
                <a class="support-link" style="text-align: center; font-size: 12px; font-weight: bold; color: #0057d8; cursor: pointer; text-decoration: none;">SOPORTE</a>
                <button class="theme-button" onclick="Login.toggleDarkMode()" style="background-color: transparent; border: none; font-size: 20px; cursor: pointer; padding: 8px; border-radius: 50%; transition: all 0.3s;">🌙</button>
            </div>
        `;
        
        buttonCopy.innerHTML = loginContent;
        
        if (Login.darkMode) {
            this.applyDarkMode(buttonCopy);
        }
        
        const elements = buttonCopy.querySelectorAll('*');
        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(10px)';
        });
        
        setTimeout(() => {
            let delay = 0;
            elements.forEach(el => {
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                    el.style.transition = 'all 0.3s ease-out';
                }, delay);
                delay += 50;
            });
        }, 100);
    },

    applyDarkMode: function(loginBox) {
        loginBox.classList.add('dark-mode');
        const themeButton = loginBox.querySelector('.theme-button');
        if (themeButton) {
            themeButton.textContent = '☀️';
        }
    },

    returnToHome: function() {
        const loginBox = document.querySelector('.login-box-transformed');
        const overlay = document.querySelector('.animation-overlay');
        
        if (loginBox) document.body.removeChild(loginBox);
        if (overlay) document.body.removeChild(overlay);
        
        Navigation.showHomePanel();
    }
};