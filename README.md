
Weather Travel Widget - Angular Project
Este proyecto es una aplicación web moderna para la visualización del clima mundial, diseñada específicamente para integrarse en plataformas de viajes. Permite a los usuarios buscar cualquier ciudad, visualizar datos meteorológicos en tiempo real y obtener pronósticos extendidos con una interfaz reactiva y animada.

Características Principales
Búsqueda Global: Consulta de clima actual y pronóstico de 5 días mediante la API de OpenWeatherMap.

Geolocalización: Detección automática de la ubicación del usuario para mostrar el clima local al iniciar.

Historial con Caché: Almacenamiento local (localStorage) de las últimas 5 búsquedas para acceso rápido.

Interfaz Dinámica: Fondos que cambian según las condiciones climáticas (sol, lluvia, nubes) y estados de carga con Skeleton Loaders.

Gráficas Dinámicas: Visualización de tendencias mediante elementos SVG.

Diseño Responsive: Adaptabilidad total a dispositivos móviles y escritorio mediante CSS Grid y Flexbox.

Tecnologías Utilizadas
Angular (Core)
Standalone Components: Arquitectura moderna sin NgModules.

Signals: Manejo de estado reactivo de alto rendimiento.

Control Flow Syntax: Uso de las nuevas directivas @if y @for.

Animations: Transiciones fluidas mediante @angular/animations.

Forms: Manejo de entradas con ReactiveFormsModule y FormControl.

Comunicación HTTP y RxJS
HttpClient: Consumo de servicios REST con provideHttpClient.

Interceptores Funcionales: Registro de actividad (logging) mediante HttpInterceptorFn.

Operadores RxJS: Uso de debounceTime, distinctUntilChanged, forkJoin, tap y manejo de errores con catchError.

JavaScript / TypeScript
Geolocation API: Uso de navigator.geolocation para ubicación en tiempo real.

Web Storage: Persistencia de datos mediante localStorage.

TypeScript: Tipado fuerte mediante interfaces y genéricos.

CSS Avanzado
Custom Properties: Variables CSS para una gestión de diseño consistente.

Animations: Uso de @keyframes para estados de carga y transiciones.

Responsive Design: Media queries para optimización en múltiples pantallas.

Requisitos Previos
Antes de correr el proyecto, asegúrate de tener instalado:

Node.js (Versión 18.x o superior)

Angular CLI (npm install -g @angular/cli)

Instalación y Configuración
Clonar el repositorio:

Bash
git clone https://github.com/danielBrurgos/Proyecto_final_front.git
cd Proyecto_final_front
Instalar dependencias:

Bash
npm install
Configurar la API Key:
Abre el archivo src/app/services/weather.ts y asegúrate de que tu llave esté presente en la variable apiKey:

TypeScript
private apiKey = 'eb85533dc6f069f933a1e3f15b829f1f';
Cómo Correr el Proyecto
Ejecuta el servidor de desarrollo:

Bash
ng serve
Una vez que el proceso finalice, abre tu navegador en la dirección:
http://localhost:4200

Estructura del Proyecto
/src/app/services: Lógica de comunicación con la API y manejo de historial.

/src/app/pipes: Transformaciones de datos (Kelvin a Celsius).

/src/app/interceptors: Monitoreo de peticiones HTTP.

/src/app/app.ts: Lógica principal del componente y manejo de Signals.

/src/app/app.html: Estructura semántica de la interfaz.

/src/app/app.css: Estilos, animaciones y diseño dinámico.

Imagenes
<img width="1235" height="1290" alt="image" src="https://github.com/user-attachments/assets/6c4bf092-4f4b-4399-9009-0c37d4f87b2e" />
<img width="1236" height="1250" alt="image" src="https://github.com/user-attachments/assets/89e7fb95-3d5b-4a59-86c9-7ae3a77b9b16" />
<img width="1231" height="1242" alt="image" src="https://github.com/user-attachments/assets/c6969e36-5c9a-42b1-86c1-5308874be701" />
