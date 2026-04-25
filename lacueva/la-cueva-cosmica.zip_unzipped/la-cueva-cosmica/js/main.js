// BASE DE DATOS CONTENIDO

const CONTENIDO = [
  {
    id: 1,
    tipo: "pelicula",
    titulo: "La Llamada de Cthulhu",
    anio: 2005,
    director: "Andrew Leman",
    duracion: "47 min",
    rating: 4.5,
    genero: ["Horror Cósmico", "Mudo"],
    poster: "https://static.wikia.nocookie.net/lovecraft/images/4/45/Call_of_Cthulhu_%282005_film%29.jpg",
    backdrop: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f8/CallofCthulhuposter.jpg/220px-CallofCthulhuposter.jpg",
    sinopsis: "Una adaptación fiel al relato original de H.P. Lovecraft. Un hombre investiga los papeles de su difunto tío y descubre una conspiración internacional entorno a un culto que venera a una entidad antigua y dormida, Cthulhu, cuya ciudad hundida espera el momento de resurir desde las profundidades del Pacífico.",
    resena: "Una obra maestra del cine independiente lovecraftiano. Filmada en blanco y negro estilo cine mudo de los años 20, captura perfectamente la atmósfera opresiva del relato original. La decisión de usar el formato de la época en que fue escrita la historia es un golpe de genialidad absoluto. La sensación de alienación cósmica es palpable en cada fotograma. El horror no viene de sustos baratos sino de la gradual comprensión de lo insignificante que es la humanidad ante lo que existe en el cosmos.",
    actores: ["Matt Foyer", "John Bolen", "Ralph Lucas", "Chad Fifer"],
    galeria: [
      "https://upload.wikimedia.org/wikipedia/en/thumb/f/f8/CallofCthulhuposter.jpg/220px-CallofCthulhuposter.jpg"
    ],
    fecha_agregado: "2024-01-15",
    destacado: true,
    tags: ["Lovecraft", "Cthulhu", "Cine mudo"]
  },
  {
    id: 2,
    tipo: "pelicula",
    titulo: "Color Out of Space",
    anio: 2019,
    director: "Richard Stanley",
    duracion: "111 min",
    rating: 4,
    genero: ["Horror Cósmico", "Sci-Fi"],
    poster: "https://pics.filmaffinity.com/color_out_of_space-821869955-large.jpg",
    backdrop: "https://upload.wikimedia.org/wikipedia/en/3/35/Color_Out_of_Space_%282019_film%29.jpg",
    sinopsis: "Basada en el relato 'El Color que Cayó del Cielo' de Lovecraft. Cuando un meteorito cae en la granja de la familia Gardner, una extraña presencia comienza a alterar la realidad, los seres vivos y la mente de quienes habitan el lugar. El color innombrable que emana del espacio exterior transforma todo lo que toca.",
    resena: "Nicolas Cage en su modo más desquiciado y es exactamente lo que esta película necesita. Richard Stanley logra capturar ese horror indescriptible lovecraftiano con una paleta visual genuinamente alienígena. El magenta imposible invade la pantalla de formas que hacen que el espectador sienta el mismo malestar que los personajes. La transformación gradual del entorno rural en algo completamente ajeno a la experiencia humana es brillante. Un regreso triunfal de Stanley al cine.",
    actores: ["Nicolas Cage", "Joely Richardson", "Madeleine Arthur", "Tommy Chong"],
    galeria: [
      "https://upload.wikimedia.org/wikipedia/en/3/35/Color_Out_of_Space_%282019_film%29.jpg"
    ],
    fecha_agregado: "2024-02-03",
    destacado: true,
    tags: ["Lovecraft", "Color extraño", "Cósmica", "Cage"]
  },
  {
    id: 3,
    tipo: "libro",
    titulo: "En las Montañas de la Locura",
    anio: 1936,
    autor: "H.P. Lovecraft",
    paginas: "130 págs",
    rating: 5,
    genero: ["Horror Cósmico", "Ficción Científica"],
    poster: "https://hablamosdelibros.es/wp-content/uploads/2023/09/CA00213601.jpg",
    backdrop: "https://hablamosdelibros.es/wp-content/uploads/2023/09/CA00213601.jpg",
    sinopsis: "Una expedición científica a la Antártida descubre una ciudad milenaria construida por seres pre-humanos, los Antiguos. Los geólogos que exploran las ruinas encuentran que los creadores de esta civilización olvidada dejaron un registro perturbador de su historia y de lo que los destruyó: los temidos Shoggoths.",
    resena: "La obra cumbre de la ficción lovecraftiana. Lovecraft expande su mitología cósmica hasta alcanzar dimensiones genuinamente sobrecedoras. La descripción arquitectónica de la ciudad de los Antiguos es un logro literario sin igual: una civilización completa, con historia, arte y filosofía, completamente ajena a cualquier concepción humana. El horror se construye lentamente, con una precisión científica que hace todo más aterrador. El momento del encuentro con los Shoggoths es pura literatura del terror en su forma más elevada.",
    actores: [],
    galeria: [
      "https://hablamosdelibros.es/wp-content/uploads/2023/09/CA00213601.jpg"
    ],
    fecha_agregado: "2024-01-20",
    destacado: true,
    tags: ["Lovecraft", "Antártida", "Antiguos", "Shoggoths"]
  },
  {
    id: 4,
    tipo: "manga",
    titulo: "Uzumaki",
    anio: 1998,
    autor: "Junji Ito",
    paginas: "3 volúmenes",
    rating: 5,
    genero: ["Horror Cósmico", "Body Horror", "Psicológico"],
    poster: "https://koinobori.com.co/wp-content/uploads/2023/05/51.png",
    backdrop: "https://upload.wikimedia.org/wikipedia/en/a/a9/Uzumaki_volume_1_cover.jpg",
    sinopsis: "En el pueblo de Kurôzu-cho, sus habitantes comienzan a ser obsesionados por una forma: el espiral. Esta obsesión crece hasta consumirlos, manifestándose en formas cada vez más grotescas y aterradoras. Kirie y Shuichi son testigos de cómo su pueblo es gradualmente corrompido por la maldición del espiral.",
    resena: "Junji Ito eleva el horror cósmico a través del medium del manga de forma que ningún otro artista ha logrado. La elección del espiral como símbolo del horror cósmico es de un ingenio perturbador: una forma que está en todas partes en la naturaleza, en la física del universo, ahora convertida en algo que aterra. Las transformaciones corporales son asombrosas visualmente y el horror escala con una consistencia narrativa impecable. El final es de una brutalidad cósmica perfecta.",
    actores: [],
    galeria: [
      "https://upload.wikimedia.org/wikipedia/en/a/a9/Uzumaki_volume_1_cover.jpg"
    ],
    fecha_agregado: "2024-02-10",
    destacado: true,
    tags: ["Junji Ito", "Espiral", "Pueblo maldito", "Body horror"]
  },
  {
    id: 5,
    tipo: "pelicula",
    titulo: "The Void",
    anio: 2016,
    director: "Jeremy Gillespie, Steven Kostanski",
    duracion: "90 min",
    rating: 3.5,
    genero: ["Horror Cósmico", "Body Horror"],
    poster: "https://modernhorrors.com/wp-content/uploads/2015/12/Void-Poster.jpg",
    backdrop: "https://modernhorrors.com/wp-content/uploads/2015/12/Void-Poster.jpg",
    sinopsis: "Cuando un agente de policía lleva a un hombre herido a un hospital rural, quedan atrapados dentro junto a un grupo de figuras encapuchadas que los rodean. Dentro del hospital, descubren que algo oscuro y cósmico se está abriendo paso desde más allá de la realidad.",
    resena: "Una carta de amor al horror práctico de los 80s con una capa genuina de horror cósmico lovecraftiano. Los efectos prácticos son extraordinarios: criaturas que desafían la lógica biológica de formas que producen auténtico asco cósmico. La atmósfera de claustrofobia y de que las reglas normales de la realidad no aplican aquí es excelente. Quizás el tercer acto se desinfla un poco, pero los momentos de horror genuino justifican ampliamente el visionado.",
    actores: ["Aaron Poole", "Kenneth Welsh", "Daniel Fathers", "Kathleen Munroe"],
    galeria: [
      "https://modernhorrors.com/wp-content/uploads/2015/12/Void-Poster.jpg"
    ],
    fecha_agregado: "2024-02-18",
    destacado: false,
    tags: ["Años 80", "Hospital", "Portal", "Práctico"]
  },
  {
    id: 6,
    tipo: "libro",
    titulo: "El Horror de Dunwich",
    anio: 1929,
    autor: "H.P. Lovecraft",
    paginas: "70 págs",
    rating: 4.5,
    genero: ["Horror Cósmico", "Rural Horror"],
    poster: "https://proassetspdlcom.cdnstatics2.com/usuaris/libros/fotos/386/original/portada_el-horror-de-dunwich_h-p-lovecraft_202401051419.jpg",
    backdrop: "https://proassetspdlcom.cdnstatics2.com/usuaris/libros/fotos/386/original/portada_el-horror-de-dunwich_h-p-lovecraft_202401051419.jpg",
    sinopsis: "En el decadente pueblo de Dunwich, la extraña familia Whateley oculta un secreto de proporciones cósmicas. Wilbur Whateley, un joven que crece a una velocidad antinatural, busca acceder al Necronomicón para completar un ritual que abrirá una puerta a los Grandes Antiguos.",
    resena: "El terror rural lovecraftiano en su forma más pura. La degradación del linaje Whateley como metáfora de la corrupción cósmica es fascinante. Lovecraft crea un horror que primero es invisible, insinuado por los efectos en el entorno, antes de revelarse en toda su monstruosa grandiosidad. Dunwich como pueblo de sombras y secretos es uno de los ambientes más opresivos de toda su obra. La confrontación final tiene una escala épica que contrasta brillantemente con el entorno rural.",
    actores: [],
    galeria: [
      "https://proassetspdlcom.cdnstatics2.com/usuaris/libros/fotos/386/original/portada_el-horror-de-dunwich_h-p-lovecraft_202401051419.jpg"
    ],
    fecha_agregado: "2024-03-05",
    destacado: false,
    tags: ["Lovecraft", "Dunwich", "Rural", "Rituales"]
  },
  {
    id: 7,
    tipo: "manga",
    titulo: "Biomega",
    anio: 2004,
    autor: "Tsutomu Nihei",
    paginas: "6 volúmenes",
    rating: 4,
    genero: ["Horror Cósmico", "Cyberpunk", "Post-apocalíptico"],
    poster: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781421531847/biomega-vol-1-9781421531847_hr.jpg",
    backdrop: "https://upload.wikimedia.org/wikipedia/en/thumb/0/08/Biomega_vol1_cover.jpg/220px-Biomega_vol1_cover.jpg",
    sinopsis: "En un futuro post-apocalíptico, un agente sintético llamado Zouichi Kanoe recorre una Tierra devastada por un virus que convierte a los humanos en zombis. Pero detrás de la pandemia hay algo de escala cósmica que va mucho más allá de la comprensión humana.",
    resena: "Nihei lleva el horror cósmico al territorio cyberpunk con resultados explosivos. La escala visual de sus páginas es apabullante: ciudades-torre que se extienden hasta el infinito, paisajes post-humanos donde la proporción humana pierde todo sentido. El horror aquí es existencial y de escala: el universo es tan vasto y tan indiferente que incluso el apocalipsis humano es insignificante. El arte es pura expresión de insignificancia cósmica dibujada en tinta.",
    actores: [],
    galeria: [
      "https://upload.wikimedia.org/wikipedia/en/thumb/0/08/Biomega_vol1_cover.jpg/220px-Biomega_vol1_cover.jpg"
    ],
    fecha_agregado: "2024-03-12",
    destacado: false,
    tags: ["Nihei", "Cyberpunk", "Post-apocalipsis", "Existencial"]
  },
  {
    id: 8,
    tipo: "pelicula",
    titulo: "Annihilation",
    anio: 2018,
    director: "Alex Garland",
    duracion: "115 min",
    rating: 5,
    genero: ["Horror Cósmico", "Sci-Fi", "Psicológico"],
    poster: "https://m.media-amazon.com/images/M/MV5BMTk2Mjc2NzYxNl5BMl5BanBnXkFtZTgwMTA2OTA1NDM@._V1_.jpg",
    backdrop: "https://upload.wikimedia.org/wikipedia/en/5/5b/Annihilation_%28film%29.jpg",
    sinopsis: "Una bióloga y ex militar se une a una expedición científica hacia la Zona X, una región misteriosa detrás de un campo de fuerza llamado 'el resplandor' desde donde ninguna expedición ha regresado. Lo que encuentran desafía toda comprensión científica y humana.",
    resena: "El horror cósmico llevado a su máxima expresión cinematográfica contemporánea. Garland entiende que el horror lovecraftiano no es sobre monstruos sino sobre la comprensión de que el universo no fue diseñado para nosotros. La Zona X es una entidad alienígena cuya lógica es completamente ajena a la biología terrestre. La secuencia final es de una belleza y un terror que pocas películas han alcanzado: el horror de la transformación que no puede ser catalogada como buena ni mala, simplemente como otra. Una obra maestra absoluta del género.",
    actores: ["Natalie Portman", "Jennifer Jason Leigh", "Gina Rodriguez", "Tessa Thompson"],
    galeria: [
      "https://upload.wikimedia.org/wikipedia/en/5/5b/Annihilation_%28film%29.jpg"
    ],
    fecha_agregado: "2026-03-20",
    destacado: true,
    tags: ["Sci-fi", "Transformación", "Lo desconocido", "Garland"]
  },
  {
    id: 9,
    tipo: "libro",
    titulo: "Laundry Files: The Atrocity Archives",
    anio: 2004,
    autor: "Charles Stross",
    paginas: "256 págs",
    rating: 4,
    genero: ["Horror Cósmico", "Espionaje", "Humor Negro"],
    poster: "https://m.media-amazon.com/images/I/51K2e1RP2vL._SY445_SX342_FMwebp_.jpg",
    backdrop: "https://m.media-amazon.com/images/I/51K2e1RP2vL._SY445_SX342_FMwebp_.jpg",
    sinopsis: "Bob Howard trabaja para La Lavandería, una agencia secreta del gobierno británico que lucha contra amenazas de naturaleza cósmica y matemática. Cuando operaciones de inteligencia revelan un artefacto nazi capaz de invocar algo de más allá, Bob debe enfrentarse a una amenaza de alcance inimaginable.",
    resena: "Stross hace algo brillante: mezcla la burocracia kafkiana de la administración pública con el horror cósmico lovecraftiano y crea algo genuinamente nuevo. El horror aquí proviene de que la magia funciona a través de las matemáticas, y que el universo está lleno de cosas que no quieren saber de nuestra existencia. La voz de Bob es perfecta: un geek que lidia con el apocalipsis cósmico con el mismo tono que lidia con los formularios de gastos. Brillante.",
    actores: [],
    galeria: [
      "https://m.media-amazon.com/images/I/51K2e1RP2vL._SY445_SX342_FMwebp_.jpg"
    ],
    fecha_agregado: "2024-04-01",
    destacado: false,
    tags: ["Espionaje", "Humor", "Matemáticas", "Burocracia cósmica"]
  },
  {
    id: 10,
    tipo: "manga",
    titulo: "Blame!",
    anio: 1997,
    autor: "Tsutomu Nihei",
    paginas: "10 volúmenes",
    rating: 4.5,
    genero: ["Horror Cósmico", "Cyberpunk", "Silencioso"],
    poster: "https://www.moviementarios.com/wp-content/uploads/2017/07/Blame.jpg",
    backdrop: "https://upload.wikimedia.org/wikipedia/en/b/ba/Blame_manga.jpg",
    sinopsis: "Killy vaga a través de una megalópolis de escala inconmensurable, una ciudad que se ha extendido hasta cubrir toda la Tierra y más allá. Busca a alguien con un genoma neto compatible para detener el crecimiento incontrolado de la ciudad y a los peligros que la habitan.",
    resena: "La obra más pura de Nihei y uno de los logros más radicales del manga de horror cósmico. La ciudad de Blame! es ella misma una entidad de horror lovecraftiano: construida por sistemas automatizados que han perdido su propósito, que se extiende hasta dimensiones que trascienden la comprensión. La narrativa minimalista potencia el horror: Killy no habla casi nunca, y la ciudad tampoco responde preguntas. Solo hay silencio y escala aplastante. El horror aquí es arquitectónico, espacial, existencial.",
    actores: [],
    galeria: [
      "https://upload.wikimedia.org/wikipedia/en/b/ba/Blame_manga.jpg"
    ],
    fecha_agregado: "2026-04-08",
    destacado: true,
    tags: ["Nihei", "Megalópolis", "Silencio", "Arquitectura"]
  },
  {
    id: 11,
    tipo: "pelicula",
    titulo: "Underwater",
    anio: 2020,
    director: "William Eubank",
    duracion: "95 min",
    rating: 3.5,
    genero: ["Horror Cósmico", "Thriller"],
    poster: "https://c7.alamy.com/comp/2B2DRXH/underwater-2020-directed-by-william-eubank-and-starring-kristen-stewart-vincent-cassel-jessica-henwick-and-tj-miller-aquatic-researchers-exploring-the-mariana-trench-are-stuck-by-an-earthquake-and-encounter-a-group-of-creatures-2B2DRXH.jpg",
    backdrop: "https://upload.wikimedia.org/wikipedia/en/c/c7/Underwater_film_poster.jpeg",
    sinopsis: "Una perforadora en el fondo del océano Pacífico sufre una explosión misteriosa. Un grupo de supervivientes debe cruzar el lecho marino para llegar a una estación de rescate, pero no están solos en las profundidades: algo antiguo e imposible habita las fosas más profundas.",
    resena: "Underwater tiene el valor de comprometerse completamente con la mitología cthulhiana en su tercer acto, y eso la redime de ser otro thriller submarino. La atmósfera de presión y claustrofobia está bien construida, y cuando finalmente revela su monstruo mayor, la escala de la criatura provoca un auténtico vértigo cósmico. Kristen Stewart da una actuación física notable. No es un masterpiece, pero cualquier amante del horror cósmico encontrará momentos genuinamente escalofriantes.",
    actores: ["Kristen Stewart", "Vincent Cassel", "T.J. Miller", "John Gallagher Jr."],
    galeria: [
      "https://upload.wikimedia.org/wikipedia/en/c/c7/Underwater_film_poster.jpeg"
    ],
    fecha_agregado: "2026-04-15",
    destacado: false,
    tags: ["Océano", "Profundidades", "Cthulhu", "Supervivencia"]
  },
  {
    id: 12,
tipo: "pelicula",
    titulo: "En la boca del miedo",
    anio: 1994,
    director: "John Carpenter",
    duracion: "95 min",
    rating: 3.6,
    genero: ["Horror Cósmico", "Thriller"],
    poster: "https://static-1.ivoox.com/audios/9/c/0/d/9c0dede9093a3703a75c443ae55d5123_XXL.jpg",
    backdrop: "https://static-1.ivoox.com/audios/9/c/0/d/9c0dede9093a3703a75c443ae55d5123_XXL.jpg",
    sinopsis: "La trama sigue a John Trent (Sam Neill), un escéptico investigador de seguros que busca al exitoso escritor de terror Sutter Cane, quien ha desaparecido.",
    resena: "Un investigador contratado para hallar al misterioso escritor Sutter Cane descubre que la línea entre la ficción y la realidad puede ser más frágil de lo que creía. Carpenter entrega su película más cerebral y lovecraftiana, un meta-horror filosófico donde Sam Neill brilla mientras todo a su alrededor se desmorona; no es terror de sustos fáciles, sino una pesadilla intelectual que cuestiona la naturaleza misma de la realidad y que, olvidada injustamente como cierre de su Trilogía del Apocalipsis, mejora con cada visionado.",
    actores: ["Sam Neill", "Julie Carmen", "Jürgen Prochnow", "David Warner"],
    galeria: [
      "https://static-1.ivoox.com/audios/9/c/0/d/9c0dede9093a3703a75c443ae55d5123_XXL.jpg"
    ],
    fecha_agregado: "2026-04-15",
    destacado: false,
    tags: ["Cthulhu", "Supervivencia"]
  }
];


