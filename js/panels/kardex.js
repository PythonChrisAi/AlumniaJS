const Kardex = {
    showKardex: function() {
        if (!hasPermission('kardex')) {
            showAlert('No tienes permisos para consultar el kárdex', 'error');
            return;
        }

        Navigation.setActiveButton('KARDEX');
        const content = `
            <div>
                <div class="content-header">CONSULTA DE KÁRDEX - Documento sin validez oficial</div>
                <div>
                    ${periodosKardex.map((periodo, index) => `
                        <div class="periodo-container">
                            <div class="periodo-header" onclick="Kardex.togglePeriodo(${index})">
                                PERIODO ${index + 1}
                                <span id="arrow${index}">▼</span>
                            </div>
                            <div class="periodo-content" id="periodoContent${index}" style="display: none;">
                                <div style="display: grid; grid-template-columns: auto auto auto auto auto; gap: 20px; margin-bottom: 10px;">
                                    <div><strong>Fecha</strong></div>
                                    <div><strong>ID</strong></div>
                                    <div><strong>Créditos</strong></div>
                                    <div><strong>Materia</strong></div>
                                    <div><strong>Calificación</strong></div>
                                    <div>${periodo.fecha}</div>
                                    <div>${periodo.id}</div>
                                    <div>${periodo.creditos}</div>
                                    <div>${periodo.materia}</div>
                                    <div style="color: ${periodo.calificacion >= 70 ? 'green' : 'red'}; font-weight: bold;">${periodo.calificacion}</div>
                                </div>
                                <a class="detalle-link" onclick="Kardex.showDetalleMateria('${periodo.materia}')">Ver detalle</a>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = content;
    },

    togglePeriodo: function(index) {
        const content = document.getElementById(`periodoContent${index}`);
        const arrow = document.getElementById(`arrow${index}`);
        
        if (content.style.display === 'none') {
            content.style.display = 'block';
            arrow.textContent = '▲';
        } else {
            content.style.display = 'none';
            arrow.textContent = '▼';
        }
    },

    showDetalleMateria: function(materia) {
        Navigation.setActiveButton('KARDEX');
        
        const actividades = [
            { nombre: "Actividad 1", puntaje: 85, maxPuntos: 100 },
            { nombre: "Actividad 2", puntaje: 92, maxPuntos: 100 },
            { nombre: "Examen Parcial", puntaje: 78, maxPuntos: 100 },
            { nombre: "Proyecto Final", puntaje: 95, maxPuntos: 100 }
        ];
        
        const promedio = actividades.reduce((sum, act) => sum + act.puntaje, 0) / actividades.length;
        
        const content = `
            <div>
                <div class="content-header">Detalle de materia: ${materia}</div>
                <div style="color: ${promedio >= 70 ? 'green' : 'red'}; font-weight: bold; font-size: 16px; margin-bottom: 20px;">
                    Promedio general: ${promedio.toFixed(1)}
                </div>
                <div>
                    ${actividades.map(actividad => {
                        const porcentaje = (actividad.puntaje / actividad.maxPuntos) * 100;
                        const color = porcentaje >= 70 ? '#4CAF50' : porcentaje >= 60 ? '#FF9800' : '#F44336';
                        return `
                            <div style="margin-bottom: 20px; padding: 15px; background-color: white; border-radius: 5px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                    <div style="font-weight: bold;">${actividad.nombre}</div>
                                    <div style="font-weight: bold; color: ${color};">${actividad.puntaje}/${actividad.maxPuntos}</div>
                                </div>
                                <div style="background-color: #e0e0e0; height: 20px; border-radius: 10px; overflow: hidden;">
                                    <div style="background-color: ${color}; height: 100%; width: ${porcentaje}%; transition: width 0.5s ease;"></div>
                                </div>
                                <div style="text-align: right; margin-top: 5px; font-size: 12px; color: #666;">
                                    ${porcentaje.toFixed(1)}%
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
                <button class="back-button" onclick="Kardex.showKardex()" style="margin-top: 20px;">← Volver al Kardex</button>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = content;
    }
};