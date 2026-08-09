SISTEMA DE VOTACIONES ELECTRONICAS - CCSPM
Comunidad Campesina San Pedro de Morrope
Version 1.0

1. DESCRIPCION GENERAL


El Sistema de Votaciones Electronicas (SVE) para la Comunidad Campesina San
Pedro de Morrope (CCSPM) es una plataforma integral que automatiza el proceso
electoral de la comunidad. Permite la gestion de comuneros, caserios, locales
de votacion, mesas de sufragio, partidos politicos, candidatos, y la emision
de votos de forma segura y transparente.

La aplicacion sigue una arquitectura de dos capas: un frontend web construido
con Jakarta EE (Java Servlets y JSP) que se comunica mediante una API REST
con un backend en Python Flask alojado en PythonAnywhere, el cual a su vez
interactua con una base de datos MySQL.


2. ARQUITECTURA DEL SISTEMA


El sistema esta compuesto por dos componentes principales:

Componente Web (Frontend)
  - Construido con Java 17 y Jakarta EE 10 (Servlet 6.0)
  - Desplegado en Apache Tomcat 10.1.x
  - Las paginas son JSP con Bootstrap 5.3 para la interfaz de usuario
  - Los graficos se renderizan con Chart.js
  - Las peticiones AJAX se realizan con XMLHttpRequest nativo
  - Todo el codigo JavaScript y CSS reside en archivos externos dentro del
    directorio frontend/js/ y frontend/css/
  - Los servlets actuan como controladores que procesan las solicitudes HTTP
    y delegan la logica de negocio a la capa de servicios

Componente API (Backend)
  - Construido con Python 3.x y Flask
  - Alojado en PythonAnywhere
  - Expone una API REST que recibe y responde en formato JSON
  - Se conecta a una base de datos MySQL para todas las operaciones CRUD
  - Implementa autenticacion mediante tokens JWT
  - Todas las operaciones sensibles quedan registradas en la tabla de
    auditoria con timestamp en la zona horaria de America/Lima

Flujo de Comunicacion
  El navegador del usuario realiza solicitudes HTTP a los servlets Java.
  Los servlets invocan metodos de la capa de servicios (servicio/), la cual
  utiliza la clase ApiCliente para hacer peticiones HTTP a la API REST de
  PythonAnywhere. La API procesa la logica de negocio, accede a MySQL, y
  devuelve una respuesta JSON que viaja de vuelta al servlet y finalmente
  se renderiza en el JSP correspondiente.


3. TECNOLOGIAS UTILIZADAS


Lado del Servidor (Java - Tomcat)
  - Lenguaje: Java 17
  - Plataforma: Jakarta EE 10 (Servlet 6.0)
  - Contenedor de Servlets: Apache Tomcat 10.1.x
  - Sistema de construccion: Apache Ant (NetBeans)
  - Dependencias: Gson 2.11.0 (serializacion/deserializacion JSON)
  - JSPs con scriplets y JSTL para vistas dinamicas

Lado del Cliente (Navegador)
  - Bootstrap 5.3.3 (CSS y componentes JS)
  - Bootstrap Icons 1.11.3
  - Chart.js 4.4.4 (graficos de barras y dona)
  - JavaScript vanilla (ES5/ES6) sin frameworks externos

Lado del Backend (API - PythonAnywhere)
  - Lenguaje: Python 3.x
  - Framework: Flask
  - Base de datos: MySQL (MySQL Connector)
  - Manejo de zonas horarias: zoneinfo.ZoneInfo('America/Lima')
  - Autenticacion: Tokens JWT


4. ESTRUCTURA DEL PROYECTO

