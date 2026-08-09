<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ page session="true" %>
<%
    String usuarioNombre = (String) session.getAttribute("usuarioNombre");
    String usuarioRol = (String) session.getAttribute("usuarioRol");
    if (usuarioNombre == null) { response.sendRedirect("IniciarSesionServlet"); return; }
%>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SVE CCSPM - Resultados</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <link href="frontend/css/resultados.css" rel="stylesheet">
</head>
<body>
    <aside class="sidebar"><div class="sidebar-brand"><h4><i class="bi bi-flag-fill me-1"></i>SVE CCSPM</h4><small>Sistema de Votaciones</small></div>
        <div class="sidebar-user"><div class="user-avatar"><i class="bi bi-person-fill"></i></div><div class="user-info"><div class="user-name"><%= usuarioNombre %></div><div class="user-role"><%= usuarioRol != null ? usuarioRol : "Administrador" %></div></div></div>
        <nav><ul class="sidebar-nav">
            <li class="nav-label">Principal</li><li class="nav-item"><a href="DashboardServlet" class="nav-link"><i class="bi bi-speedometer2"></i>Dashboard</a></li>
            <li class="nav-label mt-2">Gestión</li>
            <li class="nav-item"><a href="GestionUsuariosServlet" class="nav-link"><i class="bi bi-people"></i>Gestión de Usuarios</a></li>
            <li class="nav-item"><a href="GestionComunerosServlet" class="nav-link"><i class="bi bi-person-check"></i>Gestión de Comuneros</a></li>
            <li class="nav-item"><a href="GestionEleccionesServlet" class="nav-link"><i class="bi bi-calendar-event"></i>Gestión de Elecciones</a></li>
            <li class="nav-item"><a href="GestionPartidosServlet" class="nav-link"><i class="bi bi-flag"></i>Partidos y Candidatos</a></li>
            <li class="nav-item"><a href="GestionCaseriosServlet" class="nav-link"><i class="bi bi-geo-alt"></i>Gestión de Caseríos</a></li>
            <li class="nav-item"><a href="GestionLocalesServlet" class="nav-link"><i class="bi bi-building"></i>Locales de Votación</a></li>
            <li class="nav-item"><a href="GestionMesasServlet" class="nav-link"><i class="bi bi-grid-3x3"></i>Mesas de Sufragio</a></li>
            <li class="nav-item"><a href="GestionMiembrosMesaServlet" class="nav-link"><i class="bi bi-person-badge"></i>Miembros de Mesa</a></li>
            <li class="nav-label mt-2">Reportes</li>
            <li class="nav-item"><a href="ResultadosServlet" class="nav-link active"><i class="bi bi-bar-chart"></i>Resultados</a></li>
            <li class="nav-item"><a href="AuditoriaServlet" class="nav-link"><i class="bi bi-shield-check"></i>Auditoría</a></li>
            <li class="nav-label mt-2">Cuenta</li>
            <li class="nav-item"><a href="CerrarSesionServlet" class="nav-link"><i class="bi bi-box-arrow-right text-danger"></i>Cerrar Sesión</a></li>
        </ul></nav>
    </aside>
    <main class="main-content">
        <div class="topbar"><span class="page-title">Resultados Electorales</span><span>Bienvenido, <strong><%= usuarioNombre %></strong></span></div>
        <div class="content-area">
            <% if (request.getAttribute("error") != null) { %>
            <div class="alert alert-danger alert-dismissible fade show" role="alert"><i class="bi bi-exclamation-triangle-fill me-2"></i>${error}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>
            <% } %>

            <div class="election-banner bg-white p-3 rounded-3 shadow-sm mb-4 d-flex align-items-center justify-content-between flex-wrap gap-2">
                <div><h5 class="fw-bold mb-1" style="color:var(--primary-dark);">${eleccionNombre != null ? eleccionNombre : "Elección General"}</h5>
                <small class="text-muted"><i class="bi bi-calendar3 me-1"></i>${eleccionFechaInicio != null ? eleccionFechaInicio : "N/D"} - ${eleccionFechaFin != null ? eleccionFechaFin : "N/D"}</small></div>
                <div><span class="badge bg-${eleccionEstado == 'ACTIVA' ? 'success' : (eleccionEstado == 'FINALIZADA' ? 'secondary' : 'warning')} fs-6">${eleccionEstado != null ? eleccionEstado : "SIN DATOS"}</span></div>
            </div>

            <div class="row g-3 mb-4">
                <div class="col-md-4"><div class="stat-card-small"><div class="stat-value-small">${totalVotos != null ? totalVotos : 0}</div><div class="stat-label-small">Votos Totales</div></div></div>
                <div class="col-md-4"><div class="stat-card-small"><div class="stat-value-small">${votosBlanco != null ? votosBlanco : 0}</div><div class="stat-label-small">Votos en Blanco</div></div></div>
                <div class="col-md-4"><div class="stat-card-small"><div class="stat-value-small">${porcentajeParticipacion != null ? porcentajeParticipacion : 0}%</div><div class="stat-label-small">Participación</div></div></div>
            </div>

            <div class="row g-3 mb-4">
                <div class="col-lg-8"><div class="chart-card"><h6><i class="bi bi-bar-chart-fill me-2"></i>Votos por Candidato</h6><canvas id="chartCandidatos" height="300"></canvas></div></div>
                <div class="col-lg-4"><div class="chart-card"><h6><i class="bi bi-pie-chart-fill me-2"></i>Votos por Caserío</h6><canvas id="chartCaserios" height="300"></canvas></div></div>
            </div>

            <div class="table-results"><table class="table table-hover mb-0"><thead><tr><th>#</th><th>Candidato</th><th>Partido</th><th>Votos</th><th>%</th><th>Progreso</th></tr></thead><tbody>
            <%
                java.util.List resultadosList = (java.util.List) request.getAttribute("resultados");
                int totalV = (Integer) (request.getAttribute("totalVotos") != null ? request.getAttribute("totalVotos") : 0);
                if (resultadosList != null && !resultadosList.isEmpty()) {
                    int pos = 1;
                    for (Object obj : resultadosList) {
                        Object[] r = (Object[]) obj;
                        String nombre = (String) r[0];
                        String partido = (String) r[1];
                        Number votosNum = (Number) r[2];
                        int votos = votosNum != null ? votosNum.intValue() : 0;
                        String color = r.length > 3 && r[3] != null ? (String) r[3] : "#3949ab";
                        double porcentaje = totalV > 0 ? (votos * 100.0 / totalV) : 0;
            %>
                <tr><td><strong><%= pos++ %></strong></td><td><strong><%= nombre %></strong></td><td><span class="badge" style="background:<%= color %>;"><%= partido %></span></td><td><strong><%= votos %></strong></td><td><%= String.format("%.1f", porcentaje) %>%</td><td><div class="progress progress-thin"><div class="progress-bar" style="width:<%= porcentaje %>%; background:<%= color %>;"></div></div></td></tr>
            <% } } else { %>
                <tr><td colspan="6" class="text-center py-4 text-muted"><i class="bi bi-bar-chart fs-3 d-block mb-2"></i>Aún no hay resultados disponibles.</td></tr>
            <% } %>
            </tbody></table></div>
        </div>
        <div class="footer"><p class="mb-0">&copy; 2026 CCSPM - Comunidad Campesina San Pedro de Mórrope. Todos los derechos reservados.</p></div>
    </main>

    <script id="chartDataStore" type="application/json">{
        "candidatosLabels": [
            <% if (resultadosList != null) { for (int i = 0; i < resultadosList.size(); i++) { Object[] r = (Object[]) resultadosList.get(i); String nombre = (String) r[0]; if (i > 0) out.print(","); %>"<%= nombre.replace("'", "\\'") %>"<% } } %>
        ],
        "candidatosData": [
            <% if (resultadosList != null) { for (int i = 0; i < resultadosList.size(); i++) { Object[] r = (Object[]) resultadosList.get(i); Number votosNum = (Number) r[2]; int votos = votosNum != null ? votosNum.intValue() : 0; if (i > 0) out.print(","); %><%= votos %><% } } %>
        ],
        "candidatosColors": [
            <% if (resultadosList != null) { for (int i = 0; i < resultadosList.size(); i++) { Object[] r = (Object[]) resultadosList.get(i); String color = r.length > 3 && r[3] != null ? (String) r[3] : "#3949ab"; if (i > 0) out.print(","); %>"<%= color %>"<% } } %>
        ],
        "caseriosLabels": [
            <% java.util.List caseriosResultados = (java.util.List) request.getAttribute("resultadosCaserios"); if (caseriosResultados != null) { for (int i = 0; i < caseriosResultados.size(); i++) { Object[] r = (Object[]) caseriosResultados.get(i); if (i > 0) out.print(","); %>"<%= ((String) r[0]) %>"<% } } %>
        ],
        "caseriosData": [
            <% if (caseriosResultados != null) { for (int i = 0; i < caseriosResultados.size(); i++) { Object[] r = (Object[]) caseriosResultados.get(i); if (i > 0) out.print(","); %><%= ((Number) r[1]).intValue() %><% } } %>
        ]
    }</script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="frontend/js/resultados.js"></script>
</body>
</html>
