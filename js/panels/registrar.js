const Registrar = {
    showRegistrarAlumno: function() {
        if (!hasPermission('registrar')) {
            showAlert('No tienes permisos para registrar alumnos', 'error');
            return;
        }

        Navigation.setActiveButton('REGISTRAR ALUMNO');
        const content = `
            <div>
                <div class="content-header">REGISTRAR ALUMNO</div>
                <div style="display: grid; grid-template-columns: auto 1fr; gap: 10px 15px; align-items: center; max-width: 600px;">
                    <div><strong>NOMBRE DEL ALUMNO:</strong></div>
                    <input type="text" id="nombreAlumno" style="padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    
                    <div><strong>FECHA DE NACIMIENTO:</strong></div>
                    <input type="text" id="fechaNacimiento" style="padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    
                    <div><strong>CARRERA:</strong></div>
                    <input type="text" id="carrera" style="padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    
                    <div><strong>TELEFONO:</strong></div>
                    <input type="text" id="telefono" style="padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    
                    <div><strong>DIRECCION:</strong></div>
                    <input type="text" id="direccion" style="padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    
                    <div><strong>CAMPUS:</strong></div>
                    <input type="text" id="campus" style="padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                </div>
                <button class="confirm-button" style="margin-top: 20px;" onclick="Registrar.registrarAlumno()">CONFIRMAR REGISTRO</button>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = content;
    },

    registrarAlumno: function() {
        const nombre = document.getElementById('nombreAlumno').value;
        const fechaNacimiento = document.getElementById('fechaNacimiento').value;
        const carrera = document.getElementById('carrera').value;
        const telefono = document.getElementById('telefono').value;
        const direccion = document.getElementById('direccion').value;
        const campus = document.getElementById('campus').value;

        if (!nombre) {
            showAlert('El nombre del alumno es obligatorio', 'error');
            return;
        }

        const nuevaMatricula = '0' + (10000000 + Math.floor(Math.random() * 90000000));
        
        alumnosData.push({
            matricula: nuevaMatricula,
            nombre: nombre
        });

        showAlert(`Alumno ${nombre} registrado exitosamente con matrícula ${nuevaMatricula}`, 'success');
        
        document.getElementById('nombreAlumno').value = '';
        document.getElementById('fechaNacimiento').value = '';
        document.getElementById('carrera').value = '';
        document.getElementById('telefono').value = '';
        document.getElementById('direccion').value = '';
        document.getElementById('campus').value = '';

        console.log('Nuevo alumno registrado:', { matricula: nuevaMatricula, nombre, fechaNacimiento, carrera, telefono, direccion, campus });
    }
};