CCSPMSVWEB_PAF/
    
            
    CCSPMSVWEB_PAF/       Objetos de transferencia de datos.
    src/java/             12 clases que modelan las entidades del dominio:
    dto/                  AuditoriaDTO, CandidatoDTO, CaserioDTO, ComuneroDTO,
                          EleccionDTO, LocalVotacionDTO, MesaSufragioDTO,
                          MiembroMesaDTO, PartidoDTO, RespuestaApiDTO,
                          RolDTO, UsuarioDTO

    
    servicio/             Capa de servicios y logica de negocio.
                          15 clases que abstraen las llamadas a la API REST:
                          ApiCliente (cliente HTTP generico), AuditoriaServicio,
                          AutenticacionServicio, CandidatoServicio,
                          CaserioServicio, ComuneroServicio,
                          DashboardServicio, EleccionServicio,
                          LocalVotacionServicio, MesaSufragioServicio,
                          MiembroMesaServicio, PartidoServicio,
                          ResultadoServicio, UsuarioServicio,
                          VotacionServicio

    servlet/              Controladores que manejan las peticiones HTTP.
                          25 servlets que procesan formularios, generan
                          respuestas JSON o redirigen a JSPs:
                          IniciarSesionServlet, CerrarSesionServlet,
                          DashboardServlet, VotacionServlet,
                          EmitirVotoServlet, ResultadosServlet,
                          ResultadosPublicoServlet, GestionUsuariosServlet,
                          GestionComunerosServlet, GestionEleccionesServlet,
                          GestionPartidosServlet, GestionCandidatosServlet,
                          GestionPartidosCandidatosServlet,
                          GestionCaseriosServlet, GestionLocalesServlet,
                          GestionMesasServlet,
                          GestionMiembrosMesaServlet,
                          GestionResultadosServlet, AuditoriaServlet,
                          ModuloServlet, FiltroSesion,
                          ExportarComunerosServlet,
                          ExportarMiembrosMesaServlet,
                          ExportarResultadosGeneralServlet,
                          ExportarResultadosCandidatoServlet,
                          ExportarResultadosCaserioServletx

    web/                    Contenido web servido directamente.
    index.html            Pagina de inicio (landing page) con enlaces a
                          administracion, votacion y resultados publicos
    META-INF/
      context.xml         Configuracion del contexto de Tomcat
    WEB-INF/
      web.xml             Descriptor de despliegue Jakarta EE 6.0
      lib/
        gson-2.11.0.jar   Unica dependencia Java externa
    paginas/              18 archivos JSP con las vistas del sistema
    frontend/
      css/                7 archivos CSS con los estilos del sistema
      js/                 16 archivos JavaScript con la logica del cliente
    include/
      menu.jsp            Componente de navegacion compartido
    imagenes/
      ccspm.png           Imagen de fondo de la landing page
                        







  

5. MODULOS DEL SISTEMA


5.1 Autenticacion y Sesion
  El ingreso al sistema se realiza mediante el formulario de inicio de sesion
  (login.jsp). Las credenciales se validan contra la API REST y se almacena
  un token JWT en la sesion HTTP. El filtro FiltroSesion protege todas las
  rutas del panel de administracion redirigiendo al login si no hay sesion
  activa. El cierre de sesion invalida la sesion y elimina el token.

5.2 Dashboard
  Muestra un resumen electoral con tarjetas de indicadores clave: total de
  comuneros, comuneros activos, total de caserios, mesas, locales, usuarios,
  votos emitidos, votos en blanco, eleccion activa y porcentaje de
  participacion. Incluye dos graficos: un grafico de barras con los votos
  por candidato y un grafico de dona con los votos por caserio.

5.3 Gestion de Usuarios
  CRUD completo de usuarios del sistema. Cada usuario tiene un rol (1:
  Administrador, 2: Operador, 3: Consultor) y permisos modulares asociados.
  Incluye validacion de DNI (8 digitos), telefono (9 digitos) y contrasena
  (minimo 6 caracteres). Los campos se preservan al cambiar el estado del
  usuario (fix del bug de borrado de datos).

5.4 Gestion de Comuneros
  CRUD del padron electoral de la comunidad. Los comuneros se registran con
  DNI, nombres, apellidos, fecha de nacimiento, direccion, telefono, caserio
  de residencia, mesa de sufragio asignada y clave de votacion (6 digitos).
  Incluye validacion de mayoria de edad (18+ anos), filtrado por caserio,
  exportacion a PDF, y funciones de reset/activacion masiva del padron.

