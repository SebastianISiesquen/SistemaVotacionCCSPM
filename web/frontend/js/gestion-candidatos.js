function limpiarForm() {
    document.getElementById('modalCandidatoLabel').innerHTML = '<i class="bi bi-person-plus me-2"></i>Nuevo Candidato';
    document.getElementById('formAction').value = 'nuevo';
    document.getElementById('candidatoId').value = '';
    document.getElementById('nombres').value = '';
    document.getElementById('apellidos').value = '';
    document.getElementById('cargo').value = '';
    document.getElementById('idPartido').value = '';
    document.getElementById('integrantes').value = '';
    document.getElementById('btnSubmitText').textContent = 'Guardar';
}
function editarCandidato(id, nombres, apellidos, cargo, integrantes, idPartido) {
    document.getElementById('modalCandidatoLabel').innerHTML = '<i class="bi bi-pencil me-2"></i>Editar Candidato';
    document.getElementById('formAction').value = 'editar';
    document.getElementById('candidatoId').value = id;
    document.getElementById('nombres').value = nombres;
    document.getElementById('apellidos').value = apellidos;
    document.getElementById('cargo').value = cargo;
    document.getElementById('integrantes').value = integrantes;
    document.getElementById('idPartido').value = idPartido;
    document.getElementById('btnSubmitText').textContent = 'Actualizar';
    new bootstrap.Modal(document.getElementById('modalCandidato')).show();
}
