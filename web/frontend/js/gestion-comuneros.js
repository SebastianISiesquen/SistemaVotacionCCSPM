function filtrarCaserio(val) {
    var url = new URL(window.location.href);
    url.searchParams.set('idCaserioFiltro', val);
    url.searchParams.set('page', '1');
    window.location.href = url.toString();
}

function mostrarMensaje(texto) {
    document.getElementById('mensajeModalText').textContent = texto;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('mensajeModal')).show();
}

function validarFormulario() {
    var dni = document.querySelector('input[name="dni"]').value;
    if (!/^\d{8}$/.test(dni)) { mostrarMensaje('El DNI debe tener exactamente 8 d\u00edgitos num\u00e9ricos'); return false; }
    var tel = document.querySelector('input[name="telefono"]').value;
    if (tel && !/^\d{9}$/.test(tel)) { mostrarMensaje('El tel\u00e9fono debe tener 9 d\u00edgitos'); return false; }
    var clave = document.querySelector('input[name="claveVotacion"]').value;
    if (clave && !/^\d{6}$/.test(clave)) { mostrarMensaje('La clave de votaci\u00f3n debe tener 6 d\u00edgitos num\u00e9ricos'); return false; }
    var fn = document.querySelector('input[name="fechaNacimiento"]').value;
    if (fn) {
        var parts = fn.split('-');
        var nac = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
        var hoy = new Date();
        var edad = hoy.getFullYear() - nac.getFullYear();
        var m = hoy.getMonth() - nac.getMonth();
        if (m < 0 || (m === 0 && hoy.getDate() < nac.getDate())) edad--;
        if (edad < 18) { mostrarMensaje('El comunero debe ser mayor de 18 a\u00f1os'); return false; }
    }
    return true;
}

function limpiarForm() {
    document.getElementById('comuneroModalLabel').innerHTML = '<i class="bi bi-person-plus me-2"></i>Nuevo Comunero';
    var form = document.querySelector('#comuneroModal form');
    form.reset();
    document.getElementById('selMesaCrear').innerHTML = '<option value="">-- Seleccione mesa --</option>';
}

function filtrarMesasCrear() {
    var mesasData = JSON.parse(document.getElementById('mesasDataStore').textContent);
    var idCaserio = parseInt(document.getElementById('selCaserioCrear').value);
    var sel = document.getElementById('selMesaCrear');
    sel.innerHTML = '<option value="">-- Seleccione mesa --</option>';
    if (!idCaserio) return;
    for (var i = 0; i < mesasData.length; i++) {
        if (mesasData[i].idCaserio === idCaserio) {
            sel.innerHTML += '<option value="' + mesasData[i].id + '">' + mesasData[i].codigo + '</option>';
        }
    }
}

function filtrarMesasEdit() {
    var mesasData = JSON.parse(document.getElementById('mesasDataStore').textContent);
    var idCaserio = parseInt(document.getElementById('selCaserioEdit').value);
    var sel = document.getElementById('selMesaEdit');
    var selectedId = parseInt(document.getElementById('editMesaIdStore').textContent);
    sel.innerHTML = '<option value="">-- Seleccione mesa --</option>';
    if (!idCaserio) return;
    for (var i = 0; i < mesasData.length; i++) {
        if (mesasData[i].idCaserio === idCaserio) {
            var selected = (mesasData[i].id === selectedId) ? 'selected' : '';
            sel.innerHTML += '<option value="' + mesasData[i].id + '" ' + selected + '>' + mesasData[i].codigo + '</option>';
        }
    }
}

function confirmarEstado(id, action, dni) {
    if (action === 'desactivarComunero') {
        document.getElementById('estadoModalTitle').textContent = '\u00bfDesactivar comunero DNI ' + dni + '?';
        document.getElementById('estadoModalText').textContent = 'Se desactivar\u00e1 el comunero DNI ' + dni;
        document.getElementById('estadoEnlace').className = 'btn btn-danger btn-sm';
        document.getElementById('estadoEnlace').href = 'GestionComunerosServlet?action=desactivarComunero&id=' + id;
        document.getElementById('estadoBtnText').textContent = 'Desactivar';
    } else {
        document.getElementById('estadoModalTitle').textContent = '\u00bfActivar comunero DNI ' + dni + '?';
        document.getElementById('estadoModalText').textContent = 'Se activar\u00e1 el comunero DNI ' + dni;
        document.getElementById('estadoEnlace').className = 'btn btn-success btn-sm';
        document.getElementById('estadoEnlace').href = 'GestionComunerosServlet?action=activarComunero&id=' + id;
        document.getElementById('estadoBtnText').textContent = 'Activar';
    }
    bootstrap.Modal.getOrCreateInstance(document.getElementById('estadoModal')).show();
}

function confirmarResetPadron() {
    bootstrap.Modal.getOrCreateInstance(document.getElementById('resetModal')).show();
}

function confirmarActivarPadron() {
    bootstrap.Modal.getOrCreateInstance(document.getElementById('activarPadronModal')).show();
}

function cambiarPorPagina(val) {
    var url = new URL(window.location.href);
    url.searchParams.set('por_pagina', val);
    url.searchParams.set('page', '1');
    window.location.href = url.toString();
}

function exportarPDF(url) {
    var w = window.open(url, '_blank');
    if (w) w.focus();
    bootstrap.Modal.getInstance(document.getElementById('exportarModal')).hide();
}

function exportarPorCaserio() {
    var sel = document.getElementById('caserioExportar');
    if (!sel.value) { alert('Seleccione un caser\u00edo'); return; }
    var w = window.open('ExportarComunerosServlet?idCaserio=' + sel.value, '_blank');
    if (w) w.focus();
    bootstrap.Modal.getInstance(document.getElementById('exportarModal')).hide();
}
