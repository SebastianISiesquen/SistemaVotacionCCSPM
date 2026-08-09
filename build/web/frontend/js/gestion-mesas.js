function confirmarEstado(id, action, codigo) {
    if (action === 'desactivarMesa') {
        document.getElementById('estadoModalTitle').textContent = '\u00bfDesactivar mesa ' + codigo + '?';
        document.getElementById('estadoModalText').textContent = 'Se desactivar\u00e1 la mesa ' + codigo;
        document.getElementById('estadoEnlace').className = 'btn btn-danger btn-sm';
        document.getElementById('estadoEnlace').href = 'GestionMesasServlet?action=desactivarMesa&id=' + id;
        document.getElementById('estadoBtnText').textContent = 'Desactivar';
    } else {
        document.getElementById('estadoModalTitle').textContent = '\u00bfActivar mesa ' + codigo + '?';
        document.getElementById('estadoModalText').textContent = 'Se activar\u00e1 la mesa ' + codigo;
        document.getElementById('estadoEnlace').className = 'btn btn-success btn-sm';
        document.getElementById('estadoEnlace').href = 'GestionMesasServlet?action=activarMesa&id=' + id;
        document.getElementById('estadoBtnText').textContent = 'Activar';
    }
    bootstrap.Modal.getOrCreateInstance(document.getElementById('estadoModal')).show();
}

function filtrarLocales() {
    var localesData = JSON.parse(document.getElementById('localesDataStore').textContent);
    var idCaserio = parseInt(document.getElementById('caserioSelect').value);
    var sel = document.getElementById('idLocalVotacion');
    sel.innerHTML = '<option value="">Seleccione un local</option>';
    if (!idCaserio) return;
    for (var i = 0; i < localesData.length; i++) {
        if (localesData[i].idCaserio === idCaserio) {
            var opt = document.createElement('option');
            opt.value = localesData[i].id;
            opt.textContent = localesData[i].nombre;
            sel.appendChild(opt);
        }
    }
}

function abrirNuevo() {
    document.getElementById('mesaModalLabel').innerHTML = '<i class="bi bi-grid-plus me-2"></i>Nueva Mesa de Sufragio';
    document.getElementById('formAction').value = 'nuevo';
    document.getElementById('mesaId').value = '';
    document.getElementById('codigoMesa').value = document.getElementById('nextCodeStore').textContent;
    document.getElementById('caserioSelect').value = '';
    document.getElementById('idLocalVotacion').innerHTML = '<option value="">Primero seleccione un caser\u00edo</option>';
    document.getElementById('capacidadMaxima').value = '';
    document.getElementById('btnSubmit').innerHTML = '<i class="bi bi-check-circle me-1"></i>Guardar';
}

function abrirEditar(id, codigo, idLocal, idCaserio, capacidad) {
    document.getElementById('mesaModalLabel').innerHTML = '<i class="bi bi-pencil me-2"></i>Editar Mesa de Sufragio';
    document.getElementById('formAction').value = 'editar';
    document.getElementById('mesaId').value = id;
    document.getElementById('codigoMesa').value = codigo;
    document.getElementById('caserioSelect').value = idCaserio;
    document.getElementById('capacidadMaxima').value = capacidad;
    document.getElementById('btnSubmit').innerHTML = '<i class="bi bi-check-circle me-1"></i>Guardar';
    filtrarLocales();
    if (document.querySelector('#idLocalVotacion option[value="' + idLocal + '"]')) {
        document.getElementById('idLocalVotacion').value = idLocal;
    }
    bootstrap.Modal.getOrCreateInstance(document.getElementById('mesaModal')).show();
}

function cambiarPorPagina(val) {
    var url = new URL(window.location.href);
    url.searchParams.set('por_pagina', val);
    url.searchParams.set('page', '1');
    window.location.href = url.toString();
}