5.5 Gestion de Elecciones
  Configuracion de procesos electorales con nombre, descripcion, fechas de
  inicio y cierre de inscripciones, fecha de votacion, y horarios en formato
  de 12 horas. Los estados posibles son: PROXIMA, INSCRIPCIONES_ABIERTAS,
  EN_VOTACION y FINALIZADA. La transicion de estados se recalcula
  automaticamente cada 30 segundos en el cliente segun la fecha y hora
  actual.

5.6 Gestion de Caserios, Locales y Mesas
  Gestion jerarquica de la estructura electoral: los caserios contienen
  locales de votacion, y los locales contienen mesas de sufragio. Cada nivel
  valida nombres unicos y muestra el estado (activo/inactivo). Las mesas
  generan codigos automaticos basados en numero de votantes. La seleccion de
  local en mesas filtra por caserio mediante datos JSON embebidos.

5.7 Gestion de Miembros de Mesa
  Asignacion aleatoria de presidente, secretario y vocal para cada mesa de
  sufragio a partir de los comuneros disponibles en el caserio. Incluye
  exportacion a PDF de los miembros asignados.

5.8 Gestion de Partidos y Candidatos
  Registro de partidos politicos con nombre, ideologia, color hexadecimal y
  propuestas. Registro de candidatos con nombres, apellidos, cargo, foto y
  detalle de integrantes. Los candidatos se asocian a un partido y a una
  eleccion especifica. Incluye previsualizacion de imagen antes de subir.

5.9 Votacion
  Interfaz de votacion publica donde el comunero ingresa su DNI y clave de
  votacion, selecciona un candidato (o vota en blanco), y confirma su voto.
  El sistema valida que el comunero este registrado, habilitado y no haya
  votado previamente. Una vez emitido el voto, se muestra una confirmacion
  y se impide votar de nuevo.

5.10 Resultados
  Dos modalidades de visualizacion: un modulo administrativo con dashboard
  de resultados y filtros por caserio y mesa, y un modulo publico accesible
  desde la landing page sin autenticacion. Ambos modulos muestran graficos
  de barras por candidato y de dona por caserio, ademas de tablas con
  totales, porcentajes y barras de progreso.

5.11 Auditoria
  Registro detallado de todas las acciones del sistema: inicios y cierres
  de sesion, operaciones CRUD sobre cualquier entidad, cambios de estado,
  exportaciones, y cualquier modificacion de datos. Cada entrada incluye el
  ID del usuario, el tipo de evento, una descripcion detallada con nombres
  completos de las entidades afectadas, y la fecha/hora con zona horaria de
  Peru (America/Lima). La tabla soporta paginacion y ordenacion.


6. MODELO DE DATOS


La base de datos MySQL contiene las siguientes tablas principales:

  rol                   Roles del sistema (Super_Administrador, Administrador, Registrador_Caserio)
  usuario               Usuarios del sistema con credenciales y rol
  modulo                Modulos del sistema asociados a roles
  eleccion              Procesos electorales con fechas y horarios
  caserio               Caserios de la comunidad
  local_votacion        Locales de votacion dentro de cada caserio
  mesa_sufragio         Mesas de votacion dentro de cada local
  comunero              Padron electoral con datos personales
  miembro_mesa          Miembros asignados a cada mesa
  partido               Partidos politicos registrados
  candidato             Candidatos asociados a partidos y elecciones
  voto                  Registro de votos emitidos
  auditoria             Bitacora de todas las operaciones del sistema