// SISTEMA DE COMENTARIOS (localStorage)

const STORAGE_KEY = 'cueva_cosmica_comments';

function getComments() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveComments(comments) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

function getCommentsForItem(id) {
  const all = getComments();
  return all[id] || [];
}

function addComment(itemId, author, rating, text) {
  const all = getComments();
  if (!all[itemId]) all[itemId] = [];
  all[itemId].unshift({
    id: Date.now(),
    author: author.trim(),
    rating: parseInt(rating),
    text: text.trim(),
    date: new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })
  });
  saveComments(all);
  return all[itemId];
}


// UTILIDADES

function renderStars(rating, max = 5) {
  let stars = '';
  for (let i = 1; i <= max; i++) {
    if (i <= Math.floor(rating)) {
      stars += '★';
    } else if (i - rating < 1 && i - rating > 0) {
      stars += '½';
    } else {
      stars += '<span class="star-empty">★</span>';
    }
  }
  return `<span class="stars-rating">${stars}</span>`;
}

function getBadgeClass(tipo) {
  const map = { pelicula: 'badge-movie', libro: 'badge-book', manga: 'badge-manga' };
  return map[tipo] || 'badge-movie';
}

function getTipoLabel(tipo) {
  const map = { pelicula: '🎬 Película', libro: '📖 Libro', manga: '🖤 Manga' };
  return map[tipo] || tipo;
}

