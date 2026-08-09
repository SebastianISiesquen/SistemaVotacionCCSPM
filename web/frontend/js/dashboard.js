document.addEventListener('DOMContentLoaded', function () {
    var chartData = JSON.parse(document.getElementById('chartDataStore').textContent);

    var ctx1 = document.getElementById('graficoVotos');
    if (ctx1 && chartData.candidatosLabels.length > 0) {
        new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: chartData.candidatosLabels,
                datasets: [{
                    label: 'Votos',
                    data: chartData.candidatosData,
                    backgroundColor: chartData.candidatosColors.length > 0 ? chartData.candidatosColors : ['#3949ab','#43a047','#f57c00','#00acc1','#e53935','#8e24aa','#6d4c41'],
                    borderColor: chartData.candidatosColors.length > 0 ? chartData.candidatosColors : ['#3949ab','#43a047','#f57c00','#00acc1','#e53935','#8e24aa','#6d4c41'],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    }

    var ctx2 = document.getElementById('graficoParticipacion');
    if (ctx2 && chartData.caseriosLabels.length > 0) {
        new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: chartData.caseriosLabels,
                datasets: [{
                    data: chartData.caseriosData,
                    backgroundColor: chartData.caseriosColors,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
                }
            }
        });
    } else if (ctx2) {
        ctx2.parentNode.innerHTML = '<div class="alert alert-secondary text-center">No hay votos registrados en ning\u00fan caser\u00edo.</div>';
    }
});
