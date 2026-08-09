var chartCaserioCandidatosInstance = null;

document.addEventListener('DOMContentLoaded', function () {
    var ds = document.getElementById('chartDataStore');
    if (ds) initCharts();
});

function initCharts() {
    var chartData = JSON.parse(document.getElementById('chartDataStore').textContent);

    if (chartData.candidatos.length > 0) {
        var labels = [], data = [], colors = [];
        for (var i = 0; i < chartData.candidatos.length; i++) {
            labels.push(chartData.candidatos[i].nombreCandidato);
            data.push(chartData.candidatos[i].totalVotos);
            colors.push(chartData.candidatos[i].color || '#6c757d');
        }
        new Chart(document.getElementById('chartResultados'), {
            type: 'bar',
            data: { labels: labels, datasets: [{ label: 'Votos', data: data, backgroundColor: colors, borderColor: colors, borderWidth: 1 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });

        if (chartData.caserios.length > 0) {
            var paleta = ['#1565c0','#2e7d32','#f9a825','#e65100','#6a1b9a','#00838f','#ad1457','#283593','#4e342e','#558b2f','#ef6c00','#00695c','#c62828','#4527a0','#00897b','#bf360c','#303f9f','#1b5e20','#f57f17','#d84315','#7b1fa2','#00838f','#c51162','#3949ab','#3e2723','#33691e','#ff6f00','#004d40','#b71c1c','#311b92','#00796b','#dd2c00'];
            var cols = [];
            for (var i = 0; i < chartData.caserios.length; i++) cols.push(paleta[i % paleta.length]);
            new Chart(document.getElementById('chartCaserio'), {
                type: 'doughnut',
                data: {
                    labels: chartData.caserios.map(function(f) { return f.nombreCaserio; }),
                    datasets: [{ data: chartData.caserios.map(function(f) { return f.votosEmitidos; }), backgroundColor: cols, borderWidth: 0 }]
                },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } } }
            });
        }
    }
}

function cargarResultadosCaserio(idCaserio, idMesa) {
    var content = document.getElementById('resultadosCaserioContent');
    var mesaContainer = document.getElementById('mesaFilterContainer');

    if (!idCaserio || idCaserio === '0') {
        content.innerHTML = '<div class="alert alert-secondary">Seleccione un caser\u00edo para ver los resultados.</div>';
        mesaContainer.style.display = 'none';
        return;
    }

    cargarMesasCaserio(idCaserio, idMesa);
    cargarResultadosAjax(idCaserio, idMesa);
}

function cargarMesasCaserio(idCaserio, idMesaSeleccionada) {
    var mesaContainer = document.getElementById('mesaFilterContainer');
    var xhrMesas = new XMLHttpRequest();
    xhrMesas.open('GET', 'ResultadosPublicoServlet?action=cargarMesas&idCaserio=' + idCaserio, true);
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
    xhr.open('GET', 'ResultadosPublicoServlet?ajax=1&idCaserio=' + idCaserio + '&idMesa=' + (idMesa || 0), true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            try {
                var data = JSON.parse(xhr.responseText);
                if (data && data.length > 0) {
                    renderResultadosCaserio(content, data);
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
        container.innerHTML = '<div class="alert alert-secondary text-center">Sin votos registrados en este caser\u00edo.</div>';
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
