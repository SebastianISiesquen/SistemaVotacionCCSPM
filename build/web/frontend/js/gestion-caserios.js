function confirmarEstado(id, action, nombre) {
    if (action === 'desactivarCaserio') {
        document.getElementById('estadoModalTitle').textContent = '\u00bfDesactivar caser\u00edo ' + nombre + '?';
        document.getElementById('estadoModalText').textContent = 'Se desactivar\u00e1 el caser\u00edo ' + nombre;
        document.getElementById('estadoEnlace').className = 'btn btn-danger btn-sm';
        document.getElementById('estadoEnlace').href = 'GestionCaseriosServlet?action=desactivarCaserio&id=' + id;
        document.getElementById('estadoBtnText').textContent = 'Desactivar';
    } else {
        document.getElementById('estadoModalTitle').textContent = '\u00bfActivar caser\u00edo ' + nombre + '?';
        document.getElementById('estadoModalText').textContent = 'Se activar\u00e1 el caser\u00edo ' + nombre;
        document.getElementById('estadoEnlace').className = 'btn btn-success btn-sm';
        document.getElementById('estadoEnlace').href = 'GestionCaseriosServlet?action=activarCaserio&id=' + id;
        document.getElementById('estadoBtnText').textContent = 'Activar';
    }
    bootstrap.Modal.getOrCreateInstance(document.getElementById('estadoModal')).show();
}
function limpiarForm() {
    document.getElementById('caserioModalLabel').innerHTML = '<i class="bi bi-geo-alt-plus me-2"></i>Nuevo Caser\u00edo';
    document.getElementById('formAction').value = 'nuevo';
    document.getElementById('caserioId').value = '';
    document.getElementById('nombreCaserio').value = '';
    document.getElementById('descripcion').value = '';
    document.getElementById('btnSubmit').innerHTML = '<i class="bi bi-check-circle me-1"></i>Guardar';
}
function editarCaserio(id, nombre, desc) {
    document.getElementById('caserioModalLabel').innerHTML = '<i class="bi bi-pencil me-2"></i>Editar Caser\u00edo';
    document.getElementById('formAction').value = 'editar';
    document.getElementById('caserioId').value = id;
    document.getElementById('nombreCaserio').value = nombre;
    document.getElementById('descripcion').value = desc;
    document.getElementById('btnSubmit').innerHTML = '<i class="bi bi-check-circle me-1"></i>Guardar';
    bootstrap.Modal.getOrCreateInstance(document.getElementById('caserioModal')).show();
}
function cambiarPorPagina(val) {
    var url = new URL(window.location.href);
    url.searchParams.set('por_pagina', val);
    url.searchParams.set('page', '1');
    window.location.href = url.toString();
}