function getTipoLabelShort(tipo) {
  const map = { pelicula: 'Película', libro: 'Libro', manga: 'Manga' };
  return map[tipo] || tipo;
}

function getAuthorField(item) {
  return item.director || item.autor || '—';
}

function getAuthorLabel(item) {
  if (item.director) return 'Dir.';
  if (item.autor) return 'Autor';
  return '';
}

function getYearField(item) {
  return item.anio;
}

function getDurationField(item) {
  return item.duracion || item.paginas || '';
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// RENDERIZAR TARJETA DE CONTENIDO

function renderCard(item) {
  const authorLabel = getAuthorLabel(item);
  const authorValue = getAuthorField(item);
  const dur = getDurationField(item);

  return `
    <div class="col col-12 col-sm-6 col-md-4 fade-up mb-4" data-id="${item.id}" data-tipo="${item.tipo}">
      <article class="card-cosmica h-100" onclick="openDetail(${item.id})" role="button" tabindex="0"
        onkeydown="if(event.key==='Enter')openDetail(${item.id})"
        aria-label="Ver detalle de ${escapeHtml(item.titulo)}">
        <div class="card-img-wrapper">
          <img src="${item.poster}" alt="Póster de ${escapeHtml(item.titulo)}"
            onerror="this.src='https://via.placeholder.com/300x450/0d1020/1aff9c?text=Sin+imagen'"
            loading="lazy">
          <div class="card-img-overlay-info">
            <span class="card-overlay-text">Ver detalle →</span>
          </div>
        </div>
        <div class="card-body-cosmica">
          <div class="card-category-row">
            <span class="badge-cosmic ${getBadgeClass(item.tipo)}">${getTipoLabelShort(item.tipo)}</span>
            <span class="badge-cosmic badge-rating">${renderStars(item.rating)} ${item.rating}</span>
          </div>
          <h3 class="card-title-cosmica">${escapeHtml(item.titulo)}</h3>
          <p class="card-meta">
            ${authorLabel ? `<span>${authorLabel} ${escapeHtml(authorValue)}</span> &nbsp;·&nbsp;` : ''}
            <span>${item.anio}</span>
            ${dur ? `&nbsp;·&nbsp;<span>${escapeHtml(dur)}</span>` : ''}
          </p>
          <p class="card-excerpt">${escapeHtml(item.sinopsis)}</p>
        </div>
      </article>
    </div>
  `;
}

// =============================================
// PÁGINA PRINCIPAL - LISTADO
// =============================================
function initHome() {
  const grid = document.getElementById('content-grid');
  const searchInput = document.getElementById('search-input');
  const tipoSelect = document.getElementById('filter-tipo');
  const ordenSelect = document.getElementById('filter-orden');
  const generoSelect = document.getElementById('filter-genero');
  const categoryTabs = document.querySelectorAll('.category-tab');
  const resultCount = document.getElementById('result-count');

  if (!grid) return;

  let currentFilter = { tipo: 'all', search: '', orden: 'fecha_desc', genero: '' };

  function applyFilters() {
    let items = [...CONTENIDO];

    // Filtro por tipo
    if (currentFilter.tipo !== 'all') {
      items = items.filter(i => i.tipo === currentFilter.tipo);
    }

    // Filtro por búsqueda
    if (currentFilter.search.trim()) {
      const q = currentFilter.search.toLowerCase();
      items = items.filter(i =>
        i.titulo.toLowerCase().includes(q) ||
        (i.sinopsis && i.sinopsis.toLowerCase().includes(q)) ||
        (i.tags && i.tags.some(t => t.toLowerCase().includes(q))) ||
        (i.director && i.director.toLowerCase().includes(q)) ||
        (i.autor && i.autor.toLowerCase().includes(q)) ||
        (i.genero && i.genero.some(g => g.toLowerCase().includes(q)))
      );
    }

    // Filtro por género
    if (currentFilter.genero) {
      items = items.filter(i => i.genero && i.genero.some(g => g.toLowerCase().includes(currentFilter.genero.toLowerCase())));
    }

    // Ordenar
    switch (currentFilter.orden) {
      case 'fecha_desc':
        items.sort((a, b) => new Date(b.fecha_agregado) - new Date(a.fecha_agregado));
        break;
      case 'fecha_asc':
        items.sort((a, b) => new Date(a.fecha_agregado) - new Date(b.fecha_agregado));
        break;
      case 'rating_desc':
        items.sort((a, b) => b.rating - a.rating);
        break;
      case 'titulo_asc':
        items.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
        break;
      case 'anio_desc':
        items.sort((a, b) => b.anio - a.anio);
        break;
    }

    return items;
  }

  function render() {
    const items = applyFilters();

    if (resultCount) {
      resultCount.textContent = `${items.length} resultado${items.length !== 1 ? 's' : ''}`;
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="col-12">
          <div class="no-results">
            <span class="no-results-symbol">🌌</span>
            <p class="no-results-text">Ninguna entidad cósmica encontrada con esos criterios</p>
          </div>
        </div>`;
      return;
    }

    grid.innerHTML = items.map(renderCard).join('');
  }

  // Event listeners
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentFilter.search = e.target.value;
      render();
    });
  }

  if (tipoSelect) {
    tipoSelect.addEventListener('change', (e) => {
      currentFilter.tipo = e.target.value;
      // Sincronizar tabs
      categoryTabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tipo === e.target.value);
      });
      render();
    });
  }

  if (ordenSelect) {
    ordenSelect.addEventListener('change', (e) => {
      currentFilter.orden = e.target.value;
      render();
    });
  }

  if (generoSelect) {
    generoSelect.addEventListener('change', (e) => {
      currentFilter.genero = e.target.value;
      render();
    });
  }

  // Category tabs
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter.tipo = tab.dataset.tipo;
      if (tipoSelect) tipoSelect.value = tab.dataset.tipo;
      render();
    });

    tab.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') tab.click();
    });
  });

  // Render inicial
  render();
}

// PÁGINA DE DETALLE

function openDetail(id) {
  const item = CONTENIDO.find(i => i.id === id);
  if (!item) return;

  // Guardar en sessionStorage para la página de detalle
  sessionStorage.setItem('detail_item', JSON.stringify(item));
  window.location.href = `pages/detalle.html?id=${id}`;
}

function initDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const item = CONTENIDO.find(i => i.id === id);

  if (!item) {
    document.getElementById('detail-container').innerHTML = `
      <div class="container text-center py-5">
        <p class="text-mist">Entidad no encontrada en los registros cósmicos.</p>
        <a href="../index.html" class="btn-cosmic mt-3 d-inline-block">← Volver</a>
      </div>`;
    return;
  }

  // Breadcrumb
  const bc = document.getElementById('breadcrumb-item');
  if (bc) bc.textContent = item.titulo;

  // Hero bg
  const heroBg = document.getElementById('detail-hero-bg');
  if (heroBg) heroBg.style.backgroundImage = `url('${item.backdrop || item.poster}')`;

  // Poster
  const poster = document.getElementById('detail-poster');
  if (poster) {
    poster.src = item.poster;
    poster.alt = `Póster de ${item.titulo}`;
    poster.onerror = () => { poster.src = 'https://via.placeholder.com/300x450/0d1020/1aff9c?text=Sin+imagen'; };
  }

  // Badge tipo
  const badgeEl = document.getElementById('detail-badge');
  if (badgeEl) {
    badgeEl.className = `badge-cosmic ${getBadgeClass(item.tipo)}`;
    badgeEl.textContent = getTipoLabel(item.tipo);
  }

  // Título
  const titleEl = document.getElementById('detail-title');
  if (titleEl) titleEl.textContent = item.titulo;

  // Tagline (primer género)
  const taglineEl = document.getElementById('detail-tagline');
  if (taglineEl && item.genero?.length) taglineEl.textContent = item.genero.join(' · ');

  // Rating
  const ratingEl = document.getElementById('detail-rating');
  if (ratingEl) ratingEl.innerHTML = `${renderStars(item.rating)} <span class="ms-1 text-gold">${item.rating} / 5</span>`;

  // Meta
  const metaEl = document.getElementById('detail-meta');
  if (metaEl) {
    const authorLabel = getAuthorLabel(item);
    const authorValue = getAuthorField(item);
    const dur = getDurationField(item);
    const fecha = formatDate(item.fecha_agregado);

    metaEl.innerHTML = `
      ${authorLabel ? `<span class="detail-meta-item"><strong>${authorLabel}</strong> ${escapeHtml(authorValue)}</span>` : ''}
      <span class="detail-meta-item"><strong>Año</strong> ${item.anio}</span>
      ${dur ? `<span class="detail-meta-item"><strong>Duración</strong> ${escapeHtml(dur)}</span>` : ''}
      ${fecha ? `<span class="detail-meta-item"><strong>Agregado</strong> ${fecha}</span>` : ''}
    `;
  }

  // Sinopsis
  const sinEl = document.getElementById('detail-sinopsis');
  if (sinEl) sinEl.textContent = item.sinopsis;

  // Tags
  const tagsEl = document.getElementById('detail-tags');
  if (tagsEl && item.tags?.length) {
    tagsEl.innerHTML = item.tags.map(t =>
      `<span class="badge-cosmic badge-rating me-1 mb-1">${escapeHtml(t)}</span>`
    ).join('');
  }

  // Reseña
  const resenaEl = document.getElementById('detail-resena');
  if (resenaEl) resenaEl.textContent = item.resena;

  // Géneros
  const generoEl = document.getElementById('detail-generos');
  if (generoEl && item.genero?.length) {
    generoEl.innerHTML = item.genero.map(g =>
      `<li>${escapeHtml(g)}</li>`
    ).join('');
  }

  // Actores / reparto
  const castEl = document.getElementById('detail-cast');
  if (castEl) {
    if (item.actores && item.actores.length > 0) {
      castEl.innerHTML = item.actores.map(actor => {
        const initials = actor.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
        return `
          <div class="col col-6 col-sm-4 col-md-3">
            <div class="actor-card">
              <div class="actor-avatar">${initials}</div>
              <p class="actor-name">${escapeHtml(actor)}</p>
              <p class="actor-role">Intérprete</p>
            </div>
          </div>`;
      }).join('');
    } else {
      castEl.innerHTML = `<div class="col-12"><p class="text-ghost font-mono" style="font-size:0.8rem;letter-spacing:0.1em;">Sin datos de reparto</p></div>`;
    }
  }

  // Galería
  const galEl = document.getElementById('detail-gallery');
  if (galEl && item.galeria?.length) {
    galEl.innerHTML = item.galeria.map((img, i) => `
      <div class="gallery-item" onclick="openGalleryModal('${img}', '${escapeHtml(item.titulo)}')"
        title="Ver imagen ${i+1}">
        <img src="${img}" alt="Imagen ${i+1} de ${escapeHtml(item.titulo)}"
          onerror="this.parentElement.style.display='none'" loading="lazy">
      </div>`).join('');
  }

  // Comentarios
  renderComments(id);
  initCommentForm(id);

  // Título de la página
  document.title = `${item.titulo} — La Cueva Cósmica`;
}

function openGalleryModal(src, title) {
  const modal = document.getElementById('galleryModal');
  if (!modal) return;
  const img = modal.querySelector('#modal-gallery-img');
  const cap = modal.querySelector('#modal-gallery-caption');
  if (img) img.src = src;
  if (cap) cap.textContent = title;
  const bsModal = new bootstrap.Modal(modal);
  bsModal.show();
}

// COMENTARIOS
function renderComments(itemId) {
  const container = document.getElementById('comments-list');
  if (!container) return;

  const comments = getCommentsForItem(itemId);
  const countEl = document.getElementById('comment-count');
  if (countEl) countEl.textContent = comments.length;

  if (comments.length === 0) {
    container.innerHTML = `
      <div class="no-results py-3">
        <span class="no-results-symbol" style="font-size:2rem;">💬</span>
        <p class="no-results-text" style="font-size:0.9rem;">Sé el primero en dejar tu testimonio cósmico</p>
      </div>`;
    return;
  }

  container.innerHTML = comments.map(c => `
    <div class="comment-item">
      <div class="comment-header">
        <div class="comment-author">
          <div class="comment-author-avatar">${escapeHtml(c.author[0]?.toUpperCase() || '?')}</div>
          ${escapeHtml(c.author)}
        </div>
        <div style="text-align:right">
          <div class="stars-rating" style="font-size:0.75rem;">${'★'.repeat(c.rating)}${'<span class="star-empty">★</span>'.repeat(5-c.rating)}</div>
          <div class="comment-date">${c.date}</div>
        </div>
      </div>
      <p class="comment-text">${escapeHtml(c.text)}</p>
    </div>`).join('');
}

function initCommentForm(itemId) {
  const form = document.getElementById('comment-form');
  if (!form) return;

  // Estrellas interactivas
  const starInputs = form.querySelectorAll('.star-input');
  const starDisplay = form.querySelector('#stars-display');
  let selectedRating = 5;

  starInputs.forEach(star => {
    star.addEventListener('click', () => {
      selectedRating = parseInt(star.dataset.value);
      updateStarDisplay(selectedRating, starInputs);
    });
    star.addEventListener('mouseenter', () => {
      updateStarDisplay(parseInt(star.dataset.value), starInputs, true);
    });
    star.addEventListener('mouseleave', () => {
      updateStarDisplay(selectedRating, starInputs);
    });
    star.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') star.click();
    });
  });

  function updateStarDisplay(val, inputs, hover = false) {
    inputs.forEach(s => {
      const v = parseInt(s.dataset.value);
      s.classList.toggle('active', v <= val);
    });
  }

  updateStarDisplay(selectedRating, starInputs);

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const authorInput = form.querySelector('#comment-author');
    const textInput = form.querySelector('#comment-text');

    const author = authorInput?.value?.trim();
    const text = textInput?.value?.trim();

    if (!author || !text) {
      showFormError(form, 'Por favor completa todos los campos.');
      return;
    }

    if (text.length < 10) {
      showFormError(form, 'Tu comentario debe tener al menos 10 caracteres.');
      return;
    }

    addComment(itemId, author, selectedRating, text);
    renderComments(itemId);

    // Reset form
    form.reset();
    selectedRating = 5;
    updateStarDisplay(5, starInputs);

    showFormSuccess(form, '¡Tu testimonio ha sido registrado en los anales cósmicos!');
  });
}

function showFormError(form, msg) {
  let el = form.querySelector('.form-feedback');
  if (!el) { el = document.createElement('p'); el.className = 'form-feedback'; form.appendChild(el); }
  el.style.color = 'var(--crimson)';
  el.style.fontFamily = 'var(--font-mono)';
  el.style.fontSize = '0.75rem';
  el.style.marginTop = '0.5rem';
  el.textContent = msg;
  setTimeout(() => { if (el.parentNode) el.remove(); }, 3000);
}

function showFormSuccess(form, msg) {
  let el = form.querySelector('.form-feedback');
  if (!el) { el = document.createElement('p'); el.className = 'form-feedback'; form.appendChild(el); }
  el.style.color = 'var(--accent-green)';
  el.style.fontFamily = 'var(--font-mono)';
  el.style.fontSize = '0.75rem';
  el.style.marginTop = '0.5rem';
  el.textContent = msg;
  setTimeout(() => { if (el.parentNode) el.remove(); }, 4000);
}

// INICIALIZACIÓN

document.addEventListener('DOMContentLoaded', () => {
  // Detectar página actual
  const path = window.location.pathname;

  if (path.includes('detalle.html')) {
    initDetail();
  } else if (path.includes('about.html')) {
    // nada especial
  } else {
    initHome();
  }

  // Marcar nav link activo
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && window.location.pathname.endsWith(href.replace('../', '').replace('./', ''))) {
      link.classList.add('active');
    }
  });
});
