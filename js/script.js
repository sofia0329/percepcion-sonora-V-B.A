// PERCEPCIÓN SONORA
// Valparaíso / Buenos Aires
//
// Valparaíso: mañana y tarde agrupadas.
// Buenos Aires: composición ilustrativa del artefacto.
// No se inventan conteos de las piezas fotografiadas.
//
// Comparativa: datos de fichas de ambos sectores.
// dB = media aritmética de promedios por ficha.
//
// Percepciones:
// Valparaíso = encuestas ciudadanas.
// Buenos Aires = evaluaciones del grupo.
// Agrupación BA: 1–2 desagrado, 3 neutralidad, 4–5 agrado.
//
// Se excluyen fichas reconstruidas y nocturnas de BA.
// BP-17/18/19 se consolidan provisionalmente.

const FUENTES = [
  { nombre: "Personas", color: "#FFDA45" },
  { nombre: "Tránsito", color: "#438BFF" },
  { nombre: "Naturaleza", color: "#38E8AD" },
  { nombre: "Portuario", color: "#FF4F78" }
];

const CIUDADES = [
  {
    nombre: "Valparaíso",
    lugares: [
      { nombre: "Muelle Prat", color: "#FF4F78" },
      { nombre: "Plaza Sotomayor", color: "#438BFF" },
      { nombre: "Calle Serrano", color: "#FFDA45" }
    ]
  },
  {
    nombre: "Buenos Aires",
    lugares: [
      { nombre: "Puente de la Mujer", color: "#9AABC6" },
      { nombre: "Plaza de Mayo", color: "#9AABC6" }
    ]
  }
];

// [lugar, hora decimal, categorías predominantes, dB]
const FICHAS_VALPO = [
  [0,14.67,[3,1],64],
  [0,10.13,[1,3],54],
  [0,17.60,[1,3],67],
  [0,17.25,[0],65.4],
  [1,14.93,[1],72],
  [1,10.58,[1],55],
  [1,17.57,[1],71.1],
  [2,15.15,[1],62],
  [2,10.85,[0],55],
  [0,15.67,[0,3],66],
  [0,11.50,[0],62],
  [1,15.92,[1,0],73],
  [2,16.10,[1],74],
  [0,15.50,[0,1,3],69.5],
  [2,16.67,[1],76],
  [0,17.17,[0,3],69],
  [1,17.67,[1],75],
  [2,18.08,[0],72],
  [0,18.50,[1,3],70],
  [1,18.83,[1],78],
  [2,10.75,[0],59],
  [0,11.25,[3,1],63],
  [1,11.67,[1],71],
  [2,11.92,[0],62],
  [0,12.25,[0],60],
  [1,12.58,[2,1],64],
  [0,11.00,[0],75],
  [1,11.33,[1],77],
  [2,11.58,[0],66],
  [0,15.00,[0],65],
  [1,15.25,[1],75],
  [2,13.83,[0],62],
  [0,9.67,[1,0],62],
  [1,10.00,[1],69],
  [2,10.30,[0],62]
];

const FICHAS_BA = [
  {
    lugar: 0,
    id: "BA-M-02",
    cats: [1],
    db: 73,
    agrado: 3,
    fuente: "Vehículos en la ciudad",
    texto: "La gente pasa muy rápido, todos están de paso."
  },
  {
    lugar: 0,
    id: "BA-M-13",
    cats: [0],
    db: 71,
    agrado: 4,
    fuente: "Gente conversando en terrazas",
    texto: "El lugar pasa de ser de paso a ser de quedarse. Más parejas y grupos sentados mirando el dique."
  },
  {
    lugar: 0,
    id: "BA-PI-13",
    cats: [1],
    db: 66,
    agrado: 4,
    fuente: "Vehículos en la ciudad",
    texto: "Empiezan a llegar oficinistas y algunos turistas; casi nadie se detiene."
  },
  {
    lugar: 1,
    id: "BA-PI-01",
    cats: [1],
    db: 72,
    agrado: 3,
    fuente: "Autos pasando",
    texto: "Hay cambios repentinos según el tránsito: con el semáforo en rojo los autos se detienen y se escucha un lapso de silencio."
  },
  {
    lugar: 1,
    id: "BA-PI-12",
    cats: [1],
    db: 74,
    agrado: 2,
    fuente: "Autos pasando",
    texto: "La plaza se usa para pasar y también para expresarse; el sonido cambia de carácter según dónde uno se pare."
  }
];

// 0 agrado · 1 neutralidad · 2 desagrado.
// “Me gusta un poco” se incluye en agrado.
const VALORACIONES_VALPO = [
  [0,0,0,0,0,0,0],
  [2,2,1,2,2,0],
  [1,1,0,0,0]
];

const FRASES_VALPO = [
  [
    {
      texto: "Aunque estén varias cosas pasando... resulta muy agradable estar aquí tranquilo y ver el mar.",
      cats: [],
      grupo: 0,
      valor: "Me gusta un poco",
      id: "MP-21OCT-SV-A"
    },
    {
      texto: "No hay tanto bullicio de la gente.",
      cats: [0],
      grupo: 0,
      valor: "Me gusta un poco",
      id: "MP-21OCT-SV-D"
    },
    {
      texto: "Igual es muy agradable estar aquí, no es algo que me haga querer irme.",
      cats: [],
      grupo: 0,
      valor: "Me gusta",
      id: "CS-21OCT-SV-N"
    }
  ],
  [
    {
      texto: "Semáforos, vehículos, bocinas, motos y micros.",
      cats: [1],
      grupo: 2,
      valor: "Me incomoda un poco",
      id: "PS-21OCT-SV-F"
    },
    {
      texto: "Son muchos sonidos pasando a la vez.",
      cats: [],
      grupo: 2,
      valor: "Me incomoda un poco",
      id: "PS-21OCT-SV-I"
    },
    {
      texto: "Primera vez en la plaza, harto movimiento pero resulta ameno.",
      cats: [],
      grupo: 0,
      valor: "Me gusta",
      id: "CS-21OCT-SV-O"
    }
  ],
  [
    {
      texto: "Son solo murmullos de todos hablando.",
      cats: [0],
      grupo: 0,
      valor: "Me gusta",
      id: "CS-21OCT-SV-L"
    },
    {
      texto: "En Serrano hay más tranquilidad comparado con el tránsito y bocinazos de Sotomayor.",
      cats: [],
      grupo: 1,
      valor: "Me da igual",
      id: "CS-21OCT-SV-J"
    }
  ]
];

