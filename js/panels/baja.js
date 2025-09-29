const Baja = {
    alumnos: [...alumnosData], 

    showBajaAlumno: function() {
        if (!hasPermission('baja')) {
            showAlert('No tienes permisos para dar de baja alumnos', 'error');
            return;
        }

        Navigation.setActiveButton('DAR DE BAJA ALUMNO');
        this.renderTabla();
    },

    renderTabla: function() {
        const content = `
            <div>
                <div class="content-header">DAR DE BAJA ALUMNOS</div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>MATRÍCULA</th>
                                <th>NOMBRE</th>
                                <th>ELIMINAR</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.alumnos.map((alumno, index) => `
                                <tr>
                                    <td>${alumno.matricula}</td>
                                    <td>${alumno.nombre}</td>
                                    <td>
                                        <button style="background: none; border: none; cursor: pointer; padding: 5px;" 
                                                onclick="Baja.eliminarAlumno(${index})">
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                <div class="button-group">
                    <button class="confirm-button" onclick="Baja.guardarCambios()">GUARDAR CAMBIOS</button>
                    <button class="back-button" onclick="Baja.deshacer()">DESHACER</button>
                </div>
                <div style="margin-top: 20px; text-align: center;">
                    <strong>Alumnos eliminados en esta sesión: ${alumnosEliminados.length}</strong>
                </div>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = content;
    },

    eliminarAlumno: function(index) {
        const alumno = this.alumnos[index];
        if (confirm(`¿Estás seguro de que deseas eliminar al alumno ${alumno.nombre} con matrícula ${alumno.matricula}?`)) {
            alumnosEliminados.push(alumno);
            this.alumnos.splice(index, 1);
            this.renderTabla();
            showAlert(`Alumno ${alumno.nombre} eliminado correctamente`, 'success');
        }
    },

    guardarCambios: function() {
        showAlert('Los cambios se han guardado en esta sesión', 'success');
    },

    deshacer: function() {
        if (alumnosEliminados.length > 0) {
            const ultimoEliminado = alumnosEliminados.pop();
            this.alumnos.push(ultimoEliminado);
            this.alumnos.sort((a, b) => a.matricula.localeCompare(b.matricula));
            this.renderTabla();
            showAlert(`Alumno ${ultimoEliminado.nombre} restaurado`, 'success');
        } else {
            showAlert('No hay eliminaciones para revertir', 'warning');
        }
    }
};