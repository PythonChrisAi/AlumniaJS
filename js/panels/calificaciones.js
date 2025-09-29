const Calificaciones = {
    calificacionesAlumnos: [],
    materiaActual: 'Programación Orientada a Objetos',
    
    showCalificaciones: function() {
        if (!hasPermission('calificaciones')) {
            showAlert('No tienes permisos para acceder a calificaciones', 'error');
            return;
        }

        Navigation.setActiveButton('CALIFICACIONES');
        this.inicializarCalificaciones();
        this.renderCalificaciones();
    },

    inicializarCalificaciones: function() {
        if (this.calificacionesAlumnos.length === 0) {
            this.calificacionesAlumnos = alumnosData.map(alumno => ({
                matricula: alumno.matricula,
                nombre: alumno.nombre,
                actividad1: Math.floor(Math.random() * 30) + 70,
                actividad2: Math.floor(Math.random() * 30) + 70,
                promedio: 0 
            }));
            this.calcularTodosLosPromedios();
        }
    },

    calcularTodosLosPromedios: function() {
        this.calificacionesAlumnos.forEach(alumno => {
            alumno.promedio = (alumno.actividad1 + alumno.actividad2) / 2;
        });
    },

    calcularPromedio: function(actividad1, actividad2) {
        return (parseInt(actividad1) + parseInt(actividad2)) / 2;
    },

    actualizarPromedioEnTabla: function(index) {
        const alumno = this.calificacionesAlumnos[index];
        const promedio = this.calcularPromedio(alumno.actividad1, alumno.actividad2);
        
        alumno.promedio = promedio;
        
        const tabla = document.querySelector('.table-container table tbody');
        if (tabla && tabla.rows[index]) {
            const fila = tabla.rows[index];
            const celdaPromedio = fila.cells[4]; 
            const celdaEstado = fila.cells[5];   
            
            if (celdaPromedio) {
                celdaPromedio.textContent = promedio.toFixed(1);
                celdaPromedio.style.color = promedio >= 70 ? 'green' : 'red';
                celdaPromedio.style.fontWeight = 'bold';
            }
            
            if (celdaEstado) {
                const estado = promedio >= 70 ? 'APROBADO' : 'REPROBADO';
                const colorEstado = promedio >= 70 ? 'green' : 'red';
                celdaEstado.textContent = estado;
                celdaEstado.style.color = colorEstado;
                celdaEstado.style.fontWeight = 'bold';
            }
        }
    },

    renderCalificaciones: function() {
        const content = `
            <div>
                <div class="content-header">SISTEMA DE CALIFICACIONES - GRUPO A</div>
                <div style="background-color: white; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
                    <div>Docente: ${currentUser.username}</div>
                    <div style="font-weight: bold;">${currentUser.role.toUpperCase()}</div>
                    <div>[Matrícula: ${currentUser.username === 'profesor' ? '01928325' : '01928321'}]</div>
                    <div>[Campus: SN]</div>
                </div>
                <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 20px;">
                    <div style="font-weight: bold;">Materia:</div>
                    <select id="materiaSelect" style="padding: 8px; border: 1px solid #ddd; border-radius: 4px;" onchange="Calificaciones.cambiarMateria(this.value)">
                        <option value="Programación Orientada a Objetos">Programación Orientada a Objetos</option>
                        <option value="Base de Datos">Base de Datos</option>
                        <option value="Redes">Redes</option>
                        <option value="Matemáticas">Matemáticas</option>
                    </select>
                    <button class="confirm-button" onclick="Calificaciones.guardarCalificaciones()">GUARDAR CALIFICACIONES</button>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>MATRÍCULA</th>
                                <th>ALUMNO</th>
                                <th>ACTIVIDAD 1</th>
                                <th>ACTIVIDAD 2</th>
                                <th>PROMEDIO</th>
                                <th>ESTADO</th>
                            </tr>
                        </thead>
                        <tbody id="tablaCalificacionesBody">
                            ${this.calificacionesAlumnos.map((alumno, index) => {
                                const promedio = alumno.promedio;
                                const estado = promedio >= 70 ? 'APROBADO' : 'REPROBADO';
                                const colorEstado = promedio >= 70 ? 'green' : 'red';
                                return `
                                    <tr id="fila-${index}">
                                        <td>${alumno.matricula}</td>
                                        <td>${alumno.nombre}</td>
                                        <td>
                                            <input type="number" 
                                                   id="act1_${index}" 
                                                   value="${alumno.actividad1}" 
                                                   min="0" max="100" 
                                                   style="width: 70px; text-align: center; padding: 5px; border: 1px solid #ddd; border-radius: 3px;"
                                                   onchange="Calificaciones.actualizarCalificacion(${index}, 'actividad1', this.value)"
                                                   oninput="Calificaciones.actualizarEnTiempoReal(${index})">
                                        </td>
                                        <td>
                                            <input type="number" 
                                                   id="act2_${index}" 
                                                   value="${alumno.actividad2}" 
                                                   min="0" max="100" 
                                                   style="width: 70px; text-align: center; padding: 5px; border: 1px solid #ddd; border-radius: 3px;"
                                                   onchange="Calificaciones.actualizarCalificacion(${index}, 'actividad2', this.value)"
                                                   oninput="Calificaciones.actualizarEnTiempoReal(${index})">
                                        </td>
                                        <td id="promedio-${index}" style="font-weight: bold; color: ${promedio >= 70 ? 'green' : 'red'};">${promedio.toFixed(1)}</td>
                                        <td id="estado-${index}" style="font-weight: bold; color: ${colorEstado};">${estado}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
                <div style="margin-top: 20px; text-align: center; color: #666;">
                    <strong>Nota:</strong> Los promedios y estados se actualizan automáticamente al modificar las calificaciones.
                </div>
                <div style="margin-top: 10px; text-align: center;">
                    <button class="back-button" onclick="Calificaciones.recalcularTodo()">RECALCULAR TODOS LOS PROMEDIOS</button>
                </div>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = content;
        
        document.getElementById('materiaSelect').value = this.materiaActual;
    },

    actualizarEnTiempoReal: function(index) {
        const act1 = document.getElementById(`act1_${index}`).value;
        const act2 = document.getElementById(`act2_${index}`).value;

        const promedio = this.calcularPromedio(act1, act2);
        const estado = promedio >= 70 ? 'APROBADO' : 'REPROBADO';
        const colorEstado = promedio >= 70 ? 'green' : 'red';
        
        document.getElementById(`promedio-${index}`).textContent = promedio.toFixed(1);
        document.getElementById(`promedio-${index}`).style.color = promedio >= 70 ? 'green' : 'red';
        document.getElementById(`estado-${index}`).textContent = estado;
        document.getElementById(`estado-${index}`).style.color = colorEstado;
    },

    actualizarCalificacion: function(index, tipo, valor) {
        const valorNum = parseInt(valor);
        if (valorNum >= 0 && valorNum <= 100) {
            this.calificacionesAlumnos[index][tipo] = valorNum;

            this.actualizarPromedioEnTabla(index);
            
            showAlert(`Calificación de ${this.calificacionesAlumnos[index].nombre} actualizada`, 'success');
            
            console.log('Calificaciones actualizadas:', this.calificacionesAlumnos);
        } else {
            showAlert('La calificación debe estar entre 0 y 100', 'error');
            const valorAnterior = this.calificacionesAlumnos[index][tipo];
            document.getElementById(`${tipo === 'actividad1' ? 'act1' : 'act2'}_${index}`).value = valorAnterior;
            
            this.actualizarPromedioEnTabla(index);
        }
    },

    cambiarMateria: function(materia) {
        this.materiaActual = materia;
        showAlert(`Cambiando a materia: ${materia}`, 'info');
    },

    recalcularTodo: function() {
        this.calcularTodosLosPromedios();
        this.renderCalificaciones(); 
        showAlert('Todos los promedios han sido recalculados', 'success');
    },

    guardarCalificaciones: function() {
        this.calcularTodosLosPromedios();
        
        showAlert(`Calificaciones de ${this.materiaActual} guardadas correctamente en el sistema. Los cambios se reflejarán en el kárdex de los alumnos.`, 'success');
        
        console.log('=== RESUMEN DE CALIFICACIONES GUARDADAS ===');
        console.log('Materia:', this.materiaActual);
        console.log('Fecha:', new Date().toLocaleString());
        console.log('Calificaciones:');
        
        this.calificacionesAlumnos.forEach(alumno => {
            console.log(`- ${alumno.nombre}: Act1=${alumno.actividad1}, Act2=${alumno.actividad2}, Promedio=${alumno.promedio.toFixed(1)}, Estado=${alumno.promedio >= 70 ? 'APROBADO' : 'REPROBADO'}`);
        });
        
        console.log('Estadísticas:');
        const aprobados = this.calificacionesAlumnos.filter(a => a.promedio >= 70).length;
        const reprobados = this.calificacionesAlumnos.length - aprobados;
        const promedioGeneral = this.calificacionesAlumnos.reduce((sum, a) => sum + a.promedio, 0) / this.calificacionesAlumnos.length;
        
        console.log(`Aprobados: ${aprobados}/${this.calificacionesAlumnos.length}`);
        console.log(`Reprobados: ${reprobados}/${this.calificacionesAlumnos.length}`);
        console.log(`Promedio general: ${promedioGeneral.toFixed(1)}`);
    }
};