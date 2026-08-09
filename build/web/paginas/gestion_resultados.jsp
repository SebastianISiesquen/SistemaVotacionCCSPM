<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="java.util.*"%>
<%@page import="dto.CaserioDTO"%>
<%@page import="java.text.SimpleDateFormat"%>
<%@page import="java.util.Date"%>
<%@page import="com.google.gson.Gson"%>
<%
    String nombreUsuario = (String) session.getAttribute("nombreUsuario");
    String rol = (String) session.getAttribute("rol");
    if (nombreUsuario == null) { response.sendRedirect("IniciarSesionServlet"); return; }
    Map<String, Object> eleccion = (Map<String, Object>) request.getAttribute("eleccion");
    Object candidatosObj = request.getAttribute("candidatos");
    Object caseriosVotosObj = request.getAttribute("caseriosVotos");
    List<CaserioDTO> caserios = (List<CaserioDTO>) request.getAttribute("caserios");
    String error = (String) request.getAttribute("error");
    if (caserios == null) caserios = new ArrayList<>();
    SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy");
    String fechaHoy = sdf.format(new Date());
    Gson gson = new Gson();
%>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Resultados - SVE CCSPM</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
    <link href="frontend/css/admin.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js"></script>
</head>
<body>
    <jsp:include page="include/menu.jsp" />
    <div class="main-content">
        <div class="d-flex justify-content-between align-items-start mb-3">
            <div>
                <h4 class="fw-bold mb-0" style="color:#1a237e">Resultados Electorales</h4>
                <small class="text-muted">
                    <i class="bi bi-person-circle me-1"></i><%= nombreUsuario %> (<%= rol %>)
                    <span class="ms-2"><i class="bi bi-calendar3 me-1"></i><%= fechaHoy %></span>
                </small>
            </div>
        </div>

        <% if (error != null) { %>
        <div class="alert alert-danger"><i class="bi bi-exclamation-triangle me-2"></i><%= error %></div>
        <% } else if (eleccion == null) { %>
        <div class="alert alert-warning"><i class="bi bi-exclamation-triangle me-2"></i>No existe elecci&oacute;n activa o finalizada para mostrar resultados.</div>
        <% } else { %>
        <%
            int totalVotos = ((Number) eleccion.get("totalVotos")).intValue();
            int votosBlanco = ((Number) eleccion.get("votosBlanco")).intValue();
            int totalHabilitados = ((Number) eleccion.get("totalHabilitados")).intValue();
            double participacion = ((Number) eleccion.get("porcentajeParticipacion")).doubleValue();
        %>

        <div class="text-center mb-4">
            <div><strong>Estado:</strong> <%= eleccion.get("estado") %></div>
        </div>

        <div class="row justify-content-center mb-4">
            <div class="col-lg-10 col-xl-8">
                <div class="row g-3">
                    <div class="col-md-4">
                        <div class="card text-center p-3 bg-light">
                            <div class="stat-value"><%= ((Number) eleccion.get("totalVotos")).intValue() %></div>
                            <div class="stat-label">Total votos</div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card text-center p-3 bg-light">
                            <div class="stat-value text-warning"><%= ((Number) eleccion.get("votosBlanco")).intValue() %></div>
                            <div class="stat-label">Votos blancos</div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card text-center p-3 bg-light">
                            <div class="stat-value"><%= String.format("%.1f", eleccion.get("porcentajeParticipacion")) %>%</div>
                            <div class="stat-label">Participaci&oacute;n</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <% if (candidatosObj != null) { %>
        <%
            String candidatosJson = gson.toJson(candidatosObj);
            List<Map<String, Object>> candidatos = gson.fromJson(candidatosJson, List.class);
        %>
        <div class="row justify-content-center">
            <div class="col-lg-10 col-xl-8 mb-4">
                <div class="card">
                    <div class="card-header">
                        Resultados por Candidato
                        <a class="btn btn-danger btn-sm float-end" href="ExportarResultadosCandidatoServlet" target="_blank">
                            <i class="bi bi-filetype-pdf me-1"></i>Exportar PDF
                        </a>
                    </div>
                    <div class="card-body">
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead><tr><th>Candidato</th><th>Partido</th><th>Votos</th><th>%</th></tr></thead>
                                <tbody>
                                    <% for (Map<String, Object> f : candidatos) {
                                        int votos = ((Number) f.get("totalVotos")).intValue();
                                        double pct = ((Number) f.get("porcentaje")).doubleValue();
                                        String color = f.get("color") != null ? (String) f.get("color") : "#3949ab";
                                    %>
                                    <tr>
                                        <td><strong><%= f.get("nombreCandidato") %></strong></td>
                                        <td><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:<%= color %>;margin-right:4px;vertical-align:middle"></span><%= f.get("nombrePartido") != null ? f.get("nombrePartido") : "" %></td>
                                        <td><%= votos %></td>
                                        <td><%= String.format("%.1f", pct) %>%</td>
                                    </tr>
                                    <% } %>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-lg-10 col-xl-8 mb-4">
                <div class="card">
                    <div class="card-header">Gr&aacute;fico</div>
                    <div class="card-body">
                        <canvas id="chartResultados" class="w-100" style="max-height:300px;min-height:200px"></canvas>
                    </div>
                </div>
            </div>
        </div>

        <% if (caseriosVotosObj != null) { %>
        <%
            String caseriosVotosJson = gson.toJson(caseriosVotosObj);
            List<Map<String, Object>> caseriosVotos = gson.fromJson(caseriosVotosJson, List.class);
        %>
        <div class="row justify-content-center">
            <div class="col-lg-10 col-xl-8 mb-4">
                <div class="card">
                    <div class="card-header">Votos por Caser&iacute;o</div>
                    <div class="card-body text-center">
                        <canvas id="chartCaserio" class="w-100" style="max-width:400px;max-height:400px;min-height:250px;margin:0 auto"></canvas>
                    </div>
                </div>
            </div>
        </div>
        <% } %>

        <div class="row justify-content-center">
            <div class="col-lg-10 col-xl-8 mb-4">
                <div class="card" id="resultadosCaserioCard">
                    <div class="card-header">
                        Resultados por Caser&iacute;o
                        <div class="float-end">
                            <a class="btn btn-danger btn-sm me-1" href="ExportarResultadosGeneralServlet" target="_blank"><i class="bi bi-filetype-pdf me-1"></i>Exportar resultado general</a>
                            <a class="btn btn-danger btn-sm" href="ExportarResultadosCaserioServlet?idCaserio=0" target="_blank" id="btnExportCaserio"><i class="bi bi-filetype-pdf me-1"></i>Exportar resultado por caser&iacute;o PDF</a>
                        </div>
                    </div>
                    <div class="card-body">
                        <form class="row g-2 mb-3" onsubmit="return false">
                            <div class="col-md-6">
                                <select class="form-select" name="idCaserio" onchange="cargarResultadosCaserio(this.value, '0')">
                                    <option value="0">-- Seleccione caser&iacute;o --</option>
                                    <% for (CaserioDTO cs : caserios) { %>
                                    <option value="<%= cs.getIdCaserio() %>"><%= cs.getNombreCaserio() %></option>
                                    <% } %>
                                </select>
                            </div>
                            <div class="col-md-4" id="mesaFilterContainer" style="display:none">
                                <select class="form-select" name="idMesa" onchange="cargarResultadosCaserio(document.querySelector('select[name=idCaserio]').value, this.value)">
                                    <option value="0">-- Todas las mesas --</option>
                                </select>
                            </div>
                        </form>
                        <div id="resultadosCaserioContent">
                            <div class="alert alert-secondary">Seleccione un caser&iacute;o para ver los resultados.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <% } %>

        <footer class="mt-4">
            <p class="mb-0">&copy; 2026 CCSPM - Comunidad Campesina San Pedro de M&oacute;rrope. Todos los derechos reservados.</p>
        </footer>
    </div>
    <% } %>

    <script id="chartDataStore" type="application/json">{
        "candidatos": <%= candidatosObj != null ? gson.toJson(candidatosObj) : "[]" %>,
        "caserios": <% if (caseriosVotosObj != null) {
            String _cvJson = gson.toJson(caseriosVotosObj);
            List<Map<String, Object>> _cvList = gson.fromJson(_cvJson, List.class);
            List<Map<String, Object>> _cvConVotos = new java.util.ArrayList<>();
            for (Map<String, Object> _f : _cvList) {
                int _votos = ((Number) _f.get("votosEmitidos")).intValue();
                if (_votos > 0) _cvConVotos.add(_f);
            }
            out.print(gson.toJson(_cvConVotos));
        } else { out.print("[]"); } %>,
        "coloresCaserio": [
            <% if (caseriosVotosObj != null) {
                String[] _paleta = {"#1565c0","#2e7d32","#f9a825","#e65100","#6a1b9a","#00838f","#ad1457","#283593","#4e342e","#558b2f","#ef6c00","#00695c","#c62828","#4527a0","#00897b","#bf360c","#303f9f","#1b5e20","#f57f17","#d84315","#7b1fa2","#00838f","#c51162","#3949ab","#3e2723","#33691e","#ff6f00","#004d40","#b71c1c","#311b92","#00796b","#dd2c00"};
                String _cvJson2 = gson.toJson(caseriosVotosObj);
                List<Map<String, Object>> _cvList2 = gson.fromJson(_cvJson2, List.class);
                java.util.List<String> _colores = new java.util.ArrayList<>();
                int _idx = 0;
                for (Map<String, Object> _f : _cvList2) {
                    int _votos = ((Number) _f.get("votosEmitidos")).intValue();
                    if (_votos > 0) {
                        _colores.add("\"" + _paleta[_idx % _paleta.length] + "\"");
                        _idx++;
                    }
                }
                out.print(String.join(",", _colores));
            } %>
        ]
    }</script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="frontend/js/gestion-resultados.js"></script>
</body>
</html>
