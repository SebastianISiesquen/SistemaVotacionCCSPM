var chartCaserioCandidatosInstance = null;

document.addEventListener('DOMContentLoaded', function () {
    var ds = document.getElementById('chartDataStore');
    if (ds) initCharts();
});

function initCharts() {
    var chartData = JSON.parse(document.getElementById('chartDataStore').textContent);

    var ctx = document.getElementById('chartResultados');
    if (ctx && chartData.candidatos.length > 0) {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: chartData.candidatos.map(function(f) { return f.nombreCandidato; }),
                datasets: [{
                    label: 'Votos',
                    data: chartData.candidatos.map(function(f) { return f.totalVotos; }),
                    backgroundColor: chartData.candidatos.map(function(f) { return f.color || '#3949ab'; })
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    }

    var ctx2 = document.getElementById('chartCaserio');
    if (ctx2 && chartData.caserios.length > 0) {
        new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: chartData.caserios.map(function(f) { return f.nombreCaserio; }),
                datasets: [{
                    data: chartData.caserios.map(function(f) { return f.votosEmitidos; }),
                    backgroundColor: chartData.coloresCaserio,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 12, padding: 10, font: { size: 11 } } }
                }
            }
        });
    } else if (ctx2) {
        ctx2.parentNode.innerHTML = '<div class="alert alert-secondary text-center">No hay votos registrados en ning\u00fan caser\u00edo.</div>';
    }
}

function cargarResultadosCaserio(idCaserio, idMesa) {
    var content = document.getElementById('resultadosCaserioContent');
    var mesaContainer = document.getElementById('mesaFilterContainer');
    var btnExport = document.getElementById('btnExportCaserio');

    if (!idCaserio || idCaserio === '0') {
        content.innerHTML = '<div class="alert alert-secondary">Seleccione un caser\u00edo para ver los resultados.</div>';
        mesaContainer.style.display = 'none';
        btnExport.href = 'ExportarResultadosCaserioServlet?idCaserio=0';
        return;
    }

    btnExport.href = 'ExportarResultadosCaserioServlet?idCaserio=' + idCaserio + (idMesa > 0 ? '&idMesa=' + idMesa : '');
    cargarMesasCaserio(idCaserio, idMesa);
    cargarResultadosAjax(idCaserio, idMesa);
}

function cargarMesasCaserio(idCaserio, idMesaSeleccionada) {
    var mesaContainer = document.getElementById('mesaFilterContainer');
    var xhrMesas = new XMLHttpRequest();
    xhrMesas.open('GET', 'GestionResultadosServlet?action=cargarMesas&idCaserio=' + idCaserio, true);
    xhrMesas.onreadystatechange = function() {
        if (xhrMesas.readyState === 4 && xhrMesas.status === 200) {
            try {
                var mesas = JSON.parse(xhrMesas.responseText);
                var sel = mesaContainer.querySelector('select');
                sel.innerHTML = '<option value="0">-- Todas las mesas --</option>';
                for (var i = 0; i < mesas.length; i++) {
                    sel.innerHTML += '<option value="' + mesas[i].idMesaSufragio + '">' + mesas[i].codigoMesa + '</option>';
                }
                if (idMesaSeleccionada > 0) sel.value = idMesaSeleccionada;
                mesaContainer.style.display = mesas.length > 0 ? 'block' : 'none';
            } catch (e) {
                mesaContainer.style.display = 'none';
            }
        }
    };
    xhrMesas.send();
}

function cargarResultadosAjax(idCaserio, idMesa) {
    var content = document.getElementById('resultadosCaserioContent');
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'GestionResultadosServlet?ajax=1&idCaserio=' + idCaserio + '&idMesa=' + (idMesa || 0), true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            try {
                var data = JSON.parse(xhr.responseText);
                if (data.exito && data.datos) {
                    renderResultadosCaserio(content, data.datos);
                } else {
                    if (chartCaserioCandidatosInstance) { chartCaserioCandidatosInstance.destroy(); chartCaserioCandidatosInstance = null; }
                    content.innerHTML = '<div class="alert alert-secondary text-center">Sin votos en este caser\u00edo.</div>';
                }
            } catch (e) {
                content.innerHTML = '<div class="alert alert-danger">Error al cargar resultados.</div>';
            }
        }
    };
    xhr.send();
}

function renderResultadosCaserio(container, datos) {
    if (datos.length === 0) {
        if (chartCaserioCandidatosInstance) { chartCaserioCandidatosInstance.destroy(); chartCaserioCandidatosInstance = null; }
        container.innerHTML = '<div class="alert alert-secondary text-center">No hay votos registrados en este caser\u00edo.</div>';
        return;
    }

    var total = 0;
    for (var i = 0; i < datos.length; i++) {
        total += datos[i].totalVotos || 0;
    }

    container.innerHTML = '<canvas id="chartCaserioCandidatos" style="width:100%;max-height:350px;min-height:280px"></canvas>';

    if (chartCaserioCandidatosInstance) {
        chartCaserioCandidatosInstance.destroy();
        chartCaserioCandidatosInstance = null;
    }

    var labels = [], data = [], colors = [];
    for (var i = 0; i < datos.length; i++) {
        labels.push(datos[i].nombreCandidato);
        data.push(datos[i].totalVotos || 0);
        var c = datos[i].color || '#3949ab';
        if (datos[i].nombreCandidato === 'VOTOS EN BLANCO') c = '#6c757d';
        colors.push(c);
    }
    var ctx = document.getElementById('chartCaserioCandidatos');
    if (ctx) {
        chartCaserioCandidatosInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Votos',
                    data: data,
                    backgroundColor: colors,
                    borderColor: colors,
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                var pct = total > 0 ? (context.raw / total * 100) : 0;
                                return context.raw + ' votos (' + pct.toFixed(1) + '%)';
                            }
                        }
                    }
                },
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'Votos' } },
                    x: { title: { display: false } }
                }
            }
        });
    }
}
