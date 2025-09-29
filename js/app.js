const App = {
    init: function() {
        console.log('🚀 Alumnia Web inicializada');
        Navigation.showHomePanel();
        this.setupGlobalEventListeners();
    },

    setupGlobalEventListeners: function() {
        document.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const activePanel = document.querySelector('.panel[style*="display: flex"]') || 
                                  document.querySelector('.panel[style*="display: block"]');
                
                if (activePanel && activePanel.id === 'loginPanel') {
                    Auth.login();
                }
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', function() {
    App.init();
});

function showAlert(message, type = 'success') {
    const alertContainer = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    alertContainer.appendChild(alert);
    
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 3000);
}