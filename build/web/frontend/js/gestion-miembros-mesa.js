var pageData = JSON.parse(document.getElementById('pageDataStore').textContent);

function confirmarEliminar(id, nombre) {
    document.getElementById('eliminarText').textContent = 'Se eliminar\u00e1 el miembro "' + nombre + '"';
    document.getElementById('eliminarEnlace').href = 'GestionMiembrosMesaServlet?action=eliminar&id=' + id + '&idCaserio=' + pageData.idCaserio;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('eliminarModal')).show();
}

document.getElementById('btnSeleccionar').addEventListener('click', function() {
    var selMesa = document.getElementById('selMesaMiembro');
    if (!selMesa || selMesa.value === '0') {
        document.getElementById('mensajeModalText').textContent = 'Seleccione una mesa de sufragio';
        bootstrap.Modal.getOrCreateInstance(document.getElementById('mensajeModal')).show();
        return;
    }
    var url = 'GestionMiembrosMesaServlet?action=seleccionarAleatorios&idCaserio=' + pageData.idCaserio + '&idMesaSufragio=' + selMesa.value;
    document.getElementById('seleccionarEnlace').href = url;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('seleccionarModal')).show();
});