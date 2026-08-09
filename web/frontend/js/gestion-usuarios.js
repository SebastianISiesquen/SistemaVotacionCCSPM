var MODULOS_POR_ROL = {
    1: ["Dashboard", "Gesti\u00f3n de Usuarios", "Gesti\u00f3n de Comuneros",
        "Gesti\u00f3n de Elecciones", "Partidos y Candidatos",
        "Gesti\u00f3n de Caser\u00edos", "Locales de Votaci\u00f3n",
        "Mesas de Sufragio", "Miembros de Mesa",
        "Resultados", "Auditor\u00eda"],
    2: ["Dashboard", "Gesti\u00f3n de Usuarios", "Gesti\u00f3n de Comuneros",
        "Gesti\u00f3n de Elecciones", "Partidos y Candidatos",
        "Gesti\u00f3n de Caser\u00edos", "Locales de Votaci\u00f3n",
        "Mesas de Sufragio", "Miembros de Mesa",
        "Resultados"],
    3: ["Gesti\u00f3n de Comuneros"]
};

function seleccionarModulos(rolId) {
    var modulos = MODULOS_POR_ROL[rolId] || [];
    document.querySelectorAll('.module-check').forEach(function(cb) {
        cb.checked = modulos.indexOf(cb.value) !== -1;
    });
}

function abrirNuevo() {
    document.getElementById('modalTitle').textContent = 'Nuevo Usuario';
    document.getElementById('action').value = 'nuevo';
    document.getElementById('usuarioForm').reset();
    document.getElementById('usuarioId').value = '';
    document.getElementById('passwordField').style.display = 'block';
    document.getElementById('contrasena').required = true;
    var rolSelect = document.getElementById('idRol');
    if (rolSelect.value) seleccionarModulos(parseInt(rolSelect.value));
}

function abrirEditar(u) {
    document.getElementById('modalTitle').textContent = 'Editar Usuario';
    document.getElementById('action').value = 'editar';
    document.getElementById('usuarioId').value = u.idUsuario;
    document.getElementById('nombres').value = u.nombres || '';
    document.getElementById('apellidos').value = u.apellidos || '';
    document.getElementById('dni').value = u.dni || '';
    document.getElementById('telefono').value = u.telefono || '';
    document.getElementById('nombreUsuario').value = u.nombreUsuario || '';
    document.getElementById('correo').value = u.correo || '';
    document.getElementById('idRol').value = u.idRol;
    document.getElementById('passwordField').style.display = 'none';
    document.getElementById('contrasena').required = false;
    if (u.modulos && u.modulos.length > 0) {
        document.querySelectorAll('.module-check').forEach(function(cb) {
            cb.checked = u.modulos.indexOf(cb.value) !== -1;
        });
    } else {
        seleccionarModulos(u.idRol);
    }
    var modal = new bootstrap.Modal(document.getElementById('usuarioModal'));
    modal.show();
}

function mostrarMensaje(texto) {
    document.getElementById('mensajeModalText').textContent = texto;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('mensajeModal')).show();
}

function validarFormulario() {
    var dni = document.getElementById('dni').value;
    var tel = document.getElementById('telefono').value;
    if (dni && !/^\d{8}$/.test(dni)) { mostrarMensaje('El DNI debe tener exactamente 8 d\u00edgitos num\u00e9ricos'); return false; }
    if (tel && !/^\d{9}$/.test(tel)) { mostrarMensaje('El tel\u00e9fono debe tener 9 d\u00edgitos'); return false; }
    if (document.getElementById('action').value === 'nuevo') {
        var pass = document.getElementById('contrasena').value;
        if (!pass || pass.length < 6) { mostrarMensaje('La contrase\u00f1a debe tener al menos 6 caracteres'); return false; }
    }
    return true;
}

function confirmarEliminar(id, nombre) {
    document.getElementById('eliminarModalTitle').textContent = '\u00bfEliminar usuario ' + nombre + '?';
    document.getElementById('eliminarModalText').textContent = 'Se eliminar\u00e1 permanentemente el usuario ' + nombre;
    document.getElementById('eliminarModalBtn').href = 'GestionUsuariosServlet?action=eliminarUsuario&id=' + id;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('eliminarModal')).show();
}

function confirmarEstado(id, action, nombre) {
    if (action.indexOf('activar') !== -1) {
        document.getElementById('estadoModalTitle').textContent = '\u00bfActivar usuario ' + nombre + '?';
        document.getElementById('estadoModalText').textContent = 'Se activar\u00e1 el usuario ' + nombre;
        document.getElementById('estadoModalBtn').className = 'btn btn-success btn-sm';
        document.getElementById('estadoModalBtn').innerHTML = '<i class="bi bi-check-lg me-1"></i>Activar';
    } else {
        document.getElementById('estadoModalTitle').textContent = '\u00bfDesactivar usuario ' + nombre + '?';
        document.getElementById('estadoModalText').textContent = 'Se desactivar\u00e1 el usuario ' + nombre;
        document.getElementById('estadoModalBtn').className = 'btn btn-danger btn-sm';
        document.getElementById('estadoModalBtn').innerHTML = '<i class="bi bi-check-lg me-1"></i>Desactivar';
    }
    document.getElementById('estadoModalBtn').href = 'GestionUsuariosServlet?action=' + action + '&id=' + id;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('estadoModal')).show();
}

function cambiarPagina(valor) {
    var url = new URL(window.location.href);
    url.searchParams.set('por_pagina', valor);
    url.searchParams.set('page', '1');
    window.location.href = url.toString();
}
