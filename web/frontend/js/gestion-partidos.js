function limpiarForm() {
    document.getElementById('modalPartidoLabel').innerHTML = '<i class="bi bi-flag-plus me-2"></i>Nuevo Partido';
    document.getElementById('formAction').value = 'nuevo';
    document.getElementById('partidoId').value = '';
    document.getElementById('nombrePartido').value = '';
    document.getElementById('descripcion').value = '';
    document.getElementById('propuestas').value = '';
    document.getElementById('color').value = '#3949ab';
    document.getElementById('idEleccion').value = '';
    document.getElementById('btnSubmitText').textContent = 'Guardar';
}
function editarPartido(id, nombre, desc, prop, color, idEleccion) {
    document.getElementById('modalPartidoLabel').innerHTML = '<i class="bi bi-pencil me-2"></i>Editar Partido';
    document.getElementById('formAction').value = 'editar';
    document.getElementById('partidoId').value = id;
    document.getElementById('nombrePartido').value = nombre;
    document.getElementById('descripcion').value = desc;
    document.getElementById('propuestas').value = prop;
    if (color) document.getElementById('color').value = color;
    document.getElementById('idEleccion').value = idEleccion;
    document.getElementById('btnSubmitText').textContent = 'Actualizar';
    new bootstrap.Modal(document.getElementById('modalPartido')).show();
}
