function cambiarPagina(valor) {
    var url = new URL(window.location.href);
    url.searchParams.set('por_pagina', valor);
    url.searchParams.set('page', '1');
    window.location.href = url.toString();
}
