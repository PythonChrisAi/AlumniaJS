const Dashboard = {
    showDashboard: function() {
        if (!hasPermission('dashboard')) {
            showAlert('No tienes permisos para acceder al Dashboard', 'error');
            return;
        }

        Navigation.setActiveButton('DASHBOARD');
        const content = `
            <div class="dashboard-container">
                <div class="welcome-message">Bienvenido al Dashboard, ${currentUser.username}!</div>
                <div class="role-info">Rol: ${currentUser.role.toUpperCase()}</div>
                <div class="permissions-title">Permisos disponibles:</div>
                <ul class="permissions-list">
                    ${currentUser.permissions.registrar ? '<li>✓ Registrar alumnos</li>' : ''}
                    ${currentUser.permissions.kardex ? '<li>✓ Consultar kárdex</li>' : ''}
                    ${currentUser.permissions.baja ? '<li>✓ Dar de baja alumnos</li>' : ''}
                    ${currentUser.permissions.inscripcion ? '<li>✓ Realizar inscripciones</li>' : ''}
                    ${currentUser.permissions.editarKardex ? '<li>✓ Editar kárdex</li>' : ''}
                    ${currentUser.permissions.calificaciones ? '<li>✓ Calificar actividades</li>' : ''}
                    ${currentUser.permissions.grupos ? '<li>✓ Gestionar grupos</li>' : ''}
                </ul>
                <div style="margin-top: 30px; padding: 20px; background-color: #e8f4fd; border-radius: 8px;">
                    <h3 style="color: #1565C0; margin-bottom: 15px;">Información del Sistema</h3>
                    <p><strong>Usuarios registrados:</strong> ${users.length}</p>
                    <p><strong>Alumnos en sistema:</strong> ${alumnosData.length}</p>
                    <p><strong>Materias disponibles:</strong> ${materias.length}</p>
                </div>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = content;
    }
};