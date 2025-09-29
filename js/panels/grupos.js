const Grupos = {
    showGrupos: function() {
        if (!hasPermission('grupos')) {
            showAlert('No tienes permisos para acceder a grupos', 'error');
            return;
        }

        Navigation.setActiveButton('GRUPOS');
        const content = `
            <div">
                <div class="content-header">CONSULTA DE GRUPOS - DOCENTE</div>
                <div style="background-color: white; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
                    <div style="font-weight: bold; font-size: 16px;">${currentUser.username.toUpperCase()}</div>
                    <div>Matrícula: ${currentUser.username === 'profesor' ? '01928325' : '01928321'}</div>
                    <div>Campus: SN</div>
                </div>
                <div style="background-color: white; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
                    <div style="font-weight: bold; margin-bottom: 10px;">SELECCIONAR GRUPO</div>
                    <div>
                        ${['GRUPO A', 'GRUPO B', 'GRUPO C', 'GRUPO D'].map(grupo => `
                            <div style="border: 1px solid #ddd; border-radius: 5px; margin-bottom: 10px;">
                                <div style="background-color: #f5f5f5; padding: 10px 15px; font-weight: bold; cursor: pointer;">
                                    ${grupo}
                                </div>
                                <div style="padding: 15px;">
                                    <div style="display: grid; grid-template-columns: auto auto auto; gap: 20px; margin-bottom: 10px;">
                                        <div><strong>MATERIA</strong></div>
                                        <div><strong>CLAVE</strong></div>
                                        <div><strong>PERIODO</strong></div>
                                        <div style="font-weight: bold;">${this.obtenerMateriaPorGrupo(grupo)}</div>
                                        <div style="font-weight: bold;">${grupo}-1234</div>
                                        <div style="font-weight: bold;">ENERO-AGOSTO</div>
                                    </div>
                                    <button class="confirm-button" style="padding: 8px 15px; font-size: 14px;" 
                                            onclick="Grupos.verAlumnosGrupo('${grupo}')">
                                        VER ALUMNOS DE ESTE GRUPO
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = content;
    },

    obtenerMateriaPorGrupo: function(grupo) {
        const materiasGrupo = {
            'GRUPO A': 'Programación Orientada a Objetos',
            'GRUPO B': 'Base de Datos',
            'GRUPO C': 'Redes de Computadoras',
            'GRUPO D': 'Matemáticas Discretas'
        };
        return materiasGrupo[grupo] || 'Materia no asignada';
    },

    verAlumnosGrupo: function(grupo) {
        showAlert(`Mostrando alumnos del ${grupo} - ${this.obtenerMateriaPorGrupo(grupo)}`, 'info');
    }
};