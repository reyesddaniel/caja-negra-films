/*
  CAJA NEGRA FILMS — CATÁLOGO DE PROYECTOS
  ------------------------------------------------------
  FOTOGRAFÍAS: copia tus archivos dentro de /assets y escribe su ruta en "image".
  VIDEOS: pega el enlace de YouTube en "youtube". Acepta youtube.com/watch?v=, youtu.be/ y Shorts.
  "type": usa "photo" o "video". Para clasificar tomas con dron usa category: "Aéreo".
  "layout": usa "portrait" para vertical y "landscape" para horizontal.
  Puedes duplicar cualquier objeto { ... } para agregar más proyectos.
*/

const SITE_CONFIG = {
  email: "direccioncajanegra@hotmail.com", // Reemplaza por tu correo real
  instagram: "https://instagram.com/reyesddaniel", // Pega el enlace de Instagram de la productora
  youtubeChannel: "https://youtube.com/" // Pega el canal de YouTube
};

const PROJECTS = [
  {
    title: "Cubrimiento de Entrega a Vehiculo",
    type: "photo",
    image: "assets/horizontal-golden.jpg",
    layout: "landscape",
    category: "Cubrimiento",
    year: "2026",
  },
  {
    title: "Cubrimiento de Entrega a Vehiculo",
    type: "photo",
    image: "assets/horizontal-golden2.jpg",
    layout: "landscape",
    category: "Cubrimiento",
    year: "2026",
  },
  {
    title: "Cubrimiento de Entrega a Vehiculo",
    type: "photo",
    image: "assets/horizontal-golden3.jpg",
    layout: "landscape",
    category: "Cubrimiento",
    year: "2026",
  },
  {
    title: "Cubrimiento de Entrega a Vehiculo",
    type: "photo",
    image: "assets/vertical-golden.jpg",
    layout: "landscape",
    category: "Cubrimiento",
    year: "2026",
  },
  {
    title: "Video Corporativo 80 Años - Asocebú",
    type: "video",
    image: "assets/portadas/80.png",
    youtube: "https://youtu.be/DGshW-yjfS4", 
    layout: "landscape",
    category: "Video Corporativo",
    year: "2026",
  },
  {
    title: "Video Informativo en Motion Graphics",
    type: "video",
    image: "assets/portadas/motion-golden.png",
    youtube: "https://youtu.be/CjtjnZDOqKQ", 
    layout: "landscape",
    category: "Motion Graphics",
    year: "2026",
  },
  {
    title: "Video Publicitario",
    type: "video",
    image: "assets/portadas/publicitario.png",
    youtube: "https://youtu.be/dC2TyffdQTM", 
    layout: "landscape",
    category: "Video Horizontal",
    year: "2026",
  },
  {
    title: "Video Conmemorativo 20 Años",
    type: "video",
    image: "assets/portadas/20AG.png",
    youtube: "https://youtu.be/VD5v9ihGZMk", 
    layout: "landscape",
    category: "Video Publicitario",
    year: "2026",
  },
  {
    title: "Video de lanzamiento de sede.",
    type: "video",
    image: "assets/portadas/Medellin.png",
    youtube: "https://youtube.com/shorts/vYIMyoif7G4?feature=share", 
    layout: "portrait",
    category: "Reel para Redes Sociales",
    year: "2026",
  },
  {
    title: "Reel educativo sobre viajes con mascotas.",
    type: "video",
    youtube: "https://youtube.com/shorts/N6nb4jnP_pE?feature=share", 
    image: "assets/portadas/consejos-viajes-mascotas.png",
    layout: "portrait",
    category: "Reel para Redes Sociales",
    year: "2026",
  },
  {
    title: "Video showcase automotriz.",
    type: "video",
    image: "assets/portadas/show-joylong.png",
    youtube: "https://youtube.com/shorts/pHQUQXp6KN0?feature=share", 
    layout: "portrait",
    category: "Reel para Redes Sociales",
    year: "2026",
  },
  {
    title: "Reel Resumen Evento",
    type: "video",
    image: "assets/portadas/resumen-evento.png",
    youtube: "https://youtube.com/shorts/uCPY-Gqwlqc?feature=share", 
    layout: "portrait",
    category: "Reel para Redes Sociales",
    year: "2026",
  },
  {
    title: "Showreel de tomas aéreas",
    type: "video",
    image: "assets/portadas/aereo.png",
    youtube: "https://youtu.be/4qKAY_bgKzc", 
    layout: "landscape",
    category: "Aéreo",
    year: "2026",
  }
];
