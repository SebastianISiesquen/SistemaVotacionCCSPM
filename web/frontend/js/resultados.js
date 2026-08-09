document.addEventListener('DOMContentLoaded', function () {
    var chartData = JSON.parse(document.getElementById('chartDataStore').textContent);

    var ctx1 = document.getElementById('chartCandidatos');
    if (ctx1) {
        new Chart(ctx1.getContext('2d'), {
            type: 'bar',
            data: {
                labels: chartData.candidatosLabels,
                datasets: [{
                    label: 'Votos',
                    data: chartData.candidatosData,
                    backgroundColor: chartData.candidatosColors,
                    borderRadius: 8,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, ticks: { stepSize: 1, callback: function(v) { return Math.floor(v); } } } }
            }
        });
    }

    var ctx2 = document.getElementById('chartCaserios');
    if (ctx2 && chartData.caseriosLabels.length > 0) {
        new Chart(ctx2.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: chartData.caseriosLabels.length > 0 ? chartData.caseriosLabels : ['Sin datos'],
                datasets: [{
                    data: chartData.caseriosData.length > 0 ? chartData.caseriosData : [1],
                    backgroundColor: ['#3949ab','#43a047','#fb8c00','#e53935','#8e24aa','#00acc1','#6d4c41','#546e7a','#c0ca33','#f4511e'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 12, padding: 10, font: { size: 10 } } }
                }
            }
        });
    }
});
