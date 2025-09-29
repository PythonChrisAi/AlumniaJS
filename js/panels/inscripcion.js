const Inscripcion = {
    showInscripcion: function() {
        if (!hasPermission('inscripcion')) {
            showAlert('No tienes permisos para realizar inscripciones', 'error');
            return;
        }

        Navigation.setActiveButton('INSCRIPCION');
        const content = `
            <div>
                <div class="content-header">INSCRIPCIÓN</div>
                <div class="grid-container">
                    ${materias.map(materia => `
                        <button class="materia-button" onclick="Inscripcion.showGruposMateria('${materia}')">${materia}</button>
                    `).join('')}
                </div>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = content;
    },

    showGruposMateria: function(materia) {
        if (!hasPermission('inscripcion')) {
            showAlert('No tienes permisos para realizar inscripciones', 'error');
            return;
        }

        Navigation.setActiveButton('INSCRIPCION');
        const gruposFiltrados = grupos.filter(grupo => grupo.nombreMateria === materia);
        
        const content = `
            <div>
                <div class="content-header">GRUPOS DISPONIBLES - ${materia}</div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>PERIODO</th>
                                <th>ID</th>
                                <th>CRÉDITOS</th>
                                <th>NOMBRE MATERIA</th>
                                <th>DOCENTE</th>
                                <th>GRUPO</th>
                                <th>SELECCIONAR</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${gruposFiltrados.map((grupo, index) => `
                                <tr>
                                    <td>${grupo.periodo}</td>
                                    <td>${grupo.id}</td>
                                    <td>${grupo.creditos}</td>
                                    <td>${grupo.nombreMateria}</td>
                                    <td>${grupo.docente}</td>
                                    <td>${grupo.grupo}</td>
                                    <td>
                                        <input type="radio" name="grupoSeleccionado" value="${index}" 
                                               onchange="Inscripcion.seleccionarGrupo(${index})">
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                <div class="button-group">
                    <button class="confirm-button" onclick="Inscripcion.confirmInscripcion()">CONFIRMAR INSCRIPCIÓN</button>
                    <button class="back-button" onclick="Inscripcion.showInscripcion()">VOLVER</button>
                </div>
                <div id="mensajeInscripcion" style="margin-top: 20px; text-align: center;"></div>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = content;
    },

    seleccionarGrupo: function(index) {
        this.grupoSeleccionado = grupos[index];
        document.getElementById('mensajeInscripcion').innerHTML = 
            `<div style="color: green; font-weight: bold;">Grupo seleccionado: ${this.grupoSeleccionado.grupo} - ${this.grupoSeleccionado.docente}</div>`;
    },

    confirmInscripcion: function() {
        if (this.grupoSeleccionado) {
            showAlert(`Inscripción confirmada en ${this.grupoSeleccionado.nombreMateria} con el docente ${this.grupoSeleccionado.docente} (Grupo ${this.grupoSeleccionado.grupo})`, 'success');
            this.showInscripcion();
        } else {
            showAlert('Por favor selecciona un grupo antes de confirmar', 'warning');
        }
    }
};