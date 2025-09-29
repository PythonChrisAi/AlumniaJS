const EditarKardex = {
    periodosEditables: JSON.parse(JSON.stringify(periodosKardex)), 

    showEditarKardex: function() {
        if (!hasPermission('editarKardex')) {
            showAlert('No tienes permisos para editar el kárdex', 'error');
            return;
        }

        Navigation.setActiveButton('EDITAR KARDEX');
        this.renderPeriodos();
    },

    renderPeriodos: function() {
        const content = `
            <div>
                <div class="content-header">EDITAR KARDEX</div>
                <div>
                    ${this.periodosEditables.map((periodo, index) => `
                        <div class="periodo-container">
                            <div class="periodo-header">
                                PERIODO ${index + 1}
                            </div>
                            <div class="periodo-content">
                                <div style="display: grid; grid-template-columns: auto auto auto auto auto; gap: 20px; margin-bottom: 10px;">
                                    <div><strong>Fecha</strong></div>
                                    <div><strong>ID</strong></div>
                                    <div><strong>Créditos</strong></div>
                                    <div><strong>Materia</strong></div>
                                    <div><strong>Calificación</strong></div>
                                    <div><input type="text" id="fecha${index}" value="${periodo.fecha}" style="padding: 5px; width: 100%;"></div>
                                    <div><input type="text" id="id${index}" value="${periodo.id}" style="padding: 5px; width: 100%;"></div>
                                    <div><input type="text" id="creditos${index}" value="${periodo.creditos}" style="padding: 5px; width: 100%;"></div>
                                    <div><input type="text" id="materia${index}" value="${periodo.materia}" style="padding: 5px; width: 100%;"></div>
                                    <div><input type="text" id="calificacion${index}" value="${periodo.calificacion}" style="padding: 5px; width: 100%;"></div>
                                </div>
                                <button class="confirm-button" style="padding: 5px 10px; font-size: 14px;" 
                                        onclick="EditarKardex.guardarCambiosPeriodo(${index})">
                                    Guardar cambios
                                </button>
                                <span id="guardado${index}" style="color: green; font-weight: bold; margin-left: 10px;"></span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = content;
    },

    guardarCambiosPeriodo: function(index) {
        this.periodosEditables[index].fecha = document.getElementById(`fecha${index}`).value;
        this.periodosEditables[index].id = document.getElementById(`id${index}`).value;
        this.periodosEditables[index].creditos = document.getElementById(`creditos${index}`).value;
        this.periodosEditables[index].materia = document.getElementById(`materia${index}`).value;
        this.periodosEditables[index].calificacion = document.getElementById(`calificacion${index}`).value;

        const guardadoSpan = document.getElementById(`guardado${index}`);
        guardadoSpan.textContent = "Guardado ✔";
        
        setTimeout(() => {
            guardadoSpan.textContent = "";
        }, 1600);
        
        showAlert('Cambios guardados correctamente', 'success');
        console.log('Periodos actualizados:', this.periodosEditables);
    }
};