7. SEGURIDAD


  Autenticacion: Las credenciales se envian mediante POST a la API REST,
  que valida el usuario y contrasena y devuelve un token JWT.

  Autorizacion: Cada servlet verifica la sesion activa mediante el filtro
  FiltroSesion. Los modulos disponibles se controlan segun el rol del
  usuario (Administrador, Operador o Consultor).

  Proteccion de rutas: El filtro de sesion intercepta todas las peticiones
  a /paginas/* y redirige al login si no hay sesion valida.

  SSL: La comunicacion entre el frontend y la API de PythonAnywhere se
  realiza sobre HTTPS. El ApiCliente ignora certificados SSL
  autofirmados para entornos de desarrollo (confianza en todos los
  certificados).

  Auditoria: Cada accion de escritura queda registrada en la tabla de
  auditoria con identidad del usuario, descripcion de la accion, y
  timestamp inmutable.


8. REQUISITOS DEL SISTEMA

Para ejecutar el proyecto en entorno local:

  Java Development Kit 17 o superior
  Apache Tomcat 10.1.x (o cualquier contenedor Jakarta EE 10)
  Apache Ant (para compilar desde NetBeans o linea de comandos)
  Navegador web moderno (Chrome, Firefox, Edge)
  Conexion a Internet (para acceder a la API remota y CDNs)

Para el despliegue en produccion:

  Docker (para construir la imagen del contenedor)
  Cuenta en Render, Railway o cualquier servicio que soporte Docker
  Cuenta en PythonAnywhere (o similar) para el backend API
  Base de datos MySQL (gratuita en Aiven, Clever Cloud, etc.)


9. CONFIGURACION Y DESPLIEGUE


9.1 Entorno Local (NetBeans + Tomcat)

  1. Abrir el proyecto en NetBeans (File > Open Project).
  2. Configurar el servidor Tomcat 10.1 en NetBeans.
  3. La variable de entorno API_BASE_URL apunta por defecto a
     https://inosies.pythonanywhere.com.
  4. Hacer clic derecho sobre el proyecto y seleccionar "Clean and Build".
  5. Hacer clic derecho y seleccionar "Run".
  6. La aplicacion estara disponible en http://localhost:8080/CCSPMSVWEB_PAF.

9.2 Despliegue en Render (Produccion)

  1. Subir el proyecto a un repositorio de GitHub.
  2. Crear un Web Service en Render conectando el repositorio.
  3. Render detecta automaticamente el Dockerfile.
  4. Configurar la variable de entorno API_BASE_URL en el dashboard de
     Render apuntando a la URL del backend Flask.
  5. Render construye la imagen Docker, compila el proyecto con JDK 17,
     y despliega en Tomcat 10.1.
  6. La aplicacion queda disponible en la URL proporcionada por Render.

9.3 Despliegue con Docker (Manual)

  docker build -t ccspm-votaciones .
  docker run -p 8080:8080 -e API_BASE_URL=https://tu-api.com ccspm-votaciones

  Luego la aplicacion estara en http://localhost:8080.


10. VARIABLES DE ENTORNO


  API_BASE_URL
    URL base de la API REST de PythonAnywhere.
    Valor por defecto: https://inosies.pythonanywhere.com
    Esta variable se lee en tiempo de ejecucion desde ApiCliente.java y
    puede sobrescribirse en el entorno de despliegue (Render, Railway,
    Docker, etc.).


11. NOTAS TECNICAS ADICIONALES


  - El proyecto usa Jakarta EE 10 (jakarta.*), no javax.*. Requiere
    Tomcat 10.x o superior. No funciona en Tomcat 9.x.

  - Todo el JavaScript y CSS fue extraido de los JSPs hacia archivos
    independientes en frontend/js y frontend/css. Las paginas con
    expresiones dinamicas del servidor usan bloques
    <script type="application/json"> como almacen de datos intermedio.

  - Los timestamps de auditoria usan la zona horaria de Peru
    (America/Lima) mediante la libreria estandar zoneinfo de Python,
    no la funcion NOW() del servidor MySQL.

  - Los mensajes de notificacion se auto-descartan a los 5 segundos
    mediante JavaScript nativo (bootstrap.Alert).

  - Los mensajes de error por nombre duplicado se muestran en un modal
    centrado, no en una alerta de Bootstrap.

  - La API REST incluye endpoints especificos para la generacion de
    reportes PDF en los modulos de comuneros, miembros de mesa y
    resultados.


12. LICENCIA


Proyecto desarrollado para la Comunidad Campesina San Pedro de Morrope.
Todos los derechos reservados.
