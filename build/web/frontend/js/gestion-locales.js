function confirmarEstado(id, action, nombre) {
    if (action === 'desactivarLocal') {
        document.getElementById('estadoModalTitle').textContent = '\u00bfDesactivar local ' + nombre + '?';
        document.getElementById('estadoModalText').textContent = 'Se desactivar\u00e1 el local ' + nombre;
        document.getElementById('estadoEnlace').className = 'btn btn-danger btn-sm';
        document.getElementById('estadoEnlace').href = 'GestionLocalesServlet?action=desactivarLocal&id=' + id;
        document.getElementById('estadoBtnText').textContent = 'Desactivar';
    } else {
        document.getElementById('estadoModalTitle').textContent = '\u00bfActivar local ' + nombre + '?';
        document.getElementById('estadoModalText').textContent = 'Se activar\u00e1 el local ' + nombre;
        document.getElementById('estadoEnlace').className = 'btn btn-success btn-sm';
        document.getElementById('estadoEnlace').href = 'GestionLocalesServlet?action=activarLocal&id=' + id;
        document.getElementById('estadoBtnText').textContent = 'Activar';
    }
    bootstrap.Modal.getOrCreateInstance(document.getElementById('estadoModal')).show();
}
function limpiarForm() {
    document.getElementById('localModalLabel').innerHTML = '<i class="bi bi-building-plus me-2"></i>Nuevo Local de Votaci\u00f3n';
    document.getElementById('formAction').value = 'nuevo';
    document.getElementById('localId').value = '';
    document.getElementById('nombreLocal').value = '';
    document.getElementById('idCaserio').value = '';
    document.getElementById('direccion').value = '';
    document.getElementById('referencia').value = '';
    document.getElementById('btnSubmit').innerHTML = '<i class="bi bi-check-circle me-1"></i>Guardar';
}
function editarLocal(id, nombre, direccion, referencia, idCaserio) {
    document.getElementById('localModalLabel').innerHTML = '<i class="bi bi-pencil me-2"></i>Editar Local de Votaci\u00f3n';
    document.getElementById('formAction').value = 'editar';
    document.getElementById('localId').value = id;
    document.getElementById('nombreLocal').value = nombre;
    document.getElementById('idCaserio').value = idCaserio;
    document.getElementById('direccion').value = direccion;
    document.getElementById('referencia').value = referencia;
    document.getElementById('btnSubmit').innerHTML = '<i class="bi bi-check-circle me-1"></i>Guardar';
    bootstrap.Modal.getOrCreateInstance(document.getElementById('localModal')).show();
}
function cambiarPorPagina(val) {
    var url = new URL(window.location.href);
    url.searchParams.set('por_pagina', val);
    url.searchParams.set('page', '1');
    window.location.href = url.toString();
}
