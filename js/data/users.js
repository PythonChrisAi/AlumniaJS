const users = [
    { 
        username: "admin", 
        password: "admin123", 
        role: "admin",
        permissions: {
            registrar: true,
            kardex: true,
            baja: true,
            inscripcion: true,
            editarKardex: true,
            calificaciones: false,
            grupos: true,
            dashboard: true
        }
    },
    { 
        username: "alumno", 
        password: "alumno123", 
        role: "alumno",
        permissions: {
            registrar: false,
            kardex: true,
            baja: false,
            inscripcion: true,
            editarKardex: false,
            calificaciones: false,
            grupos: false,
            dashboard: true
        }
    },
    { 
        username: "profesor", 
        password: "profesor123", 
        role: "profesor",
        permissions: {
            registrar: false,
            kardex: true,
            baja: false,
            inscripcion: false,
            editarKardex: true,
            calificaciones: true,
            grupos: true,
            dashboard: true
        }
    },
    { 
        username: "Chris", 
        password: "Sbs", 
        role: "admin",
        permissions: {
            registrar: true,
            kardex: true,
            baja: true,
            inscripcion: true,
            editarKardex: true,
            calificaciones: false,
            grupos: true,
            dashboard: true
        }
    }
];

let currentUser = null;

function hasPermission(permission) {
    return currentUser && currentUser.permissions[permission];
}