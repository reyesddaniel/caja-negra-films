CAJA NEGRA FILMS — PORTAFOLIO AUDIOVISUAL
=========================================

CONTENIDO
- index.html       Estructura de la web.
- styles.css       Diseño visual y responsive.
- script.js        Galería, filtros, menú y reproductor de YouTube.
- projects.js      AQUÍ agregas y editas tus fotos y videos.
- assets/          Carpeta para guardar tus fotografías y portadas.

CÓMO VER EL SITIO
1. Descomprime el ZIP completo.
2. Abre la carpeta caja-negra-films.
3. Haz doble clic en index.html para abrirlo en tu navegador.
   (Se recomienda Chrome o Edge. Necesitas internet para las tipografías y fotos demo.)

CÓMO AGREGAR UNA FOTOGRAFÍA
1. Copia tu foto dentro de la carpeta assets.
2. Abre projects.js con Visual Studio Code, Bloc de notas u otro editor.
3. Duplica un bloque de proyecto y cambia los datos. Ejemplo:

{
  title: "Casa en las montañas",
  type: "photo",
  image: "assets/casa-montanas.jpg",
  layout: "landscape",
  category: "Aéreo",
  year: "2026",
  description: "Fotografía aérea de una propiedad."
},

CÓMO AGREGAR UN VIDEO DE YOUTUBE
1. Copia el enlace del video (también funciona youtu.be y YouTube Shorts).
2. Agrega un bloque como este:

{
  title: "Video promocional",
  type: "video",
  image: "assets/portada-video.jpg",
  youtube: "https://youtu.be/ID_DE_TU_VIDEO",
  layout: "landscape",
  category: "Comercial",
  year: "2026",
  description: "Producción audiovisual para marca."
},

IMPORTANTE:
- "layout": portrait para vertical / landscape para horizontal.
- "type": photo para foto / video para video.
- Para que aparezca en el filtro Aéreo, escribe category: "Aéreo".
- Cada bloque debe separarse del siguiente con una coma.
- No borres los corchetes inicial y final de PROJECTS.

DATOS DE CONTACTO
En la parte superior de projects.js está SITE_CONFIG. Cambia email, instagram y youtubeChannel por los enlaces reales de Caja Negra Films.

SERVICIO AÉREO
La sección "Caja Negra Aérea" presenta videos con dron para inmuebles, turismo, rutas, paisajes y marcas. Cambia los textos o imágenes en index.html y styles.css si deseas personalizar la oferta.

PUBLICAR EN INTERNET
Puedes subir la carpeta completa a Netlify, GitHub Pages o cualquier hosting estático. Mantén juntos index.html, styles.css, script.js, projects.js y assets.
