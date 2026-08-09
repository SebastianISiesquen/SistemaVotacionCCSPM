function confirmarEstado(id, action, nombre) {
    if (action === 'desactivarPartido') {
        document.getElementById('estadoModalTitle').textContent = '\u00bfDesactivar partido ' + nombre + '?';
        document.getElementById('estadoModalText').textContent = 'Se desactivar\u00e1 el partido ' + nombre;
        document.getElementById('estadoEnlace').className = 'btn btn-danger btn-sm';
        document.getElementById('estadoEnlace').href = 'GestionPartidosCandidatosServlet?action=desactivarPartido&id=' + id;
        document.getElementById('estadoBtnText').textContent = 'Desactivar';
    } else {
        document.getElementById('estadoModalTitle').textContent = '\u00bfActivar partido ' + nombre + '?';
        document.getElementById('estadoModalText').textContent = 'Se activar\u00e1 el partido ' + nombre;
        document.getElementById('estadoEnlace').className = 'btn btn-success btn-sm';
        document.getElementById('estadoEnlace').href = 'GestionPartidosCandidatosServlet?action=activarPartido&id=' + id;
        document.getElementById('estadoBtnText').textContent = 'Activar';
    }
    bootstrap.Modal.getOrCreateInstance(document.getElementById('estadoModal')).show();
}

function limpiarPartidoForm() {
    document.getElementById('partidoModalLabel').innerHTML = '<i class="bi bi-flag-plus me-2"></i>Nuevo Partido';
    document.getElementById('partidoAction').value = 'nuevoPartido';
    document.getElementById('partidoId').value = '';
    document.getElementById('partidoNombre').value = '';
    document.getElementById('partidoDesc').value = '';
    document.getElementById('partidoProp').value = '';
    document.getElementById('partidoColor').value = '#3949ab';
    document.getElementById('partidoBtnSubmit').innerHTML = '<i class="bi bi-check-circle me-1"></i>Guardar';
}

function editarPartido(id, nombre, desc, prop, color) {
    document.getElementById('partidoModalLabel').innerHTML = '<i class="bi bi-pencil me-2"></i>Editar Partido';
    document.getElementById('partidoAction').value = 'editarPartido';
    document.getElementById('partidoId').value = id;
    document.getElementById('partidoNombre').value = nombre;
    document.getElementById('partidoDesc').value = desc;
    document.getElementById('partidoProp').value = prop;
    if (color) document.getElementById('partidoColor').value = color;
    document.getElementById('partidoBtnSubmit').innerHTML = '<i class="bi bi-check-circle me-1"></i>Guardar';
    bootstrap.Modal.getOrCreateInstance(document.getElementById('partidoModal')).show();
}

function limpiarCandidatoForm() {
    document.getElementById('candidatoModalLabel').innerHTML = '<i class="bi bi-person-plus me-2"></i>Nuevo Candidato';
    document.getElementById('candidatoAction').value = 'nuevoCandidato';
    document.getElementById('candidatoId').value = '';
    document.getElementById('candidatoIdPartido').value = '';
    document.getElementById('candidatoCargo').value = '';
    document.getElementById('candidatoNombres').value = '';
    document.getElementById('candidatoApellidos').value = '';
    document.getElementById('candidatoIntegrantes').value = '';
    document.getElementById('candidatoImagen').value = '';
    document.getElementById('candidatoBtnSubmit').innerHTML = '<i class="bi bi-check-circle me-1"></i>Guardar';
}

function editarCandidato(id, nombres, apellidos, idPartido, cargo, integrantes) {
    document.getElementById('candidatoModalLabel').innerHTML = '<i class="bi bi-pencil me-2"></i>Editar Candidato';
    document.getElementById('candidatoAction').value = 'editarCandidato';
    document.getElementById('candidatoId').value = id;
    document.getElementById('candidatoNombres').value = nombres;
    document.getElementById('candidatoApellidos').value = apellidos;
    document.getElementById('candidatoIdPartido').value = idPartido;
    document.getElementById('candidatoCargo').value = cargo;
    document.getElementById('candidatoIntegrantes').value = integrantes;
    document.getElementById('candidatoImagen').value = '';
    ocultarPreview();
    document.getElementById('candidatoBtnSubmit').innerHTML = '<i class="bi bi-check-circle me-1"></i>Guardar';
    bootstrap.Modal.getOrCreateInstance(document.getElementById('candidatoModal')).show();
}

function previewImagen(input) {
    var container = document.getElementById('imagenPreviewContainer');
    var img = document.getElementById('imagenPreview');
    if (input.files && input.files[0]) {
        var reader = new FileReader();
        reader.onload = function(e) {
            img.src = e.target.result;
            container.style.display = 'block';
        };
        reader.readAsDataURL(input.files[0]);
    } else {
        ocultarPreview();
    }
}

function ocultarPreview() {
    document.getElementById('imagenPreviewContainer').style.display = 'none';
    document.getElementById('imagenPreview').src = '';
}
