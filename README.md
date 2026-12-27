# Mis asignaturas

App web instalable para llevar las asignaturas del Grado en Ingeniería Informática de la UOC.

## Subirla a GitHub Pages

1. Crea un repositorio **público** en GitHub, por ejemplo `informatica`.
2. Pulsa **Add file > Upload files** y arrastra **el contenido** de esta carpeta. `index.html` tiene que quedar en la raíz.
3. Pulsa **Commit changes**.
4. Ve a **Settings > Pages**. En **Source** elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y pulsa **Save**.
5. En uno o dos minutos estará en `https://TU-USUARIO.github.io/informatica/`.

## Instalarla en el móvil

- **Android (Chrome):** menú de tres puntos > **Añadir a pantalla de inicio** o **Instalar aplicación**.
- **iPhone (Safari):** botón Compartir > **Añadir a pantalla de inicio**.

En iPhone, instálala antes de meter datos: la app instalada no comparte los datos con Safari.

## Datos

Se guardan en el navegador de cada dispositivo (`localStorage`) y no se envían a ningún sitio. En **Importar y exportar** se puede:

- elegir un archivo JSON, o arrastrarlo sobre la página en el ordenador;
- pegar una copia desde el portapapeles;
- guardar una copia en un archivo.

## Archivos

- `index.html`: toda la app (HTML, CSS y JavaScript).
- `sw.js`: hace que funcione sin conexión.
- `manifest.webmanifest` e `iconos/`: nombre e iconos al instalarla.
- `fuentes/`: Sofia Sans y Sofia Sans Semi Condensed, con licencia SIL Open Font License.
