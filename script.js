(() => {
  const gallery = document.getElementById('gallery');
  const dialog = document.getElementById('projectDialog');
  const dialogMedia = document.getElementById('dialogMedia');
  let activeFilter = 'all';

  const youtubeId = (url = '') => {
    if (!url) return '';
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
    return match ? match[1] : '';
  };

  const isDrone = p => (p.category || '').toLowerCase().includes('aéreo') || (p.category || '').toLowerCase().includes('aereo') || p.type === 'drone';
  const visibleProjects = () => PROJECTS.filter(p => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'drone') return isDrone(p);
    return p.type === activeFilter;
  });

  function updateCounts() {
    const counts = {
      all: PROJECTS.length,
      video: PROJECTS.filter(p => p.type === 'video').length,
      photo: PROJECTS.filter(p => p.type === 'photo').length,
      drone: PROJECTS.filter(isDrone).length
    };
    Object.entries(counts).forEach(([key, value]) => {
      const el = document.getElementById(`count-${key}`);
      if (el) el.textContent = String(value).padStart(2, '0');
    });
  }

  function openProject(project) {
    document.getElementById('dialogMeta').textContent = `${project.category || project.type} · ${project.year || ''}`;
    document.getElementById('dialogTitle').textContent = project.title || 'Proyecto';
    document.getElementById('dialogDescription').textContent = project.description || '';
    dialogMedia.replaceChildren();
    const id = youtubeId(project.youtube);
    if (project.type === 'video' && id) {
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      frame.title = project.title || 'Video de Caja Negra Films';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      dialogMedia.append(frame);
    } else {
      const img = document.createElement('img');
      img.src = project.image;
      img.alt = project.title || 'Proyecto de Caja Negra Films';
      dialogMedia.append(img);
      if (project.type === 'video') {
        const note = document.createElement('p');
        note.className = 'video-placeholder-note';
        note.textContent = 'Añade el enlace de YouTube de este proyecto en projects.js para activar el reproductor.';
        dialogMedia.append(note);
      }
    }
    dialog.showModal();
  }

  function render() {
    gallery.replaceChildren();
    const projects = visibleProjects();
    if (!projects.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'Todavía no hay proyectos en esta categoría.';
      gallery.append(empty);
      return;
    }
    projects.forEach((project, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `project-card ${project.layout === 'portrait' ? 'portrait' : 'landscape'}`;
      card.style.setProperty('--delay', `${index * 55}ms`);
      card.setAttribute('aria-label', `Abrir ${project.title}`);
      const image = document.createElement('img');
      image.src = project.image;
      image.alt = project.title || 'Proyecto audiovisual';
      image.loading = 'lazy';
      image.onerror = () => { image.style.opacity = '0'; };
      const overlay = document.createElement('span'); overlay.className = 'card-overlay';
      const top = document.createElement('span'); top.className = 'card-top';
      top.textContent = project.type === 'video' ? '▶ VIDEO' : '✳ FOTOGRAFÍA';
      const info = document.createElement('span'); info.className = 'card-info';
      const title = document.createElement('strong'); title.textContent = project.title || 'Proyecto sin título';
      const meta = document.createElement('small'); meta.textContent = `${project.category || 'Proyecto'} · ${project.year || ''}`;
      const arrow = document.createElement('span'); arrow.className = 'card-arrow'; arrow.textContent = '↗';
      info.append(title, meta); overlay.append(top, info, arrow); card.append(image, overlay);
      if (project.type === 'video') { const play = document.createElement('span'); play.className = 'play-icon'; play.textContent = '▶'; card.append(play); }
            card.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();

        openProject(project);
      });
      gallery.append(card);
    });
  }

  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active'); activeFilter = button.dataset.filter; render();
  }));

  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => dialogMedia.replaceChildren());

  const config = window.SITE_CONFIG || {};
  const setLink = (id, href) => { const el = document.getElementById(id); if (el && href) el.href = href; };
  setLink('contact-link', config.email ? `mailto:${config.email}` : 'mailto:');
  setLink('email-link', config.email ? `mailto:${config.email}` : 'mailto:');
  setLink('instagram-link', config.instagram);
  setLink('youtube-link', config.youtubeChannel);

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.desktop-nav');
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰'; }));

  updateCounts(); render();
})();


/* =========================================
   MASONRY AUTOMÁTICO
   Ajusta la altura de cada proyecto
========================================= */

function ajustarGaleria() {

  const gallery = document.querySelector(".gallery");

  if (!gallery) return;

  const cards = gallery.querySelectorAll(".project-card");

  const styles = getComputedStyle(gallery);
  const rowGap = parseFloat(styles.rowGap) || 0;
  const rowHeight = 1;

  cards.forEach(card => {

    const width = card.getBoundingClientRect().width;

    if (!width) return;

    let ratio = 16 / 9;

    if (card.classList.contains("portrait")) {
      ratio = 9 / 16;
    }

    if (card.classList.contains("square")) {
      ratio = 1;
    }

    const height = width / ratio;

    const rowSpan = Math.ceil(
      (height + rowGap) / (rowHeight + rowGap)
    );

    card.style.height = `${height}px`;
    card.style.gridRowEnd = `span ${rowSpan}`;

  });

}

