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
  email: "hola@cajanegrafilms.com", // Reemplaza por tu correo real
  instagram: "https://instagram.com/", // Pega el enlace de Instagram de la productora
  youtubeChannel: "https://youtube.com/" // Pega el canal de YouTube
};

const PROJECTS = [
  {
    title: "Paisajes desde el aire",
    type: "photo",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    layout: "landscape",
    category: "Aéreo",
    year: "2026",
    description: "Una mirada distinta a los paisajes y territorios de Colombia."
  },
  {
    title: "Retrato en luz natural",
    type: "photo",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
    layout: "portrait",
    category: "Retrato",
    year: "2026",
    description: "Fotografía de retrato y exploración de luz."
  },
  {
    title: "Historias en movimiento",
    type: "video",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85",
    youtube: "", // Ejemplo: https://youtu.be/XXXXXXXXXXX
    layout: "landscape",
    category: "Comercial",
    year: "2026",
    description: "Producción audiovisual. Agrega aquí el enlace de YouTube."
  },
  {
    title: "Texturas de ciudad",
    type: "photo",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85",
    layout: "portrait",
    category: "Urbano",
    year: "2026",
    description: "Detalles, arquitectura y atmósferas urbanas."
  },
  {
    title: "Una ruta por descubrir",
    type: "photo",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    layout: "landscape",
    category: "Aéreo",
    year: "2026",
    description: "Rutas, naturaleza y destinos vistos desde otra perspectiva."
  },
  {
    title: "Reel de marca",
    type: "video",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=900&q=85",
    youtube: "", // Puedes pegar también un enlace de YouTube Shorts
    layout: "portrait",
    category: "Reel",
    year: "2026",
    description: "Contenido vertical para redes sociales."
  }
];
