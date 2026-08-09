var seleccionado = null;
function seleccionar(el) {
    document.getElementById('errorSeleccion').classList.add('d-none');
    document.querySelectorAll('.candidato-card').forEach(function(c) { c.classList.remove('selected'); });
    el.classList.add('selected');
    document.getElementById('idCandidato').value = el.dataset.id;
}
function validarVoto() {
    var idCandidato = document.getElementById('idCandidato').value;
    if (!idCandidato) {
        document.getElementById('errorSeleccion').classList.remove('d-none');
        return false;
    }
    return true;
}
