document.querySelectorAll('.sidebar .nav-link, .navbar-side .nav-link').forEach(function(l) {
    var h = l.getAttribute('href');
    if (h && window.location.pathname.indexOf(h) !== -1) l.classList.add('active');
    if (l.closest('.navbar-side')) l.addEventListener('click', function() {
        var c = document.getElementById('menuColapsable');
        if (c && c.classList.contains('show')) { var bs = bootstrap.Collapse.getOrCreateInstance(c); bs.hide(); }
    });
});

setTimeout(function() {
    var el = document.getElementById('alertMsg') || document.getElementById('mensajeAlert');
    if (el) bootstrap.Alert.getOrCreateInstance(el).close();
}, 5000);

document.addEventListener('DOMContentLoaded', function() {
    var ed = document.getElementById('errorDataStore');
    if (ed) {
        var err = JSON.parse(ed.textContent);
        var eb = document.getElementById('errorModalBody');
        if (eb) {
            eb.innerHTML = '<i class="bi bi-exclamation-triangle text-warning fs-1 mb-3 d-block"></i><p class="mb-0">' + err.html + '</p>';
            bootstrap.Modal.getOrCreateInstance(document.getElementById('errorModal')).show();
        } else {
            var mt = document.getElementById('mensajeModalText');
            if (mt) {
                mt.textContent = err.html;
                bootstrap.Modal.getOrCreateInstance(document.getElementById('mensajeModal')).show();
            }
        }
    }
});
