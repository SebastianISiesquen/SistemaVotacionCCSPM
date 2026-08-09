function h24(h, m, a) { var hh = parseInt(h); if (a === 'PM' && hh !== 12) hh += 12; if (a === 'AM' && hh === 12) hh = 0; return (hh < 10 ? '0' : '') + hh + ':' + m + ':00'; }

function obtenerHora24(prefix) {
    var h = document.getElementById(prefix + '_h').value;
    var m = document.getElementById(prefix + '_m').value;
    var a = document.getElementById(prefix + '_a').value;
    return h24(h, m, a);
}

function asignarSelectores(prefix, hora24) {
    if (!hora24) return;
    var p = hora24.split(':');
    if (p.length < 2) return;
    var hh = parseInt(p[0]);
    var mm = p[1];
    var ampm = hh >= 12 ? 'PM' : 'AM';
    var h12 = hh % 12;
    if (h12 === 0) h12 = 12;
    document.getElementById(prefix + '_h').value = h12;
    document.getElementById(prefix + '_m').value = mm;
    document.getElementById(prefix + '_a').value = ampm;
}

function mostrarMensaje(texto) {
    var msgModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('mensajeModal'));
    var elecModal = bootstrap.Modal.getInstance(document.getElementById('eleccionModal'));
    document.getElementById('mensajeModalText').textContent = texto;
    if (elecModal) {
        elecModal.hide();
        document.getElementById('mensajeModal').addEventListener('hidden.bs.modal', function () {
            elecModal.show();
        }, { once: true });
    }
    msgModal.show();
}

function validarForm() {
    var fIni = document.getElementById('fechaInicioInscripcion').value;
    var fCie = document.getElementById('fechaCierreInscripcion').value;
    var fVot = document.getElementById('fechaVotacion').value;
    if (!fIni || !fCie || !fVot) {
        mostrarMensaje('Todas las fechas son obligatorias');
        return false;
    }
    if (fIni > fCie || fCie > fVot) {
        mostrarMensaje('Las fechas deben cumplir: inicio inscripci\u00f3n \u2264 cierre inscripci\u00f3n \u2264 fecha votaci\u00f3n');
        return false;
    }
    if (fIni === fVot || fCie === fVot) {
        mostrarMensaje('Las fechas de inscripci\u00f3n y votaci\u00f3n no pueden ser el mismo d\u00eda');
        return false;
    }
    document.getElementById('horaInicioInscripcion').value = obtenerHora24('hii');
    document.getElementById('horaFinInscripcion').value = obtenerHora24('hfi');
    document.getElementById('horaInicioVotacion').value = obtenerHora24('hiv');
    document.getElementById('horaFinVotacion').value = obtenerHora24('hfv');
    return true;
}

function abrirNuevo() {
    document.getElementById('modalTitle').textContent = 'Nueva Elecci\u00f3n';
    document.getElementById('action').value = 'nuevo';
    document.getElementById('eleccionForm').reset();
    document.getElementById('eleccionId').value = '';
    document.getElementById('estado').value = 'PROXIMA';
    document.getElementById('estadoDisplay').value = 'PR\u00d3XIMA';
    document.getElementById('activa').value = '1';
    document.getElementById('activa').disabled = false;
    document.getElementById('rowEstado').style.display = 'flex';
    ['hii','hfi','hiv','hfv'].forEach(function(p) {
        document.getElementById(p + '_h').value = 8;
        document.getElementById(p + '_m').value = '00';
        document.getElementById(p + '_a').value = 'AM';
    });
}

function editar(e) {
    document.getElementById('modalTitle').textContent = 'Editar Elecci\u00f3n';
    document.getElementById('action').value = 'editar';
    document.getElementById('eleccionId').value = e.idEleccion;
    document.getElementById('nombreEleccion').value = e.nombreEleccion || '';
    document.getElementById('descripcion').value = e.descripcion || '';
    document.getElementById('fechaInicioInscripcion').value = e.fechaInicioInscripcion || '';
    document.getElementById('fechaCierreInscripcion').value = e.fechaCierreInscripcion || '';
    asignarSelectores('hii', e.horaInicioInscripcion);
    asignarSelectores('hfi', e.horaFinInscripcion);
    document.getElementById('fechaVotacion').value = e.fechaVotacion || '';
    asignarSelectores('hiv', e.horaInicioVotacion);
    asignarSelectores('hfv', e.horaFinVotacion);
    document.getElementById('estado').value = e.estado || 'PROXIMA';
    document.getElementById('estadoDisplay').value = (e.estado || 'PROXIMA').replace(/_/g, ' ');
    document.getElementById('activa').value = e.activa ? '1' : '0';
    document.getElementById('rowEstado').style.display = 'flex';
    var modal = new bootstrap.Modal(document.getElementById('eleccionModal'));
    modal.show();
}

var ESTADOS = ['PROXIMA', 'INSCRIPCIONES_ABIERTAS', 'EN_VOTACION', 'FINALIZADA'];
var COLORES = { 'PROXIMA': 'secondary', 'INSCRIPCIONES_ABIERTAS': 'info', 'EN_VOTACION': 'warning', 'FINALIZADA': 'dark' };

function calcularEstado(row) {
    var ahora = new Date();
    var iniIns = row.getAttribute('data-ini-ins');
    var finIns = row.getAttribute('data-fin-ins');
    var fecVot = row.getAttribute('data-fec-vot');
    var finVot = row.getAttribute('data-fin-vot');
    var dIniIns = iniIns ? new Date(iniIns) : null;
    var dFinIns = finIns ? new Date(finIns) : null;
    var dFecVot = fecVot ? new Date(fecVot) : null;
    var dFinVot = finVot ? new Date(finVot) : null;
    if (dFinVot && ahora >= dFinVot) return 'FINALIZADA';
    if (dFecVot && dFinVot && ahora >= dFecVot && ahora < dFinVot) return 'EN_VOTACION';
    if (dFinIns && dFecVot && ahora >= dFinIns && ahora < dFecVot) return 'PROXIMA';
    if (dIniIns && dFinIns && ahora >= dIniIns && ahora < dFinIns) return 'INSCRIPCIONES_ABIERTAS';
    return 'PROXIMA';
}

function actualizarEstados() {
    document.querySelectorAll('#tablaElecciones tr[data-estado]').forEach(function(row) {
        var nuevo = calcularEstado(row);
        var badge = row.querySelector('.estado-badge');
        if (badge && badge.textContent.trim().replace(/ /g, '_') !== nuevo) {
            badge.textContent = nuevo.replace(/_/g, ' ');
            badge.className = 'badge bg-' + COLORES[nuevo] + ' bg-opacity-10 text-' + COLORES[nuevo] + ' estado-badge';
            row.setAttribute('data-estado', nuevo);
        }
    });
}

setInterval(actualizarEstados, 30000);

function cambiarPagina(valor) {
    var url = new URL(window.location.href);
    url.searchParams.set('por_pagina', valor);
    url.searchParams.set('page', '1');
    window.location.href = url.toString();
}