const GRUPOS = [
  { nombre: "Agrado", color: "#7BD8B5" },
  { nombre: "Neutralidad", color: "#A8B5CC" },
  { nombre: "Desagrado", color: "#E58CA6" }
];

let sVista = "inicio";
let sCiudad = 0;
let sLugar = 0;
let sFiltro = -1;

let sRegistro = false;
let sPercepcion = false;

let sCompDatos = false;
let sCompPercepcion = false;
let sCompValpo = 0;
let sCompBA = 0;

let sOpinion = -1;
let sOpinionComp = [-1, -1];

let sPaginaFrase = 0;
let sPaginaComp = [0, 0];
let sPaginaFicha = 0;

let sTiempo = 0;
let sControles = [];
let sTransicion = null;
let sExpansion = null;

// CONFIGURACIÓN

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  textFont("Arial");
}

function draw() {
  const dt = min(deltaTime / 1000, 0.05);
  sTiempo += dt;

  if (sTransicion) {
    dibujarTransicionSonora();
    sControles = [];
    cursor(ARROW);
    return;
  }

  dibujarVistaSonora();

  if (sExpansion) {
    dibujarExpansionSonora(dt);
    sControles = [];
  }

  cursor(
    !sExpansion &&
    sControles.some(z => contieneSonora(z, mouseX, mouseY))
      ? HAND : ARROW
  );
}

function dibujarVistaSonora() {
  background("#060A13");
  sControles = [];

  if (sVista === "inicio") inicioSonoro();
  if (sVista === "ciudades") ciudadesSonoras();
  if (sVista === "lugares") lugaresSonoros();
  if (sVista === "sector") sectorSonoro();
  if (sVista === "comparar") comparativaSonora();
}

// TRANSICIONES

function nivelSonoro(vista) {
  return {
    inicio: 0,
    ciudades: 1,
    lugares: 2,
    comparar: 2,
    sector: 3
  }[vista];
}

function navegarSonoro(destino, preparar) {
  if (
    sTransicion ||
    sExpansion ||
    destino === sVista
  ) return;

  const anterior = get();
  const origen = sVista;

  if (preparar) preparar();

  sVista = destino;

  sTransicion = {
    anterior,
    siguiente: null,
    inicio: 0,
    direccion:
      nivelSonoro(destino) > nivelSonoro(origen) ? 1 : -1
  };

  sControles = [];
}

function dibujarTransicionSonora() {
  const t = sTransicion;

  if (!t.siguiente) {
    dibujarVistaSonora();
    t.siguiente = get();
    t.inicio = millis();
  }

  const p = constrain((millis() - t.inicio) / 800, 0, 1);
  const suave = p * p * (3 - 2 * p);

  background("#060A13");

  push();
  imageMode(CORNER);
  noTint();

  image(
    t.anterior,
    0,
    -t.direccion * height * suave,
    width,
    height
  );

  image(
    t.siguiente,
    0,
    t.direccion * height * (1 - suave),
    width,
    height
  );

  pop();

  if (p >= 1) sTransicion = null;
}

// MANCHAS Y ONDAS

function formaSonora(a, semilla) {
  return 1
    + sin(a * 3 + semilla + sTiempo * 0.20) * 0.11
    + sin(a * 5 - semilla - sTiempo * 0.13) * 0.045
    + cos(a * 2 + semilla) * 0.055;
}

