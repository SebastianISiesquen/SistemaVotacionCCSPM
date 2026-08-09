<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ page session="true" %>
<%@ page import="dto.CandidatoDTO, java.util.List" %>
<%
    String usuarioNombre = (String) session.getAttribute("usuarioNombre");
    String usuarioRol = (String) session.getAttribute("usuarioRol");
    if (usuarioNombre == null) { response.sendRedirect("IniciarSesionServlet"); return; }
    List<CandidatoDTO> candidatos = (List<CandidatoDTO>) request.getAttribute("candidatos");
%>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SVE CCSPM - Candidatos</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
    <link href="frontend/css/admin.css" rel="stylesheet">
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
            <li class="nav-item"><a href="ResultadosServlet" class="nav-link"><i class="bi bi-bar-chart"></i>Resultados</a></li>
            <li class="nav-item"><a href="AuditoriaServlet" class="nav-link"><i class="bi bi-shield-check"></i>Auditoría</a></li>
            <li class="nav-label mt-2">Cuenta</li>
            <li class="nav-item"><a href="CerrarSesionServlet" class="nav-link"><i class="bi bi-box-arrow-right text-danger"></i>Cerrar Sesión</a></li>
        </ul></nav>
    </aside>
    <main class="main-content">
        <div class="topbar"><span class="page-title">Candidatos</span><span>Bienvenido, <strong><%= usuarioNombre %></strong></span></div>
        <div class="content-area">
            <% if (request.getAttribute("mensaje") != null) {
                String alertClass = "alert-success"; String iconClass = "bi-check-circle-fill";
                String msg = (String) request.getAttribute("mensaje");
                if (msg.toLowerCase().contains("desactivado") || msg.toLowerCase().contains("eliminado")) {
                    alertClass = "alert-danger"; iconClass = "bi-trash";
                }
            %>
            <div class="alert <%= alertClass %> alert-dismissible fade show" role="alert" id="alertMsg">
                <i class="bi <%= iconClass %> me-2"></i>${mensaje}<button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
            <% } %>
            <% if (request.getAttribute("error") != null) { %>
            <div class="alert alert-danger alert-dismissible fade show" role="alert"><i class="bi bi-exclamation-triangle-fill me-2"></i>${error}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>
            <% } %>
            <div class="card-custom mb-4"><div class="card-body"><div class="d-flex justify-content-between align-items-center"><h6 class="fw-bold mb-0">Listado de Candidatos</h6>
                <div><a href="GestionPartidosServlet" class="btn btn-outline-primary-custom me-2"><i class="bi bi-flag me-1"></i>Ver Partidos</a>
                <button class="btn btn-primary-custom" data-bs-toggle="modal" data-bs-target="#modalCandidato" onclick="limpiarForm()"><i class="bi bi-plus-circle me-1"></i>Nuevo Candidato</button></div>
            </div></div></div>
            <div class="card-custom"><div class="table-responsive"><table class="table table-custom table-hover mb-0"><thead><tr><th>Nombres</th><th>Partido</th><th>Cargo</th><th>Activo</th><th class="text-center">Acciones</th></tr></thead><tbody>
            <% if (candidatos != null && !candidatos.isEmpty()) { for (CandidatoDTO c : candidatos) { %>
            <tr>
                <td><strong><%= c.getNombres() %> <%= c.getApellidos() != null ? c.getApellidos() : "" %></strong></td>
                <td><span class="badge" style="background:<%= c.getColorPartido() != null ? c.getColorPartido() : "#6c757d" %>; color:#fff;"><%= c.getNombrePartido() != null ? c.getNombrePartido() : "-" %></span></td>
                <td><%= c.getCargo() != null ? c.getCargo() : "-" %></td>
                <td><span class="badge-status bg-<%= c.isActivo() ? "success" : "danger" %>"><%= c.isActivo() ? "Activo" : "Inactivo" %></span></td>
                <td class="text-center">
                    <button class="btn btn-sm btn-outline-primary-custom me-1" title="Editar" onclick="editarCandidato(<%= c.getIdCandidato() %>, '<%= c.getNombres() %>', '<%= c.getApellidos() != null ? c.getApellidos() : "" %>', '<%= c.getCargo() != null ? c.getCargo() : "" %>', '<%= c.getIntegrantes() != null ? c.getIntegrantes() : "" %>', <%= c.getIdPartido() %>)"><i class="bi bi-pencil"></i></button>
                    <% if (c.isActivo()) { %><a href="GestionCandidatosServlet?action=desactivar&id=<%= c.getIdCandidato() %>" class="btn btn-sm btn-outline-warning" title="Desactivar"><i class="bi bi-toggle-on"></i></a>
                    <% } else { %><a href="GestionCandidatosServlet?action=activar&id=<%= c.getIdCandidato() %>" class="btn btn-sm btn-outline-success" title="Activar"><i class="bi bi-toggle-off"></i></a><% } %>
                </td>
            </tr>
            <% } } else { %>
            <tr><td colspan="5" class="text-center py-4 text-muted"><i class="bi bi-person-badge fs-3 d-block mb-2"></i>No se encontraron candidatos.</td></tr>
            <% } %>
            </tbody></table></div></div>
        </div>
        <div class="footer"><p class="mb-0">&copy; 2026 CCSPM - Comunidad Campesina San Pedro de Mórrope. Todos los derechos reservados.</p></div>
    </main>

    <div class="modal fade" id="modalCandidato" tabindex="-1"><div class="modal-dialog"><div class="modal-content">
        <div class="modal-header" style="background: linear-gradient(135deg, var(--primary-dark), var(--primary)); color: #fff;"><h5 class="modal-title" id="modalCandidatoLabel"><i class="bi bi-person-plus me-2"></i>Nuevo Candidato</h5><button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button></div>
        <form action="GestionCandidatosServlet" method="post">
            <input type="hidden" name="action" id="formAction" value="nuevo">
            <input type="hidden" name="id" id="candidatoId">
            <div class="modal-body"><div class="row g-3">
                <div class="col-md-6"><label class="form-label fw-semibold">Nombres <span class="text-danger">*</span></label><input type="text" class="form-control" id="nombres" name="nombres" required></div>
                <div class="col-md-6"><label class="form-label fw-semibold">Apellidos</label><input type="text" class="form-control" id="apellidos" name="apellidos"></div>
                <div class="col-md-6"><label class="form-label fw-semibold">Cargo <span class="text-danger">*</span></label><input type="text" class="form-control" id="cargo" name="cargo" required></div>
                <div class="col-md-6"><label class="form-label fw-semibold">ID Partido <span class="text-danger">*</span></label><input type="number" class="form-control" id="idPartido" name="idPartido" required></div>
                <div class="col-md-12"><label class="form-label fw-semibold">Integrantes</label><textarea class="form-control" id="integrantes" name="integrantes" rows="2"></textarea></div>
            </div></div>
            <div class="modal-footer"><button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button><button type="submit" class="btn btn-primary-custom"><i class="bi bi-check-circle me-1"></i><span id="btnSubmitText">Guardar</span></button></div>
        </form>
    </div></div></div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="frontend/js/gestion-candidatos.js"></script>
</body>
</html>