function rutaSonora(ctx, x, y, r, semilla) {
  ctx.beginPath();

  for (let j = 0; j <= 64; j++) {
    const a = j / 64 * TWO_PI;
    const rr = r * formaSonora(a, semilla);
    const px = x + cos(a) * rr;
    const py = y + sin(a) * rr;

    if (j === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }

  ctx.closePath();
}

function manchaSonora(
  x, y, r, hex, opacidad, semilla, anillos = true
) {
  const ctx = drawingContext;
  const c = color(hex);
  const rgb = `${red(c)},${green(c)},${blue(c)}`;
  const tinta = a => `rgba(${rgb},${a * opacidad})`;

  ctx.save();
  ctx.filter = `blur(${max(2, r * 0.035)}px)`;

  const grad = ctx.createRadialGradient(
    x - r * 0.1, y - r * 0.08, 0,
    x, y, r * 1.18
  );

  grad.addColorStop(0, tinta(0.92));
  grad.addColorStop(0.46, tinta(0.82));
  grad.addColorStop(0.75, tinta(0.52));
  grad.addColorStop(0.94, tinta(0.15));
  grad.addColorStop(1, tinta(0));

  ctx.fillStyle = grad;
  rutaSonora(ctx, x, y, r, semilla);
  ctx.fill();
  ctx.filter = "none";

  if (anillos && r > 25 && opacidad > 0.12) {
    ctx.save();
    rutaSonora(ctx, x, y, r, semilla);
    ctx.clip();

    ctx.filter = `blur(${max(1.7, r * 0.023)}px)`;
    ctx.lineCap = "round";

    for (let k = 0; k < 5; k++) {
      const p = restoSonoro(
        sTiempo * 0.11 + k / 5 + semilla * 0.08, 1
      );

      const fuerza = min(1, p / 0.12) * pow(1 - p, 0.7);

      for (let j = 0; j < 36; j++) {
        const a = j / 36 * TWO_PI;
        const b = (j + 1) / 36 * TWO_PI;

        const ra = p * r * (
          formaSonora(a, semilla) + sin(a * 4 + k) * 0.025
        );

        const rb = p * r * (
          formaSonora(b, semilla) + sin(b * 4 + k) * 0.025
        );

        const variacion = 0.25 + 0.75 * (
          0.5 + 0.5 * sin(
            a * 3 + semilla + k + sTiempo * 0.3
          )
        );

        ctx.strokeStyle =
          `rgba(${rgb},${fuerza * variacion * opacidad * 0.30})`;

        ctx.lineWidth = max(2, r * 0.025);
        ctx.beginPath();
        ctx.moveTo(x + cos(a) * ra, y + sin(a) * ra);
        ctx.lineTo(x + cos(b) * rb, y + sin(b) * rb);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  ctx.restore();
}

// INICIO

function inicioSonoro() {
  const base = min(width, height);
  const radios = [base * 0.13, base * 0.19, base * 0.26];
  const margen = base * 0.42;
  const recorrido = width + margen * 2;

  for (let i = 0; i < 8; i++) {
    const sentido = i % 2 === 0 ? 1 : -1;

    const avance = restoSonoro(
      i / 8 + sTiempo * (0.033 + i % 3 * 0.008) * sentido,
      1
    );

    manchaSonora(
      avance * recorrido - margen,
      height * 0.50,
      radios[i % 3],
      FUENTES[i % 4].color,
      0.72,
      i * 1.3
    );
  }

  textoSonoro(
    "PERCEPCIÓN SONORA",
    width / 2, height * 0.13,
    12, "#ADBCD1"
  );

  const ctx = drawingContext;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.95)";
  ctx.shadowBlur = 24;

  let tam = min(88, width * 0.074);
  textStyle(BOLD);
  textSize(tam);

  while (
    textWidth("caracterizan cada lugar?") > width * 0.92 &&
    tam > 12
  ) {
    tam--;
    textSize(tam);
  }

  textoSonoro(
    "¿Qué sonidos",
    width / 2, height * 0.43,
    tam, "#F5F6FA", true
  );

  textoSonoro(
    "caracterizan cada lugar?",
    width / 2, height * 0.43 + tam * 1.2,
    tam, "#F5F6FA", true
  );

  ctx.restore();

  botonSonoro(
    "Explorar",
    width / 2, height * 0.85,
    () => navegarSonoro("ciudades")
  );
}

// CIUDADES

function ciudadesSonoras() {
  enlaceSonoro(
    "‹ Inicio", 60, 28,
    () => navegarSonoro("inicio")
  );

  textoSonoro(
    "Dos ciudades, distintas maneras de escuchar",
    width / 2, height * 0.16,
    constrain(width * 0.031, 16, 37),
    "#F1F4FA", true
  );

  const r = min(width * 0.18, height * 0.21);
  const y = height * 0.46;

  [
    { nombre: "Valparaíso", color: "#438BFF", x: width * 0.29 },
    { nombre: "Buenos Aires", color: "#38E8AD", x: width * 0.71 }
  ].forEach((opcion, i) => {
    const encima =
      dist(mouseX, mouseY, opcion.x, y) < r * 1.1;

    manchaSonora(
      opcion.x, y, r * (encima ? 1.08 : 1),
      opcion.color, 0.88, i * 2.4
    );

    textoSonoro(
      opcion.nombre,
      opcion.x, y + r * 1.25 + 26,
      constrain(width * 0.024, 15, 29),
      "#EFF3FB", true
    );

    zonaCircularSonora(opcion.x, y, r * 1.1, () => {
      navegarSonoro("lugares", () => sCiudad = i);
    });
  });

  botonSonoro(
    "¿Quieres ver la comparación de ambas ciudades?",
    width / 2, height * 0.87,
    () => navegarSonoro("comparar", () => {
      sFiltro = -1;
      sCompDatos = false;
      sCompPercepcion = false;
      sOpinionComp = [-1, -1];
      sPaginaComp = [0, 0];
    })
  );
}

// LUGARES

function lugaresSonoros() {
  enlaceSonoro(
    "‹ Ciudades", 70, 28,
    () => navegarSonoro("ciudades")
  );

  const ciudad = CIUDADES[sCiudad];

  textoSonoro(
    ciudad.nombre,
    width / 2, height * 0.16,
    constrain(width * 0.04, 25, 46),
    "#F1F4FA", true
  );

  textoSonoro(
    sCiudad === 0
      ? "Selecciona un sector"
      : "Una jornada del artefacto en cada lugar",
    width / 2, height * 0.25,
    width < 600 ? 10 : 13,
    "#A8B6CA"
  );

  const cantidad = ciudad.lugares.length;
  const r = min(width / (cantidad * 2.6), height * 0.21);
  const y = height * 0.52;

  ciudad.lugares.forEach((lugar, i) => {
    const x = width * (i + 0.5) / cantidad;
    const encima = dist(mouseX, mouseY, x, y) < r * 1.1;

    if (sCiudad === 0) {
      manchaSonora(
        x, y, r * (encima ? 1.1 : 1),
        lugar.color, 0.95, i * 2.3
      );
    } else {
      grupoArtefactoSonoro(
        i, x, y, r * 2.1, r * 1.8, 0.90, false
      );
    }

    textoSonoro(
      lugar.nombre,
      x, y + r * 1.3 + 25,
      constrain(width * 0.018, 11, 23),
      "#F1F4FA", true
    );

    zonaCircularSonora(x, y, r * 1.15, () => {
      sLugar = i;
      sFiltro = -1;
      sRegistro = false;
      sPercepcion = false;
      sOpinion = -1;
      sPaginaFrase = 0;
      sPaginaFicha = 0;

      sExpansion = {
        x, y, r,
        color: lugar.color,
        semilla: i * 2.3,
        progreso: 0
      };
    });
  });
}

function dibujarExpansionSonora(dt) {
  sExpansion.progreso = min(
    1, sExpansion.progreso + dt / 1.05
  );

  const p = sExpansion.progreso;
  const suave = p * p * (3 - 2 * p);

  manchaSonora(
    lerp(sExpansion.x, width / 2, suave),
    lerp(sExpansion.y, height / 2, suave),
    lerp(
      sExpansion.r,
      Math.hypot(width, height) * 1.8,
      suave
    ),
    sExpansion.color,
    1,
    sExpansion.semilla
  );

  if (p > 0.7) {
    noStroke();
    fill(6, 10, 19, map(p, 0.7, 1, 0, 255));
    rect(0, 0, width, height);
  }

  if (p >= 1) {
    sExpansion = null;
    sVista = "sector";
  }
}

// CÁLCULOS

function resumenSonoro(ciudad, lugar, periodo = null) {
  const filas = ciudad === 0
    ? FICHAS_VALPO
        .filter(f =>
          f[0] === lugar &&
          (
            periodo === null ||
            (f[1] < 13 ? 0 : 1) === periodo
          )
        )
        .map(f => ({ cats: f[2], db: f[3] }))
    : FICHAS_BA.filter(f => f.lugar === lugar);

  const frecuencias = FUENTES.map((_, cat) =>
    filas.length
      ? filas.filter(f => f.cats.includes(cat)).length /
        filas.length
      : 0
  );

  const db = filas.length
    ? filas.reduce((s, f) => s + f.db, 0) / filas.length
    : null;

  return { frecuencias, db };
}

function porcentajesOpinionSonora(ciudad, lugar) {
  const valores = ciudad === 0
    ? VALORACIONES_VALPO[lugar]
    : FICHAS_BA
        .filter(f => f.lugar === lugar)
        .map(f => f.agrado <= 2 ? 2 : f.agrado === 3 ? 1 : 0);

  return [0, 1, 2].map(grupo =>
    valores.length
      ? valores.filter(v => v === grupo).length / valores.length
      : 0
  );
}

function frasesOpinionSonora(ciudad, lugar, grupo) {
  let frases;

  if (ciudad === 0) {
    frases = FRASES_VALPO[lugar].map(f => ({
      texto: f.texto,
      grupo: f.grupo,
      valor: f.valor,
      id: f.id
    }));
  } else {
    frases = FICHAS_BA
      .filter(f => f.lugar === lugar)
      .map(f => ({
        texto: f.texto,
        grupo: f.agrado <= 2 ? 2 : f.agrado === 3 ? 1 : 0,
        valor: `Agrado del observador: ${f.agrado}/5`,
        id: f.id
      }));
  }

  if (grupo !== -1) {
    frases = frases.filter(f => f.grupo === grupo);
  }

  return frases;
}

// NUBES DE MANCHAS

function grupoFichasSonoro(
  resumen, x, y, w, h,
  atenuado = false, interactivo = true
) {
  const categorias = [];

  resumen.frecuencias.forEach((f, cat) => {
    for (let j = 0; j < round(f * 10); j++) {
      categorias.push(cat);
    }
  });

  const elementos = categorias
    .map((cat, i) => ({
      cat,
      clave: restoSonoro(i * 0.618033 + cat * 0.217, 1)
    }))
    .sort((a, b) => a.clave - b.clave)
    .map((item, i) => {
      const a = i * 2.399963;
      const d = sqrt((i + 0.6) / categorias.length);

      return {
        cat: item.cat,
        x: cos(a) * d * 0.36,
        y: sin(a) * d * 0.29,
        r: [0.105, 0.12, 0.135][i % 3],
        semilla: i * 0.83 + item.cat * 2
      };
    })
    .sort((a, b) =>
      Number(a.cat === sFiltro) - Number(b.cat === sFiltro)
    );

  elementos.forEach(m => {
    const px = x + m.x * w + sin(sTiempo * 0.28 + m.semilla) * 3;
    const py = y + m.y * h;
    const r = min(w, h) * m.r;
    const activa = sFiltro === -1 || sFiltro === m.cat;

    const opacidad = atenuado
      ? (activa ? 0.25 : 0.05)
      : (activa ? 0.91 : 0.12);

    manchaSonora(
      px, py, r, FUENTES[m.cat].color,
      opacidad, m.semilla
    );

    if (interactivo && !atenuado && activa) {
      zonaCircularSonora(
        px, py, r,
        () => seleccionarFuenteSonora(m.cat)
      );
    }
  });
}

function grupoArtefactoSonoro(
  lugar, x, y, w, h, opacidad, interactivo = true
) {
  // Misma cantidad ilustrativa por categoría.
  // No equivale al conteo de las fotografías.
  const elementos = [];

  for (let cat = 0; cat < 4; cat++) {
    for (let j = 0; j < 3; j++) {
      const i = cat * 3 + j;
      const a = i * 2.399963 + lugar * 0.7;
      const d = sqrt((i + 0.7) / 12);

      elementos.push({
        cat,
        x: cos(a) * d * 0.35,
        y: sin(a) * d * 0.28,
        r: [0.13, 0.15, 0.12][j],
        semilla: i * 0.83
      });
    }
  }

  elementos.sort((a, b) =>
    Number(a.cat === sFiltro) - Number(b.cat === sFiltro)
  );

  elementos.forEach(m => {
    const activa = sFiltro === -1 || sFiltro === m.cat;
    const px = x + m.x * w + sin(sTiempo * 0.25 + m.semilla) * 3;
    const py = y + m.y * h;
    const r = min(w, h) * m.r;

    manchaSonora(
      px, py, r, FUENTES[m.cat].color,
      opacidad * (activa ? 1 : 0.15),
      m.semilla
    );

    if (interactivo && activa) {
      zonaCircularSonora(
        px, py, r,
        () => seleccionarFuenteSonora(m.cat)
      );
    }
  });
}

// SECTOR INDIVIDUAL

function sectorSonoro() {
  const abierta = sRegistro || sPercepcion;
  fondoSectorSonoro(abierta);

  if (abierta) {
    noStroke();
    fill(6, 10, 19, 110);
    rect(0, height * 0.23, width, height * 0.77);
  }

  enlaceSonoro(
    "‹ Sectores", 70, 28,
    () => navegarSonoro("lugares")
  );

  textoSonoro(
    CIUDADES[sCiudad].lugares[sLugar].nombre,
    width / 2, height * 0.085,
    constrain(width * 0.032, 22, 38),
    "#F2F5FB", true
  );

  botonSonoro(
    "Datos del registro",
    width * 0.33, height * 0.17,
    () => sRegistro = !sRegistro,
    sRegistro
  );

  botonSonoro(
    "Cómo se percibió",
    width * 0.68, height * 0.17,
    () => sPercepcion = !sPercepcion,
    sPercepcion
  );

  if (!abierta) {
    leyendaSonora(height * 0.83);

    textoSonoro(
      sCiudad === 0
        ? "Abre una capa o combina las dos."
        : "Una jornada del artefacto · Composición ilustrativa",
      width / 2, height * 0.94,
      width < 600 ? 9 : 12,
      "#92A3BD"
    );

    return;
  }

  const y = height * 0.29;
  const h = height * 0.57;

  if (sRegistro && sPercepcion) {
    stroke(75, 92, 118, 90);
    strokeWeight(1);
    line(width / 2, height * 0.25, width / 2, height * 0.91);
    noStroke();

    panelRegistroSonoro({
      x: width * 0.25, w: width * 0.44, y, h
    });

    panelOpinionSonora({
      x: width * 0.75, w: width * 0.43, y, h
    });
  } else {
    const panel = {
      x: width / 2, w: min(width * 0.84, 1000), y, h
    };

    if (sRegistro) panelRegistroSonoro(panel);
    else panelOpinionSonora(panel);
  }

  leyendaSonora(height * 0.95);

  if (sFiltro !== -1) {
    enlaceSonoro("Ver todos", width - 65, 28, () => {
      sFiltro = -1;
    });
  }
}

function fondoSectorSonoro(atenuado) {
  if (sCiudad === 1) {
    grupoArtefactoSonoro(
      sLugar, width / 2, height * 0.49,
      width * 0.78, height * 0.55,
      atenuado ? 0.25 : 0.92,
      !atenuado
    );

    if (!atenuado) {
      textoSonoro(
        "Registro del artefacto",
        width / 2, height * 0.29,
        19, "#D6E1F2", true
      );

      textoSonoro(
        "Cuatro colores presentes · Sin conteo digitalizado",
        width / 2, height * 0.73,
        width < 600 ? 9 : 12,
        "#8D9FBA"
      );
    }

    return;
  }

  for (let periodo = 0; periodo < 2; periodo++) {
    const x = width * (periodo === 0 ? 0.26 : 0.74);
    const resumen = resumenSonoro(0, sLugar, periodo);

    if (!atenuado) {
      textoSonoro(
        periodo === 0 ? "Mañana" : "Tarde",
        x, height * 0.30,
        constrain(width * 0.027, 18, 29),
        "#E8EDF7", true
      );
    }

    grupoFichasSonoro(
      resumen, x, height * 0.49,
      width * 0.43, height * 0.43,
      atenuado, !atenuado
    );

    if (!atenuado) {
      textoSonoro(
        `${resumen.db.toFixed(1)} dB`,
        x, height * 0.70, 19, "#B9C6DB"
      );

      textoSonoro(
        "Media de promedios por ficha",
        x, height * 0.745,
        width < 600 ? 8 : 11,
        "#7E90AD"
      );
    }
  }
}

// DATOS INDIVIDUALES

function panelRegistroSonoro(p) {
  textoSonoro(
    "Datos del registro", p.x, p.y,
    constrain(p.w * 0.055, 15, 24),
    "#F0F4FA", true
  );

  if (sCiudad === 1) {
    registroBuenosAiresSonoro(p);
    return;
  }

  textoSonoro(
    "Frecuencia relativa de aparición (%)",
    p.x, p.y + p.h * 0.10,
    constrain(p.w * 0.028, 8, 12),
    "#96A8C1"
  );

  const xEtiqueta = p.x - p.w * 0.28;
  const xAM = p.x + p.w * 0.14;
  const xPM = p.x + p.w * 0.38;

  textoSonoro(
    "Mañana", xAM, p.y + p.h * 0.23,
    constrain(p.w * 0.034, 10, 15),
    "#D5E0F0", true
  );

  textoSonoro(
    "Tarde", xPM, p.y + p.h * 0.23,
    constrain(p.w * 0.034, 10, 15),
    "#D5E0F0", true
  );

  const am = resumenSonoro(0, sLugar, 0);
  const pm = resumenSonoro(0, sLugar, 1);

  FUENTES.forEach((f, i) => {
    const y = p.y + p.h * (0.36 + i * 0.13);
    const activa = sFiltro === -1 || sFiltro === i;
    const c = activa ? f.color : "#586780";

    textoSonoro(
      f.nombre, xEtiqueta, y,
      constrain(p.w * 0.037, 10, 17),
      c, sFiltro === i
    );

    textoSonoro(
      `${round(am.frecuencias[i] * 100)}%`,
      xAM, y,
      constrain(p.w * 0.049, 14, 23),
      c, true
    );

    textoSonoro(
      `${round(pm.frecuencias[i] * 100)}%`,
      xPM, y,
      constrain(p.w * 0.049, 14, 23),
      c, true
    );

    zonaRectSonora(
      p.x - p.w / 2, y - p.h * 0.055,
      p.w, p.h * 0.11,
      () => seleccionarFuenteSonora(i)
    );
  });

  textoSonoro(
    "Una ficha puede incluir varias categorías.",
    p.x, p.y + p.h * 0.95,
    constrain(p.w * 0.025, 8, 11),
    "#8799B5"
  );
}

function registroBuenosAiresSonoro(p) {
  textoSonoro(
    "Artefacto · Jornada en este lugar",
    p.x, p.y + p.h * 0.10,
    constrain(p.w * 0.028, 8, 12),
    "#96A8C1"
  );

  FUENTES.forEach((f, i) => {
    const y = p.y + p.h * (0.24 + i * 0.105);
    const activa = sFiltro === -1 || sFiltro === i;
    const c = activa ? f.color : "#586780";

    textoSonoro(
      f.nombre, p.x - p.w * 0.23, y,
      constrain(p.w * 0.036, 10, 16),
      c, sFiltro === i
    );

    textoSonoro(
      "Presente", p.x + p.w * 0.25, y,
      constrain(p.w * 0.033, 10, 15), c
    );

    zonaRectSonora(
      p.x - p.w / 2, y - p.h * 0.045,
      p.w, p.h * 0.09,
      () => seleccionarFuenteSonora(i)
    );
  });

  const fichas = FICHAS_BA.filter(f => f.lugar === sLugar);
  const ficha = fichas[restoSonoro(sPaginaFicha, fichas.length)];

  textoSonoro(
    "Ficha de terreno de apoyo",
    p.x, p.y + p.h * 0.69,
    constrain(p.w * 0.030, 9, 13),
    "#AABAD2", true
  );

  textStyle(NORMAL);
  textSize(constrain(p.w * 0.032, 10, 15));

  parrafoSonoro(
    `${ficha.fuente} · ${ficha.db} dB`,
    p.x, p.y + p.h * 0.78,
    p.w * 0.91, "#D1DDED"
  );

  botonSonoro(
    "Otra ficha",
    p.x, p.y + p.h * 0.88,
    () => sPaginaFicha++
  );

  textoSonoro(
    `${ficha.id} · Medición de esa ficha`,
    p.x, p.y + p.h * 0.98,
    constrain(p.w * 0.024, 8, 10),
    "#7C90AD"
  );
}

// CARITAS

function dibujarCaraSonora(
  x, y, r, grupo, hex, opacidad, seleccionada = false
) {
  const ctx = drawingContext;
  const c = color(hex);
  const rgb = `${red(c)},${green(c)},${blue(c)}`;

  ctx.save();
  ctx.fillStyle = `rgba(${rgb},${0.10 + opacidad * 0.16})`;
  ctx.strokeStyle = `rgba(${rgb},${opacidad})`;
  ctx.lineWidth = seleccionada ? 2.3 : 1.5;

  ctx.beginPath();
  ctx.arc(x, y, r, 0, TWO_PI);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = `rgba(${rgb},${opacidad})`;

  for (const lado of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(
      x + lado * r * 0.30,
      y - r * 0.20,
      max(1, r * 0.085),
      0, TWO_PI
    );
    ctx.fill();
  }

  ctx.beginPath();

  if (grupo === 0) {
    ctx.moveTo(x - r * 0.38, y + r * 0.15);
    ctx.quadraticCurveTo(
      x, y + r * 0.65,
      x + r * 0.38, y + r * 0.15
    );
  } else if (grupo === 1) {
    ctx.moveTo(x - r * 0.32, y + r * 0.30);
    ctx.lineTo(x + r * 0.32, y + r * 0.30);
  } else {
    ctx.moveTo(x - r * 0.38, y + r * 0.42);
    ctx.quadraticCurveTo(
      x, y - r * 0.03,
      x + r * 0.38, y + r * 0.42
    );
  }

  ctx.stroke();
  ctx.restore();
}

function filaCarasSonoras(
  ciudad, lugar, x, y, w, r,
  seleccion, accion, compacta = false
) {
  const porcentajes = porcentajesOpinionSonora(ciudad, lugar);

  GRUPOS.forEach((grupo, i) => {
    const cx = x + (i - 1) * w * 0.32;
    const activa = seleccion === i;

    dibujarCaraSonora(
      cx, y,
      r * (activa ? 1.10 : 1),
      i, grupo.color,
      0.25 + porcentajes[i] * 0.75,
      activa
    );

    textoSonoro(
      `${round(porcentajes[i] * 100)}%`,
      cx, y + r + (compacta ? 9 : 15),
      compacta ? 10 : 14,
      grupo.color, true
    );

    textoSonoro(
      grupo.nombre,
      cx, y + r + (compacta ? 23 : 34),
      compacta ? 8 : 10,
      "#92A5C0"
    );

    zonaRectSonora(
      cx - w * 0.14,
      y - r - 8,
      w * 0.28,
      r * 2 + (compacta ? 39 : 51),
      () => accion(i)
    );
  });
}

// PERCEPCIÓN INDIVIDUAL

function panelOpinionSonora(p) {
  textoSonoro(
    "Cómo se percibió", p.x, p.y,
    constrain(p.w * 0.055, 15, 24),
    "#F0F4FA", true
  );

  textoSonoro(
    sCiudad === 0
      ? "Encuestas ciudadanas"
      : "Evaluaciones del grupo en las fichas",
    p.x, p.y + p.h * 0.10,
    constrain(p.w * 0.027, 8, 12),
    "#96A8C1"
  );

  const radio = min(p.w * 0.065, p.h * 0.072);

  filaCarasSonoras(
    sCiudad, sLugar,
    p.x, p.y + p.h * 0.27,
    p.w * 0.88,
    radio,
    sOpinion,
    grupo => {
      sOpinion = sOpinion === grupo ? -1 : grupo;
      sPaginaFrase = 0;
    }
  );

  if (sOpinion === -1) {
    textoSonoro(
      "Toca una cara para leer una experiencia.",
      p.x, p.y + p.h * 0.64,
      constrain(p.w * 0.032, 10, 15),
      "#90A4C0"
    );
  } else {
    const frases = frasesOpinionSonora(sCiudad, sLugar, sOpinion);

    if (frases.length) {
      const frase = frases[
        restoSonoro(sPaginaFrase, frases.length)
      ];

      textStyle(NORMAL);
      textSize(constrain(p.w * 0.043, 12, 21));

      parrafoSonoro(
        `“${frase.texto}”`,
        p.x, p.y + p.h * 0.64,
        p.w * 0.90, "#E0E8F5"
      );

      textoSonoro(
        frase.valor,
        p.x, p.y + p.h * 0.82,
        constrain(p.w * 0.029, 9, 14),
        GRUPOS[sOpinion].color, true
      );

      if (frases.length > 1) {
        enlaceSonoro(
          "Otra frase",
          p.x, p.y + p.h * 0.91,
          () => sPaginaFrase++
        );
      }

      textoSonoro(
        frase.id,
        p.x, p.y + p.h * 0.99,
        constrain(p.w * 0.024, 8, 10),
        "#7185A4"
      );
    } else {
      textStyle(NORMAL);
      textSize(constrain(p.w * 0.034, 10, 16));

      parrafoSonoro(
        "Sin frase seleccionada disponible para esta valoración.",
        p.x, p.y + p.h * 0.66,
        p.w * 0.88, "#9BAEC7"
      );
    }
  }

  textoSonoro(
    sCiudad === 0
      ? "Valoración del sector · Sin asignación horaria"
      : "1–2 desagrado · 3 neutralidad · 4–5 agrado",
    p.x, p.y + p.h * 1.065,
    constrain(p.w * 0.021, 7, 10),
    "#7185A4"
  );
}

// COMPARATIVA

function comparativaSonora() {
  const abierta = sCompDatos || sCompPercepcion;

  fondoComparativaSonora(abierta);

  if (abierta) {
    noStroke();
    fill(6, 10, 19, 180);
    rect(0, height * 0.34, width, height * 0.66);
  }

  enlaceSonoro(
    "‹ Ciudades", 70, 28,
    () => navegarSonoro("ciudades")
  );

  textoSonoro(
    "Comparar los paisajes sonoros",
    width / 2, height * 0.09,
    constrain(width * 0.031, 18, 36),
    "#F2F5FB", true
  );

  botonSonoro(
    "Datos del registro",
    width * 0.33, height * 0.18,
    () => sCompDatos = !sCompDatos,
    sCompDatos
  );

  botonSonoro(
    "Cómo se percibió",
    width * 0.68, height * 0.18,
    () => sCompPercepcion = !sCompPercepcion,
    sCompPercepcion
  );

  textoSonoro(
    "Valparaíso",
    width * 0.25, height * 0.30,
    constrain(width * 0.022, 15, 26),
    "#DCE6F5", true
  );

  textoSonoro(
    "Buenos Aires",
    width * 0.75, height * 0.30,
    constrain(width * 0.022, 15, 26),
    "#DCE6F5", true
  );

  if (!abierta) {
    selectoresComparacionSonora(height * 0.72);

    textoSonoro(
      "Fichas · Mañana y tarde agrupadas",
      width * 0.25, height * 0.80,
      width < 650 ? 8 : 12,
      "#8FA1BC"
    );

    textoSonoro(
      "Artefacto · Una jornada",
      width * 0.75, height * 0.80,
      width < 650 ? 8 : 12,
      "#8FA1BC"
    );

    textoSonoro(
      "Abre una capa o combina las dos.",
      width / 2, height * 0.93,
      width < 650 ? 10 : 13,
      "#9FB0C9"
    );

    return;
  }

  stroke(56, 74, 100, 100);
  strokeWeight(1);
  line(width / 2, height * 0.35, width / 2, height * 0.86);
  noStroke();

  const ambas = sCompDatos && sCompPercepcion;

  if (sCompDatos) {
    datosVisualesComparados(
      height * 0.37,
      ambas ? height * 0.255 : height * 0.44
    );
  }

  if (sCompPercepcion) {
    opinionesVisualesComparadas(
      ambas ? height * 0.68 : height * 0.39,
      ambas ? height * 0.18 : height * 0.43,
      ambas
    );
  }

  selectoresComparacionSonora(height * 0.925);

  textoSonoro(
    "Sectores seleccionados · Encuestas y evaluaciones del grupo tienen distinto origen",
    width / 2, height * 0.985,
    width < 650 ? 7 : 10,
    "#7286A5"
  );
}

function fondoComparativaSonora(atenuado) {
  grupoFichasSonoro(
    resumenSonoro(0, sCompValpo),
    width * 0.25, height * 0.53,
    width * 0.40, height * 0.33,
    atenuado, false
  );

  grupoArtefactoSonoro(
    sCompBA,
    width * 0.75, height * 0.53,
    width * 0.40, height * 0.33,
    atenuado ? 0.22 : 0.90,
    false
  );
}

function selectoresComparacionSonora(y) {
  botonSonoro(
    CIUDADES[0].lugares[sCompValpo].nombre + " ›",
    width * 0.25, y,
    () => {
      sCompValpo = (sCompValpo + 1) % 3;
      sOpinionComp[0] = -1;
      sPaginaComp[0] = 0;
    }
  );

  botonSonoro(
    CIUDADES[1].lugares[sCompBA].nombre + " ›",
    width * 0.75, y,
    () => {
      sCompBA = (sCompBA + 1) % 2;
      sOpinionComp[1] = -1;
      sPaginaComp[1] = 0;
    }
  );
}

// FUENTES COMPARADAS COMO MANCHAS

function datosVisualesComparados(y, alto) {
  const compacta = sCompDatos && sCompPercepcion;

  const resumenes = [
    resumenSonoro(0, sCompValpo),
    resumenSonoro(1, sCompBA)
  ];

  const radioMax = min(width * 0.057, alto * 0.19);

  resumenes.forEach((resumen, ciudad) => {
    const centroX = width * (ciudad === 0 ? 0.25 : 0.75);

    textoSonoro(
      `${resumen.db.toFixed(1)} dB`,
      centroX, y,
      compacta ? 16 : 23,
      "#9DAFC9"
    );

    FUENTES.forEach((fuente, categoria) => {
      const columna = categoria % 2;
      const fila = floor(categoria / 2);

      const x = centroX +
        (columna === 0 ? -1 : 1) * width * 0.105;

      const cy = y + alto * (fila === 0 ? 0.30 : 0.73);
      const frecuencia = resumen.frecuencias[categoria];

      // Área proporcional a la frecuencia.
      const radio = radioMax * sqrt(frecuencia);

      const encima =
        dist(mouseX, mouseY, x, cy) < radioMax * 1.15;

      const seleccionada = sFiltro === categoria;
      const activa = sFiltro === -1 || seleccionada;

      if (frecuencia > 0) {
        manchaSonora(
          x, cy, radio, fuente.color,
          activa ? 0.98 : 0.20,
          categoria * 1.7 + ciudad
        );
      } else {
        stroke(activa ? fuente.color : "#3B465C");
        strokeWeight(1.5);
        line(x - 5, cy, x + 5, cy);
        noStroke();
      }

      if (encima || seleccionada) {
        const ctx = drawingContext;
        ctx.save();
        ctx.shadowColor = "#060A13";
        ctx.shadowBlur = 8;

        textoSonoro(
          `${round(frecuencia * 100)}%`,
          x, cy,
          compacta ? 14 : 20,
          "#FFFFFF", true
        );

        ctx.restore();
      }

      textoSonoro(
        fuente.nombre,
        x, cy + radioMax + 11,
        width < 650 ? 8 : 11,
        activa ? fuente.color : "#61718A"
      );

      zonaRectSonora(
        x - width * 0.085,
        cy - radioMax * 1.15,
        width * 0.17,
        radioMax * 2.3 + 24,
        () => {
          sFiltro = sFiltro === categoria ? -1 : categoria;
        }
      );
    });
  });

  textoSonoro(
    "Tamaño = frecuencia como fuente predominante · Toca un color para ver el porcentaje",
    width / 2, y + alto * 1.045,
    width < 650 ? 7 : 10,
    "#7D91AF"
  );
}

// CARITAS EN LA COMPARATIVA

function opinionesVisualesComparadas(y, alto, compacta) {
  [
    { ciudad: 0, lugar: sCompValpo, x: width * 0.25 },
    { ciudad: 1, lugar: sCompBA, x: width * 0.75 }
  ].forEach(panel => {
    textoSonoro(
      panel.ciudad === 0
        ? "Encuestas ciudadanas"
        : "Evaluaciones del grupo",
      panel.x, y,
      width < 650 ? 8 : 11,
      "#AABBD4", true
    );

    const caraY = y + alto * (compacta ? 0.31 : 0.23);
    const radio = min(
      width * 0.026,
      alto * (compacta ? 0.14 : 0.10)
    );

    filaCarasSonoras(
      panel.ciudad, panel.lugar,
      panel.x, caraY,
      width * 0.39,
      radio,
      sOpinionComp[panel.ciudad],
      grupo => {
        sOpinionComp[panel.ciudad] =
          sOpinionComp[panel.ciudad] === grupo ? -1 : grupo;

        sPaginaComp[panel.ciudad] = 0;
      },
      true
    );

    const grupo = sOpinionComp[panel.ciudad];

    if (grupo !== -1) {
      const frases = frasesOpinionSonora(
        panel.ciudad, panel.lugar, grupo
      );

      const frase = frases.length
        ? frases[
            restoSonoro(
              sPaginaComp[panel.ciudad],
              frases.length
            )
          ]
        : null;

      textStyle(NORMAL);
      textSize(
        compacta
          ? constrain(width * 0.011, 8, 11)
          : constrain(width * 0.015, 11, 17)
      );

      parrafoSonoro(
        frase
          ? `“${frase.texto}”`
          : "Sin frase seleccionada disponible para esta valoración.",
        panel.x,
        y + alto * (compacta ? 0.94 : 0.70),
        width * 0.40,
        "#D1DCEC"
      );

      if (frases.length > 1 && !compacta) {
        enlaceSonoro(
          "Otra frase",
          panel.x, height * 0.85,
          () => sPaginaComp[panel.ciudad]++
        );
      }
    } else if (!compacta) {
      textoSonoro(
        "Toca una cara para leer una experiencia.",
        panel.x, y + alto * 0.70,
        width < 650 ? 8 : 12,
        "#7E93B1"
      );
    }
  });

  if (
    compacta &&
    sOpinionComp[0] === -1 &&
    sOpinionComp[1] === -1
  ) {
    textoSonoro(
      "Toca una cara para leer una experiencia.",
      width / 2, y + alto * 0.94,
      width < 650 ? 8 : 10,
      "#7E93B1"
    );
  }
}

// FILTROS

function seleccionarFuenteSonora(categoria) {
  sFiltro = sFiltro === categoria ? -1 : categoria;
}

function leyendaSonora(y) {
  FUENTES.forEach((fuente, i) => {
    const x = width * (0.17 + i * 0.22);
    const activa = sFiltro === -1 || sFiltro === i;

    manchaSonora(
      x - 23, y, 12, fuente.color,
      activa ? 1 : 0.25, i, false
    );

    textoSonoro(
      fuente.nombre,
      x + 11, y,
      width < 600 ? 10 : 13,
      activa ? fuente.color : "#64748E",
      sFiltro === i
    );

    zonaRectSonora(
      x - width * 0.095, y - 20,
      width * 0.19, 40,
      () => seleccionarFuenteSonora(i)
    );
  });
}

// BOTONES REDONDEADOS

function botonSonoro(etiqueta, x, y, accion, activo = false) {
  let tam = width < 650 ? 10 : 13;

  textStyle(activo ? BOLD : NORMAL);
  textSize(tam);

  while (
    textWidth(etiqueta) + 32 > width * 0.94 &&
    tam > 8
  ) {
    tam--;
    textSize(tam);
  }

  const ancho = textWidth(etiqueta) + 32;
  const alto = 40;

  const encima =
    mouseX >= x - ancho / 2 &&
    mouseX <= x + ancho / 2 &&
    mouseY >= y - alto / 2 &&
    mouseY <= y + alto / 2;

  push();
  strokeWeight(1);

  stroke(
    activo ? "#9CB7DC" :
    encima ? "#7892B7" : "#354862"
  );

  fill(
    activo ? "#263B58" :
    encima ? "#1D2B41" : "#111C2D"
  );

  rect(
    x - ancho / 2, y - alto / 2,
    ancho, alto, 13
  );

  pop();

  textoSonoro(
    etiqueta, x, y, tam,
    activo ? "#FFFFFF" : "#C0CEE2",
    activo
  );

  zonaRectSonora(
    x - ancho / 2, y - alto / 2,
    ancho, alto, accion
  );
}

function enlaceSonoro(etiqueta, x, y, accion) {
  textoSonoro(
    etiqueta, x, y,
    width < 650 ? 10 : 13,
    "#A9BAD3"
  );

  const ancho = textWidth(etiqueta) + 24;

  zonaRectSonora(
    x - ancho / 2, y - 18,
    ancho, 36, accion
  );
}

// TEXTO

function textoSonoro(
  contenido, x, y, tamano, colorTexto, negrita = false
) {
  noStroke();
  fill(colorTexto);
  textAlign(CENTER, CENTER);
  textStyle(negrita ? BOLD : NORMAL);
  textSize(tamano);
  text(contenido, x, y);
}

function parrafoSonoro(
  contenido, x, y, anchoMaximo, colorTexto
) {
  const palabras = contenido.split(" ");
  const lineas = [];
  let linea = "";

  for (const palabra of palabras) {
    const candidata = linea ? linea + " " + palabra : palabra;

    if (textWidth(candidata) > anchoMaximo && linea) {
      lineas.push(linea);
      linea = palabra;
    } else {
      linea = candidata;
    }
  }

  if (linea) lineas.push(linea);

  noStroke();
  fill(colorTexto);
  textAlign(CENTER, CENTER);

  const interlineado = textSize() * 1.35;

  lineas.forEach((l, i) => {
    text(
      l, x,
      y + (i - (lineas.length - 1) / 2) * interlineado
    );
  });
}

// CONTROLES

function zonaCircularSonora(x, y, r, accion) {
  sControles.push({
    tipo: "circulo", x, y, r, accion
  });
}

function zonaRectSonora(x, y, w, h, accion) {
  sControles.push({
    tipo: "rectangulo", x, y, w, h, accion
  });
}

function contieneSonora(zona, x, y) {
  if (zona.tipo === "circulo") {
    return dist(x, y, zona.x, zona.y) <= zona.r;
  }

  return (
    x >= zona.x &&
    x <= zona.x + zona.w &&
    y >= zona.y &&
    y <= zona.y + zona.h
  );
}

function mousePressed() {
  if (sExpansion || sTransicion) return;

  for (let i = sControles.length - 1; i >= 0; i--) {
    const zona = sControles[i];

    if (contieneSonora(zona, mouseX, mouseY)) {
      zona.accion();
      break;
    }
  }
}

function keyPressed() {
  if (
    keyCode !== ESCAPE ||
    sExpansion ||
    sTransicion
  ) return;

  if (sVista === "sector") {
    if (sOpinion !== -1 && sPercepcion) {
      sOpinion = -1;
    } else if (sRegistro || sPercepcion) {
      sRegistro = false;
      sPercepcion = false;
    } else if (sFiltro !== -1) {
      sFiltro = -1;
    } else {
      navegarSonoro("lugares");
    }
  } else if (sVista === "comparar") {
    if (
      sOpinionComp[0] !== -1 ||
      sOpinionComp[1] !== -1
    ) {
      sOpinionComp = [-1, -1];
    } else if (sCompDatos || sCompPercepcion) {
      sCompDatos = false;
      sCompPercepcion = false;
    } else {
      navegarSonoro("ciudades");
    }
  } else if (sVista === "lugares") {
    navegarSonoro("ciudades");
  } else if (sVista === "ciudades") {
    navegarSonoro("inicio");
  }
}

function restoSonoro(valor, divisor) {
  return ((valor % divisor) + divisor) % divisor;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  sTransicion = null;
}