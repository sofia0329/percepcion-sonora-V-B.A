"use strict";

/* =====================================================
   CONFIGURACIÓN
   ===================================================== */

const PERFIL = {
  nombre: "Sofía Vera Castillo",
  taller: "Taller de Personas y Territorios 2026"
};

const WIKI_PERSONAL =
  "https://wiki.ead.pucv.cl/Visualizaci%C3%B3n_de_Datos_Interactiva_TDS_2026_-_Sof%C3%ADa_Vera";

const WIKI_GRUPAL =
  "https://wiki.ead.pucv.cl/Proyecto_de_Visualizaci%C3%B3n_-_Grupo_2";

const VOLUMEN_RELATIVO = [0.7, 1, 1, 1];

const CATEGORIAS = [
  {
    nombre: "Maquinaria",
    color: "#e13741",
    rgb: [225, 55, 65]
  },
  {
    nombre: "Personas",
    color: "#ebaf1e",
    rgb: [235, 175, 30]
  },
  {
    nombre: "Naturaleza",
    color: "#23b969",
    rgb: [35, 185, 105]
  },
  {
    nombre: "Tránsito",
    color: "#2d7deb",
    rgb: [45, 125, 235]
  }
];

const RESUMEN_FUENTES = [
  "La maquinaria puede integrarse como un fondo tenue o irrumpir como una molestia.",
  "Las voces acompañan los recorridos, las conversaciones y los encuentros.",
  "El viento, las aves y otros sonidos naturales acompañan los momentos de pausa.",
  "El tránsito cambia el ritmo del lugar y puede cubrir las conversaciones."
];

/* =====================================================
   DATOS Y FRASES
   ===================================================== */

function testimonio(texto, id) {
  return {
    texto,
    id,
    esLiteral: true
  };
}

function sintesis(texto, sector) {
  return {
    texto,
    sector,
    origen: "grupo",
    esLiteral: false
  };
}

function observacion(texto, origen = "observacion") {
  return {
    texto,
    origen,
    esLiteral: false
  };
}

const VALPARAISO = [
  {
    nombre: "Muelle Prat",
    pesosColor: [7 / 21, 6 / 21, 3 / 21, 5 / 21],
    lineaSonidos:
      "Aquí destacan la maquinaria portuaria y las voces.",
    dbProm: "65.7 dB",
    porcentaje: "83.3%",
    etiqueta: "Agrado",
    estadoAnimo: "FELIZ",
    semilla: 0,

    citas: [
      testimonio(
        "“Aunque estén varias cosas pasando... resulta muy agradable estar aquí tranquilo y ver el mar.”",
        "MP-21OCT-SV-A (01)"
      ),
      testimonio(
        "“Cuando paso por aquí siempre es temprano entonces no hay mucha gente... es agradable.”",
        "MP-21OCT-SV-B (02)"
      ),
      testimonio(
        "“Aquí todo eso queda más externo, hay más silencio.”",
        "MP-21OCT-SV-C (03)"
      )
    ]
  },

  {
    nombre: "Plaza Sotomayor",
    pesosColor: [1 / 12, 2 / 12, 1 / 12, 8 / 12],
    lineaSonidos:
      "Aquí el tránsito marca el paisaje sonoro.",
    dbProm: "70.9 dB",
    porcentaje: "60.0%",
    etiqueta: "Desagrado",
    estadoAnimo: "TRISTE",
    semilla: 1.8,

    citas: [
      testimonio(
        "“Semáforos, vehículos, bocinas, motos y micros.”",
        "PS-21OCT-SV-F (06)"
      ),
      testimonio(
        "“Son muchos sonidos pasando a la vez.”",
        "PS-21OCT-SV-H (08)"
      ),
      testimonio(
        "“Quizás como me siento más insegura aquí siento que es mucho más ruidoso.”",
        "PS-21OCT-SV-E (05)"
      )
    ]
  },

  {
    nombre: "Calle Serrano",
    pesosColor: [1 / 11, 4 / 11, 1 / 11, 5 / 11],
    lineaSonidos:
      "Aquí se mezclan conversaciones, música de locales y tránsito.",
    dbProm: "65.0 dB",
    porcentaje: "71.4%",
    etiqueta: "Agrado",
    estadoAnimo: "FELIZ",
    semilla: 3.4,

    citas: [
      testimonio(
        "“Son solo murmullos de todos hablando.”",
        "CS-21OCT-SV-L"
      ),
      testimonio(
        "“Mucho tránsito de autos, conversaciones y gritos de local a local.”",
        "CS-21OCT-PI-D"
      )
    ]
  }
];

const BUENOS_AIRES = [
  {
    nombre: "Puente de la Mujer",

    pesosColor: [
      0,
      4 / 11,
      4 / 11,
      3 / 11
    ],

    lineaSonidos:
      "Aquí destacan las conversaciones y las aves.",

    dbProm: "73.0 dB",
    porcentaje: "75.0%",
    etiqueta: "Agrado",
    estadoAnimo: "FELIZ",
    semilla: 0.7,

    citas: [
      sintesis(
        "Se escuchan conversaciones y aves junto al paseo.",
        "Puente de la Mujer"
      ),

      sintesis(
        "Las voces acompañan a quienes se quedan junto al agua.",
        "Puente de la Mujer"
      ),

      sintesis(
        "También llega música de los bares cercanos.",
        "Puente de la Mujer"
      ),

      sintesis(
        "En ciertas horas, el paso de grupos llena el lugar de murmullos.",
        "Puente de la Mujer"
      ),

      sintesis(
        "Se escuchan conversaciones de personas que van pasando.",
        "Puente de la Mujer"
      ),

      sintesis(
        "Las voces y las risas acompañan el paseo y los encuentros.",
        "Puente de la Mujer"
      ),

      sintesis(
        "Por momentos aparecen ráfagas de viento.",
        "Puente de la Mujer"
      ),

      sintesis(
        "Las aves se escuchan entre las conversaciones.",
        "Puente de la Mujer"
      )
    ]
  },

  {
    nombre: "Plaza de Mayo",

    pesosColor: [
      0,
      3 / 8,
      2 / 8,
      3 / 8
    ],

    lineaSonidos:
      "Aquí destaca el tránsito alrededor de la plaza.",

    dbProm: "73.0 dB",
    porcentaje: "66.7%",
    etiqueta: "Desagrado",
    estadoAnimo: "TRISTE",
    semilla: 2.3,

    citas: [
      sintesis(
        "El tránsito se escucha alrededor de la plaza.",
        "Plaza de Mayo"
      ),

      sintesis(
        "Cuando cambia el semáforo, cambia el sonido de los autos.",
        "Plaza de Mayo"
      ),

      sintesis(
        "En las pausas del tránsito se distinguen las voces.",
        "Plaza de Mayo"
      ),

      sintesis(
        "Las frenadas y los arranques cambian el ritmo del lugar.",
        "Plaza de Mayo"
      ),

      sintesis(
        "Las máquinas aparecen por momentos y cambian el ambiente.",
        "Plaza de Mayo"
      )
    ]
  }
];

const DATOS = {
  ciudades: {
    "Valparaíso": VALPARAISO,
    "Buenos Aires": BUENOS_AIRES
  },

  comparacion: {
    percepcionValpo: {
      agrado: "61.1%",
      neutro: "16.7%",
      desagrado: "22.2%",
      alcance:
        "Encuestas ciudadanas · 18 respuestas válidas"
    },

    percepcionBsAs: {
      agrado: "42.9%",
      neutro: "14.3%",
      desagrado: "42.9%",
      alcance:
        "Encuestas a participantes · 7 respuestas válidas"
    }
  }
};

/* =====================================================
   CONTEO DEL INSTRUMENTO
   ===================================================== */

const CONTEO_INSTRUMENTO_BA = {
  maquinaria: {
    baja: 7,
    media: 4,
    alta: 12,
    total: 23
  },
  personas: {
    baja: 5,
    media: 15,
    alta: 5,
    total: 25
  },
  naturaleza: {
    baja: 12,
    media: 6,
    alta: 4,
    total: 22
  },
  transito: {
    baja: 3,
    media: 15,
    alta: 10,
    total: 28
  },
  total: 98
};

/* =====================================================
   APROXIMACIONES VISUALES POR SONIDO
   Valores orientativos, no porcentajes medidos.
   ===================================================== */

const APROXIMACION_VALPO = [
  {
    agrado: "6%",
    neutro: "83%",
    desagrado: "11%"
  },
  {
    agrado: "26%",
    neutro: "51%",
    desagrado: "23%"
  },
  {
    agrado: "67%",
    neutro: "28%",
    desagrado: "5%"
  },
  {
    agrado: "9%",
    neutro: "38%",
    desagrado: "53%"
  }
];

const APROXIMACION_BA = [
  {
    agrado: "3%",
    neutro: "21%",
    desagrado: "76%"
  },
  {
    agrado: "51%",
    neutro: "40%",
    desagrado: "9%"
  },
  {
    agrado: "63%",
    neutro: "35%",
    desagrado: "2%"
  },
  {
    agrado: "3%",
    neutro: "24%",
    desagrado: "73%"
  }
];

/* =====================================================
   FRASES GENERALES POR SONIDO
   ===================================================== */

const FRASES_POR_SONIDO = [
  {
    valpo: [
      observacion(
        "La maquinaria permanece como un fondo suave y constante."
      ),
      observacion(
        "Se escucha como un zumbido tenue que se integra al paisaje."
      ),
      observacion(
        "Está presente, pero no es lo que más destaca ni interrumpe la pausa."
      )
    ],

    buenosAires: [
      observacion(
        "Las máquinas aparecen por momentos y cambian el ambiente.",
        "grupo"
      ),
      observacion(
        "Aunque no suenan todo el tiempo, sus irrupciones resultan molestas.",
        "grupo"
      ),
      observacion(
        "La maquinaria puede molestar más de lo que su presencia hace pensar.",
        "grupo"
      )
    ]
  },

  {
    valpo: [
      testimonio(
        "“Son solo murmullos de todos hablando.”",
        "CS-21OCT-SV-L"
      ),
      observacion(
        "Las conversaciones se mezclan con música y llamados de los locales."
      ),
      observacion(
        "Cuando pasan menos vehículos, las voces se distinguen mejor."
      )
    ],

    buenosAires: [
      observacion(
        "En ciertas horas, el paso de grupos llena el lugar de murmullos.",
        "grupo"
      ),
      observacion(
        "Se escuchan conversaciones de personas que van pasando.",
        "grupo"
      ),
      observacion(
        "Las voces y las risas acompañan el paseo y los encuentros.",
        "grupo"
      )
    ]
  },

  {
    valpo: [
      observacion(
        "El viento, el mar y las aves acompañan los momentos de pausa."
      ),
      observacion(
        "Los sonidos naturales se distinguen cuando baja el tránsito."
      ),
      observacion(
        "Se perciben como una parte tranquila del paisaje."
      )
    ],

    buenosAires: [
      observacion(
        "Por momentos aparecen ráfagas de viento.",
        "grupo"
      ),
      observacion(
        "Las aves se escuchan entre las conversaciones.",
        "grupo"
      ),
      observacion(
        "El viento y las aves son parte de los sonidos mejor valorados.",
        "grupo"
      )
    ]
  },

  {
    valpo: [
      testimonio(
        "“Semáforos, vehículos, bocinas, motos y micros.”",
        "PS-21OCT-SV-F (06)"
      ),
      observacion(
        "Cuando los vehículos aceleran, las conversaciones quedan cubiertas."
      ),
      observacion(
        "Al detenerse el tránsito, las voces vuelven a escucharse."
      )
    ],

    buenosAires: [
      observacion(
        "Las frenadas y los arranques cambian el ritmo del lugar.",
        "grupo"
      ),
      observacion(
        "El tránsito se mantiene como uno de los sonidos más molestos.",
        "grupo"
      ),
      observacion(
        "En las pausas de los vehículos se distinguen otras voces.",
        "grupo"
      )
    ]
  }
];

/* =====================================================
   ELEMENTOS Y ESTADO
   ===================================================== */

const app = document.querySelector("#app");
const toggle = document.querySelector("#audio-toggle");
const volume = document.querySelector("#volume");

const reduced = matchMedia(
  "(prefers-reduced-motion: reduce)"
);

let vista = "inicio";
let ciudad = "Valparaíso";
let fuente = -1;
let etapa = "onda";

let abiertos = new Set();
let historial = [];
let volumenes = [];

let tiempo = 0;
let ultimo = 0;
let transicion = 0;
let numeroDeOnda = 0;

let muted = false;
let audioHabilitado = false;
let errorDeAudio = "";

const indices = {};
const pistasDeAudio = new Map();

const orientacionOnda = {
  x: 0,
  y: 0
};

/* =====================================================
   ESTILOS COMPLEMENTARIOS
   ===================================================== */

const estiloFinal = document.createElement("style");

estiloFinal.textContent = `
  .detail-page {
    position: relative;
    isolation: isolate;
  }

  .detail-aura {
    position: fixed;
    inset: 15vh -5vw 5vh;
    z-index: -1;
    opacity: .68;
    pointer-events: none;
  }

  .detail-aura canvas {
    display: block;
    width: 100%;
    height: 100%;
  }

  .comparison-table {
    background: rgba(245, 241, 231, .26);
    border-radius: 20px;
  }

  .portal-stage {
    height: clamp(330px, 55vh, 590px);
    min-height: 300px;
    flex: none;
  }

  .portal-heading {
    pointer-events: none;
  }

  #portal-canvas {
    touch-action: none;
  }

  .approx-label {
    color: var(--muted);
    font-size: .65rem;
  }

  .db-approx {
    display: block;
    margin-top: 4px;
    color: var(--muted);
    font-size: .65rem;
    font-weight: 400;
    line-height: 1.3;
  }

  #app > section {
    animation: entrada-fluida .48s ease both;
  }

  @keyframes entrada-fluida {
    from {
      opacity: 0;
      transform: translateY(7px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 650px) {
    .detail-aura {
      inset: 22vh -35vw 4vh;
      opacity: .32;
    }

    .portal-stage {
      height: 45vh;
      min-height: 300px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    #app > section {
      animation: none;
    }
  }
`;

document.head.append(estiloFinal);

/* =====================================================
   COMPONENTES
   ===================================================== */

function esc(valor) {
  return String(valor ?? "").replace(
    /[&<>"']/g,
    caracter => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[caracter]
  );
}

function button(
  texto,
  accion,
  extra = "",
  clase = "button"
) {
  return `
    <button
      type="button"
      class="${clase}"
      data-action="${accion}"
      ${extra}
    >
      ${texto}
    </button>
  `;
}

function onda(pesos, fase = 0) {
  const identificador = `aura-${numeroDeOnda++}`;
  const maximo = Math.max(...pesos, 0.01);
  const definiciones = [];

  const capas = pesos
    .map((peso, indice) => ({ peso, indice }))
    .filter(capa => capa.peso > 0)
    .sort((primera, segunda) =>
      primera.peso - segunda.peso
    )
    .map(({ peso, indice }) => {
      const color = CATEGORIAS[indice].color;
      const degradado =
        `${identificador}-color-${indice}`;

      definiciones.push(`
        <radialGradient
          id="${degradado}"
          cx="48%"
          cy="48%"
          r="55%"
        >
          <stop
            offset="0"
            stop-color="${color}"
            stop-opacity=".86"
          />

          <stop
            offset=".38"
            stop-color="${color}"
            stop-opacity=".66"
          />

          <stop
            offset=".73"
            stop-color="${color}"
            stop-opacity=".24"
          />

          <stop
            offset="1"
            stop-color="${color}"
            stop-opacity="0"
          />
        </radialGradient>
      `);

      const altura = 84 * peso / maximo;

      const centro = [
        -0.23,
        -0.075,
        0.08,
        0.23
      ][indice];

      const arriba = [];
      const abajo = [];

      for (let paso = 0; paso <= 200; paso++) {
        const posicion = paso / 100 - 1;

        const envolvente = Math.exp(
          -Math.pow((posicion - centro) * 2.5, 2)
        );

        const pulso =
          0.25 +
          0.75 * Math.pow(
            Math.cos(
              posicion * 12.5 +
              indice * 0.85 +
              fase * 0.15
            ),
            2
          );

        const amplitud =
          altura * envolvente * pulso;

        const horizontal =
          360 + posicion * 330;

        arriba.push(
          `${horizontal.toFixed(2)},` +
          `${(130 - amplitud).toFixed(2)}`
        );

        abajo.unshift(
          `${horizontal.toFixed(2)},` +
          `${(130 + amplitud).toFixed(2)}`
        );
      }

      const forma =
        `M${arriba.join(" L")} ` +
        `L${abajo.join(" L")}Z`;

      return `
        <g
          class="aura-capa"
          style="--demora:${indice * -1.8}s"
        >
          <path
            class="aura-halo"
            d="${forma}"
            fill="url(#${degradado})"
          />

          <path
            class="aura-cuerpo"
            d="${forma}"
            fill="url(#${degradado})"
          />

          <path
            class="aura-interior"
            d="${forma}"
            fill="url(#${degradado})"
          />
        </g>
      `;
    })
    .join("");

  return `
    <figure class="wave">
      <svg
        class="onda-visible"
        viewBox="0 0 720 260"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          ${definiciones.join("")}
        </defs>

        <path
          d="M25 130H695"
          stroke="#555968"
          stroke-opacity=".12"
        />

        ${capas}
      </svg>
    </figure>
  `;
}

function miniOnda(color) {
  return `
    <svg
      viewBox="0 0 80 32"
      aria-hidden="true"
      style="width:44px;height:24px;color:${color}"
    >
      <path
        d="
          M0 16 L15 16 L20 11 L24 23
          L29 5 L34 28 L39 2 L44 27
          L49 8 L54 22 L59 12 L64 16 L80 16
        "
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
      />
    </svg>
  `;
}

function legenda() {
  return `
    <div class="legend">
      ${CATEGORIAS.map(categoria => `
        <span class="legend-item">
          ${miniOnda(categoria.color)}
          ${categoria.nombre}
        </span>
      `).join("")}
    </div>
  `;
}

function face(tipo) {
  const color =
    tipo === "FELIZ"
      ? "#34d399"
      : tipo === "TRISTE"
        ? "#f87171"
        : "#fbbf24";

  const boca =
    tipo === "FELIZ"
      ? "M8 17 Q15 25 22 17"
      : tipo === "TRISTE"
        ? "M8 22 Q15 14 22 22"
        : "M9 20 L21 20";

  return `
    <svg
      class="face"
      viewBox="0 0 30 30"
      aria-hidden="true"
      fill="none"
      stroke="${color}"
      stroke-width="1.5"
    >
      <circle cx="15" cy="15" r="13.5"/>

      <circle
        cx="10"
        cy="11"
        r="1"
        fill="${color}"
      />

      <circle
        cx="20"
        cy="11"
        r="1"
        fill="${color}"
      />

      <path d="${boca}"/>
    </svg>
  `;
}

function cita(objeto, enComparacion = false) {
  const texto = objeto.texto.replace(
    /^Síntesis del grupo:\s*/,
    ""
  );

  const tipo = objeto.esLiteral
    ? (
        enComparacion
          ? "Frase destacada"
          : "Frase destacada de encuesta"
      )
    : objeto.origen === "observacion"
      ? "Síntesis de observación"
      : "Síntesis del grupo";

  return `
    <p class="quote ${objeto.esLiteral ? "literal" : ""}">
      ${esc(texto)}
    </p>

    <p class="source">
      ${esc(tipo)}
    </p>
  `;
}

function percepcion(datos) {
  const valores = [
    ["Agrado", "FELIZ", datos.agrado],
    ["Neutralidad", "NEUTRA", datos.neutro],
    ["Desagrado", "TRISTE", datos.desagrado]
  ];

  return `
    <section class="perception">
      <h4>
        ${
          datos.aproximado
            ? "Percepción por sonido · aproximación"
            : "Percepción general de los sectores"
        }
      </h4>

      <div class="perception-grid">
        ${valores.map(
          ([etiqueta, tipo, porcentaje]) => `
            <div class="perception-item">
              ${face(tipo)}

              <strong>
                ${esc(porcentaje)}
              </strong>

              ${
                datos.aproximado
                  ? '<small class="approx-label">aprox.</small>'
                  : ""
              }

              <span>
                ${etiqueta}
              </span>
            </div>
          `
        ).join("")}
      </div>

      <p class="source">
        ${esc(datos.alcance)}
      </p>
    </section>
  `;
}

function percepcionComparativa(clave) {
  if (fuente < 0) {
    return percepcion(
      clave === "valpo"
        ? DATOS.comparacion.percepcionValpo
        : DATOS.comparacion.percepcionBsAs
    );
  }

  const aproximacion = clave === "valpo"
    ? APROXIMACION_VALPO[fuente]
    : APROXIMACION_BA[fuente];

  return percepcion({
    ...aproximacion,
    aproximado: true,
    alcance:
      "Síntesis aproximada del instrumento participativo."
  });
}

function listaGeneral(clave) {
  const nombreCiudad =
    clave === "valpo"
      ? "Valparaíso"
      : "Buenos Aires";

  return DATOS.ciudades[nombreCiudad].flatMap(
    sector => sector.citas
  );
}

function datosComparacion(clave) {
  return {
    citas: fuente < 0
      ? listaGeneral(clave)
      : FRASES_POR_SONIDO[fuente][clave]
  };
}

/* =====================================================
   NAVEGACIÓN
   ===================================================== */

function ir(siguiente, guardar = true) {
  clearTimeout(transicion);

  if (guardar) {
    historial.push({
      vista,
      ciudad,
      fuente,
      etapa,
      y: scrollY
    });
  }

  vista = siguiente;

  render();

  scrollTo({
    top: 0,
    behavior: "instant"
  });

  actualizarAudio();
}

function back() {
  if (
    vista === "comparacion" &&
    etapa === "detalle"
  ) {
    abrirOnda();
    return;
  }

  const anterior = historial.pop();

  if (!anterior) {
    ir("inicio", false);
    return;
  }

  ciudad = anterior.ciudad;
  fuente = anterior.fuente;
  etapa = anterior.etapa;

  ir(anterior.vista, false);

  requestAnimationFrame(() => {
    scrollTo({
      top: anterior.y,
      behavior: "instant"
    });
  });
}

function actualizarTop() {
  document.querySelector("#top").hidden =
    scrollY < 240;
}

/* =====================================================
   PANTALLAS
   ===================================================== */

function render() {
  volumenes = [];

  document.body.dataset.pantalla = vista;

  document.querySelector(".navigation").hidden = false;

  document.querySelector("#back").hidden =
    vista === "inicio";

  document.querySelector("#home").hidden =
    vista === "inicio";

  document.querySelector("#back").textContent =
    vista === "sectores"
      ? "↑ Cambiar ciudad"
      : "↑ Volver";

  if (vista === "inicio") {
    renderInicio();
  }

  if (vista === "introduccion") {
    renderIntroduccion();
  }

  if (vista === "ciudades") {
    renderCiudades();
  }

  if (vista === "sectores") {
    renderSectores();
  }

  if (vista === "comparacion") {
    if (etapa === "onda") {
      renderPortal();
    } else {
      renderDetalle();
    }
  }

  if (vista === "creditos") {
    renderCreditos();
  }

  iniciarGraficos();
  actualizarTop();
  actualizarBotonAudio();
  updateAudioStatus();
}

function renderInicio() {
  app.innerHTML = `
    <section class="hero">
      ${onda([0.95, 0.95, 0.95, 0.95])}

      <p class="kicker">
        Percepción sonora
      </p>

      <h1>
        ¿Qué sonidos caracterizan al Barrio Puerto
        de Valparaíso y Buenos Aires?
      </h1>

      <div class="hero-footer">
        ${button(
          'Explorar el proyecto <span aria-hidden="true">↓</span>',
          "introduccion",
          "",
          "button down"
        )}
      </div>
    </section>
  `;
}

function renderIntroduccion() {
  app.innerHTML = `
    <section class="page intro">
      ${onda([0.95, 0.95, 0.95, 0.95], 1.1)}

      <h2>
        Escuchar para reconocer un lugar
      </h2>

      <p>
        Un lugar también se reconoce por lo que se escucha.
        Las voces, el tránsito, la naturaleza y la actividad
        portuaria se mezclan y forman paisajes sonoros distintos.
        Desde esa experiencia surge la pregunta:
        ¿qué sonidos caracterizan cada lugar?
      </p>

      <p>
        Un mismo nivel de sonido puede sentirse de formas
        distintas. Su origen, las características del espacio
        y lo que hacemos en él influyen en cómo lo percibimos:
        algunos sonidos acompañan una pausa, otros dificultan
        conversar o nos hacen seguir de largo.
      </p>

      <p>
        A partir de fichas de medición sonora, encuestas en
        terreno y un instrumento participativo, este proyecto
        explora esas relaciones en el Barrio Puerto de
        Valparaíso y Buenos Aires. La visualización reúne
        registros y experiencias para reconocer cómo se
        compone y se vive cada paisaje sonoro.
      </p>

      ${button(
        "Explorar las ciudades ↓",
        "ciudades"
      )}
    </section>
  `;
}

function renderCiudades() {
  app.innerHTML = `
    <section class="page">
      <header class="page-heading">
        <h2>
          Dos ciudades, distintas maneras de escuchar
        </h2>

        <p>
          Elige una ciudad para explorar sus sectores.
        </p>
      </header>

      <div class="city-grid">
        ${Object.entries(DATOS.ciudades).map(
          ([nombreCiudad, sectores], indice) => `
            <button
              type="button"
              class="city-choice"
              data-action="ciudad"
              data-city="${esc(nombreCiudad)}"
            >
              ${onda(
                indice
                  ? [0, 0.55, 0.5, 0.7]
                  : [0.6, 0.7, 0.25, 0.8],
                indice * 1.7
              )}

              <h3>
                ${esc(nombreCiudad)}
              </h3>

              <p>
                ${sectores.map(
                  sector => esc(sector.nombre)
                ).join(" · ")}
              </p>
            </button>
          `
        ).join("")}
      </div>

      <div class="center">
        ${button(
          "Comparar Valparaíso y Buenos Aires →",
          "comparar"
        )}
      </div>
    </section>
  `;
}

function renderSectores() {
  const sectores = DATOS.ciudades[ciudad];

  app.innerHTML = `
    <section class="page sectors-page">
      <header class="page-heading">
        <h2>${esc(ciudad)}</h2>
      </header>

      ${legenda()}

      <div
        class="sector-grid"
        style="--columns:${sectores.length}"
      >
        ${sectores.map((sector, indice) => {
          const clave = `${ciudad}-${indice}`;
          const abierto = abiertos.has(clave);

          const frase = sector.citas[
            (indices[clave] || 0) %
            sector.citas.length
          ];

          return `
            <article class="sector">
              <button
                type="button"
                class="sector-toggle"
                data-action="sector"
                data-index="${indice}"
                aria-expanded="${abierto}"
                aria-controls="body-${indice}"
              >
                <h3 class="sector-title">
                  ${esc(sector.nombre)}
                </h3>

                ${onda(
                  sector.pesosColor,
                  sector.semilla
                )}

                <p class="sector-hint">
                  ${
                    abierto
                      ? "Cerrar y apagar este ambiente ↑"
                      : "Explorar y escuchar ↓"
                  }
                </p>
              </button>

              <div
                class="sector-body"
                id="body-${indice}"
                ${abierto ? "" : "hidden"}
              >
                <div
                  class="quote-slot"
                  id="quote-${indice}"
                >
                  ${cita(frase)}
                </div>

                ${button(
                  "Otra frase",
                  "frase-sector",
                  `data-index="${indice}"`,
                  "button small"
                )}

                <div class="metrics">
                  <p class="db">
                    ${esc(sector.dbProm)}

                    <small class="db-approx">
                      aprox.
                    </small>

                    <span class="db-note">
                      Nivel medio ambiental registrado
                    </span>
                  </p>

                  <p class="mood">
                    ${face(sector.estadoAnimo)}

                    <span>
                      ${esc(sector.porcentaje)}
                      ${esc(sector.etiqueta)}
                    </span>
                  </p>
                </div>

                <p class="description">
                  ${esc(sector.lineaSonidos)}
                </p>
              </div>
            </article>
          `;
        }).join("")}
      </div>

      <p
        class="sound-caption"
        id="scene-audio"
        role="status"
      ></p>
    </section>
  `;
}

function renderPortal() {
  app.innerHTML = `
    <section class="portal-page">
      <header class="portal-heading">
        <p class="kicker">
          Valparaíso · Buenos Aires
        </p>

        <h2>
          Entra en un paisaje sonoro
        </h2>
      </header>

      <div class="portal-stage">
        <canvas
          id="portal-canvas"
          tabindex="0"
          role="button"
          aria-label="
            Onda tridimensional. Usa las flechas
            para elegir entre maquinaria, personas,
            naturaleza y tránsito. Pulsa Enter para comparar.
          "
        ></canvas>
      </div>

      <p class="portal-hint">
        Arrastra para girar.
        Toca un color para explorar ambas ciudades.
      </p>

      <div class="portal-actions">
        ${button(
          "Ver panorama general",
          "general",
          "",
          "text-button"
        )}
      </div>

      <div class="keyboard-sources sr-only">
        ${CATEGORIAS.map(
          (categoria, indice) => button(
            categoria.nombre,
            "elegir",
            `data-index="${indice}"`
          )
        ).join("")}
      </div>

      <p
        class="audio-status"
        id="scene-audio"
        role="status"
      ></p>
    </section>
  `;
}

function renderDetalle() {
  const claves = ["valpo", "buenosAires"];
  const bloques = claves.map(datosComparacion);

  const titulo = fuente < 0
    ? "Panorama general"
    : CATEGORIAS[fuente].nombre;

  function celdas(funcion) {
    return claves.map(
      (clave, indice) => `
        <td>
          ${funcion(clave, indice)}
        </td>
      `
    ).join("");
  }

  app.innerHTML = `
    <section
      class="page detail-page"
      style="
        --selected-color:${
          fuente < 0
            ? "#eaedf6"
            : CATEGORIAS[fuente].color
        }
      "
    >
      <div
        class="detail-aura"
        data-volume="0,1,2,3"
      >
        <canvas aria-hidden="true"></canvas>
      </div>

      <div class="detail-top">
        ${button(
          "← Explorar otra fuente",
          "onda",
          "",
          "text-button"
        )}
      </div>

      <header class="detail-title">
        <h2>${titulo}</h2>

        <p>
          Valparaíso y Buenos Aires · Sectores estudiados
        </p>
      </header>

      <p class="mini-resumen">
        ${
          fuente < 0
            ? "Cinco sectores, distintas fuentes y experiencias."
            : RESUMEN_FUENTES[fuente]
        }
      </p>

      <table class="comparison-table">
        <caption class="sr-only">
          Comparación de registros y percepciones.
        </caption>

        <thead>
          <tr>
            <th scope="col">
              <span class="sr-only">
                Aspecto
              </span>
            </th>

            <th scope="col">
              Valparaíso

              <small>
                Muelle Prat · Sotomayor · Serrano
              </small>
            </th>

            <th scope="col">
              Buenos Aires

              <small>
                Puente de la Mujer · Plaza de Mayo
              </small>
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <th scope="row">
              Las voces
            </th>

            ${celdas((clave, indice) => {
              const id = `${fuente}:${clave}`;
              const lista = bloques[indice].citas;

              const frase = lista[
                (indices[id] || 0) % lista.length
              ];

              return `
                <div id="comparison-quote-${clave}">
                  ${cita(frase, true)}
                </div>

                ${
                  lista.length > 1
                    ? button(
                        "Otra frase",
                        "frase-comparacion",
                        `data-key="${clave}"`,
                        "button small"
                      )
                    : ""
                }
              `;
            })}
          </tr>

          <tr>
            <th scope="row">
              El registro
            </th>

            ${celdas(clave => {
              const decibeles =
                clave === "buenosAires"
                  ? "73.0 dB"
                  : fuente < 0
                    ? "67.2 dB"
                    : fuente === 3
                      ? "70.9 dB"
                      : fuente === 1
                        ? "65.0 dB"
                        : "65.7 dB";

              return `
                <strong class="table-stat">
                  ${decibeles}

                  <small class="db-approx">
                    aprox.
                  </small>
                </strong>
              `;
            })}
          </tr>

          <tr>
            <th scope="row">
              La percepción
            </th>

            <td>
              ${percepcionComparativa("valpo")}
            </td>

            <td>
              ${percepcionComparativa("buenosAires")}
            </td>
          </tr>
        </tbody>
      </table>

      ${
        fuente < 0
          ? `
            <div class="closing-action">
              ${button(
                "Conocer más del proyecto →",
                "creditos"
              )}
            </div>
          `
          : ""
      }

      <p
        class="audio-status"
        id="scene-audio"
        role="status"
      ></p>

      <p class="audio-status">
        ${
          fuente < 0
            ? "Panorama general: porcentajes de las encuestas sobre el ambiente completo."
            : "Las aproximaciones sintetizan lo observado mediante el instrumento participativo."
        }
      </p>
    </section>
  `;
}

function renderCreditos() {
  const explicaciones = [
    "Grúas, motores y faenas portuarias. El rojo representa maquinaria y actividad mecánica.",
    "Voces, conversaciones, pasos, llamados y actividad comercial. También puede incluir música de locales.",
    "Viento, aves y otros sonidos naturales. El ambiente elegido contiene viento suave y aleteos.",
    "Autos, micros, motores al arrancar, frenos y bocinas."
  ];

  app.innerHTML = `
    <section class="page closing-page">
      <p class="kicker">
        Percepción sonora
      </p>

      <h2>
        Acerca del proyecto
      </h2>

      <p class="closing-intro">
        Esta visualización nace de un trabajo grupal de escucha
        y observación del Barrio Puerto de Valparaíso, ampliado
        en Buenos Aires durante la travesía. El grupo estudió
        cómo cambian las fuentes sonoras y los niveles de sonido
        según el lugar y el horario. Esta propuesta individual
        reúne esos registros con las experiencias de las personas
        para explorar qué caracteriza a cada paisaje sonoro.
      </p>

      <section
        class="record-bases"
        aria-label="Base documental del proyecto grupal"
      >
        <article class="record-base">
          <h3>Valparaíso</h3>

          <strong>
            40 fichas · 20 encuestas
          </strong>

          <p>
            Base grupal del Barrio Puerto.
          </p>
        </article>

        <article class="record-base">
          <h3>Buenos Aires</h3>

          <strong>
            23 fichas · 7 encuestas
          </strong>

          <p>
            Observaciones realizadas en terreno.
          </p>
        </article>

        <article class="record-base">
          <h3>Artefacto participativo</h3>

          <strong>
            ${40 + CONTEO_INSTRUMENTO_BA.total}
            piezas contadas
          </strong>

          <p>
            40 en Valparaíso y
            ${CONTEO_INSTRUMENTO_BA.total}
            en Buenos Aires.
          </p>
        </article>
      </section>

      <p class="record-scope">
        Totales de la base grupal. Esta visualización utiliza
        una selección de tres sectores de Valparaíso y dos
        de Buenos Aires; cada indicador tiene su propia base.
        Las cuatro fichas simuladas para el prototipo de
        Buenos Aires no están incluidas entre las 23 de terreno.
      </p>

      <div class="project-guide">
        <details>
          <summary>
            Metodología: cómo se construyó el registro
          </summary>

          <div class="guide-body">
            <h3>Observar y situar</h3>

            <p>
              El grupo utilizó fichas de observación sonora,
              fichas de actividades humanas y cartografías
              para relacionar fuentes, niveles, acciones
              y ubicación.
            </p>

            <h3>Escuchar a las personas</h3>

            <p>
              Las encuestas aportan valoraciones y frases
              sobre la experiencia del lugar. Una cita expresa
              una respuesta individual; una síntesis reúne
              observaciones del grupo.
            </p>

            <h3>Registrar mediante capas</h3>

            <p>
              El artefacto Percepción Sonora utiliza piezas
              transparentes para registrar origen e intensidad.
              Su superposición construye una lectura
              participativa del entorno.
            </p>
          </div>
        </details>

        <details>
          <summary>
            Las cuatro categorías del sonido
          </summary>

          <div class="guide-body category-guide">
            ${CATEGORIAS.map(
              (categoria, indice) => `
                <article>
                  <div class="category-title">
                    ${miniOnda(categoria.color)}

                    <h3>
                      ${categoria.nombre}
                    </h3>
                  </div>

                  <p>
                    ${explicaciones[indice]}
                  </p>
                </article>
              `
            ).join("")}
          </div>
        </details>

        <details>
          <summary>
            Hallazgos y relaciones
          </summary>

          <div class="guide-body">
            <h3>El lugar cambia la experiencia</h3>

            <p>
              En el análisis grupal, los bordes de agua se
              relacionan con mayor agrado y permanencia que
              las plazas cívicas observadas.
            </p>

            <h3>El tránsito tiene pausas</h3>

            <p>
              Los ciclos del semáforo modifican el fondo sonoro:
              cuando los vehículos se detienen pueden aparecer
              voces y otros sonidos que antes quedaban cubiertos.
            </p>

            <h3>
              Un promedio no cuenta toda la experiencia
            </h3>

            <p>
              Niveles similares en decibeles pueden acompañar
              valoraciones distintas. Por eso se muestran
              junto a las frases y al contexto del registro.
            </p>
          </div>
        </details>

        <details>
          <summary>
            Cómo leer esta visualización
          </summary>

          <div class="guide-body">
            <p>
              Las ondas traducen el peso de las fuentes a color
              y presencia visual. Su movimiento es expresivo:
              no reproduce una medición en tiempo real.
            </p>

            <p>
              Los decibeles describen el ambiente. Las frases
              y valoraciones describen experiencias.
              El panorama general conserva los porcentajes
              de las encuestas sobre el ambiente completo.
            </p>

            <p>
              Las aproximaciones por sonido sintetizan lo
              observado mediante el instrumento participativo.
              Son valores orientativos.
            </p>

            <p>
              El instrumento participativo permite reconocer
              las fuentes sonoras mediante piezas de color,
              su intensidad mediante tamaños y su valoración
              mediante la posición en el tablero.
            </p>

            <p>
              Los instrumentos y las bases de conteo difieren
              entre ciudades. Los totales grupales no sustituyen
              los denominadores de cada indicador.
            </p>

            <p>
              Los audios son ambientes de referencia;
              no sustituyen las grabaciones ni las mediciones
              realizadas durante el estudio.
            </p>
          </div>
        </details>
      </div>

      <div class="wiki-links">
        <a
          class="button"
          href="${WIKI_PERSONAL}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Mi visualización ↗
        </a>

        <a
          class="button"
          href="${WIKI_GRUPAL}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Proyecto grupal ↗
        </a>
      </div>

      <footer class="credits closing-credits">
        ${PERFIL.nombre} · ${PERFIL.taller}
      </footer>
    </section>
  `;
}

/* =====================================================
   COMPARACIÓN INTERACTIVA
   ===================================================== */

function abrirOnda() {
  clearTimeout(transicion);

  etapa = "onda";
  fuente = -1;

  render();

  scrollTo({
    top: 0,
    behavior: "instant"
  });

  actualizarAudio();
}

function elegir(indice) {
  if (
    vista !== "comparacion" ||
    etapa !== "onda" ||
    volumenes.some(modelo => modelo.selection)
  ) {
    return;
  }

  fuente = indice;
  actualizarAudio();

  const modelo = volumenes.find(
    elemento => elemento.interactive
  );

  if (modelo) {
    modelo.selection = {
      index: indice,
      start: performance.now(),
      duration: 1350
    };
  }

  clearTimeout(transicion);

  transicion = setTimeout(() => {
    if (vista !== "comparacion") {
      return;
    }

    etapa = "detalle";

    render();

    scrollTo({
      top: 0,
      behavior: "instant"
    });
  }, reduced.matches ? 0 : 1550);
}

/* =====================================================
   EVENTOS
   ===================================================== */

app.addEventListener("click", evento => {
  const elemento = evento.target.closest(
    "[data-action]"
  );

  if (!elemento) {
    return;
  }

  const accion = elemento.dataset.action;

  if (
    ["introduccion", "ciudades", "creditos"]
      .includes(accion)
  ) {
    ir(accion);
    return;
  }

  if (accion === "ciudad") {
    ciudad = elemento.dataset.city;
    ir("sectores");
    return;
  }

  if (accion === "comparar") {
    fuente = -1;
    etapa = "onda";
    ir("comparacion");
    return;
  }

  if (accion === "onda") {
    abrirOnda();
    return;
  }

  if (accion === "general") {
    fuente = -1;
    etapa = "detalle";

    render();
    actualizarAudio();
    return;
  }

  if (accion === "elegir") {
    elegir(Number(elemento.dataset.index));
    return;
  }

  if (accion === "sector") {
    const indice = Number(elemento.dataset.index);
    const clave = `${ciudad}-${indice}`;

    if (abiertos.has(clave)) {
      abiertos.delete(clave);
    } else {
      abiertos.add(clave);
    }

    const abierto = abiertos.has(clave);

    document.querySelector(
      `#body-${indice}`
    ).hidden = !abierto;

    elemento.setAttribute(
      "aria-expanded",
      String(abierto)
    );

    elemento.querySelector(
      ".sector-hint"
    ).textContent = abierto
      ? "Cerrar y apagar este ambiente ↑"
      : "Explorar y escuchar ↓";

    actualizarAudio();
    return;
  }

  if (accion === "frase-sector") {
    const indice = Number(elemento.dataset.index);
    const clave = `${ciudad}-${indice}`;
    const sector = DATOS.ciudades[ciudad][indice];

    indices[clave] =
      ((indices[clave] || 0) + 1) %
      sector.citas.length;

    document.querySelector(
      `#quote-${indice}`
    ).innerHTML = cita(
      sector.citas[indices[clave]]
    );

    return;
  }

  if (accion === "frase-comparacion") {
    const clave = elemento.dataset.key;
    const id = `${fuente}:${clave}`;
    const lista = datosComparacion(clave).citas;

    indices[id] =
      ((indices[id] || 0) + 1) %
      lista.length;

    document.querySelector(
      `#comparison-quote-${clave}`
    ).innerHTML = cita(
      lista[indices[id]],
      true
    );
  }
});

document.querySelector("#back")
  .addEventListener("click", back);

document.querySelector("#home")
  .addEventListener("click", () => {
    historial = [];
    ir("inicio", false);
  });

document.querySelector("#about")
  .addEventListener("click", () => {
    ir("creditos");
  });

document.querySelector("#top")
  .addEventListener("click", () => {
    scrollTo({
      top: 0,
      behavior: reduced.matches
        ? "instant"
        : "smooth"
    });
  });

addEventListener(
  "scroll",
  actualizarTop,
  { passive: true }
);

document.addEventListener("keydown", evento => {
  if (evento.key !== "Escape") {
    return;
  }

  const detalle = document.querySelector(
    "details[open]"
  );

  if (detalle) {
    detalle.open = false;
    return;
  }

  if (vista !== "inicio") {
    back();
  }
});

/* =====================================================
   SONIDO
   ===================================================== */

function categoriasActivas() {
  if (
    vista === "comparacion" &&
    fuente >= 0
  ) {
    return [fuente];
  }

  if (vista !== "sectores") {
    return [];
  }

  const porSector =
    ciudad === "Valparaíso"
      ? [[0], [3], [1]]
      : [[1, 2], [3]];

  const seleccionadas = porSector.flatMap(
    (categorias, indice) =>
      abiertos.has(`${ciudad}-${indice}`)
        ? categorias
        : []
  );

  return [...new Set(seleccionadas)];
}

function prepararAudio() {
  audioHabilitado = true;
}

function obtenerPista(categoria) {
  if (pistasDeAudio.has(categoria)) {
    return pistasDeAudio.get(categoria);
  }

  const archivo =
    window.AUDIOS_DEL_PROYECTO?.[categoria];

  if (!archivo) {
    errorDeAudio =
      "No se encontró audios.js. Debe estar junto a index.html.";

    return null;
  }

  const audio = new Audio();

  audio.src = archivo;
  audio.loop = true;
  audio.preload = "metadata";
  audio.volume = 0;

  const pista = {
    audio,
    animacion: 0,
    cargando: false
  };

  audio.addEventListener("playing", () => {
    pista.cargando = false;
    updateAudioStatus();
  });

  audio.addEventListener("error", () => {
    pista.cargando = false;

    if (
      !categoriasActivas().includes(categoria)
    ) {
      return;
    }

    errorDeAudio =
      "No se pudo reproducir el audio de " +
      CATEGORIAS[categoria].nombre.toLowerCase() +
      ".";

    updateAudioStatus();
  });

  pistasDeAudio.set(categoria, pista);

  return pista;
}

function cambiarVolumen(
  pista,
  destino,
  detener = false
) {
  cancelAnimationFrame(pista.animacion);

  const inicio = pista.audio.volume;
  const comienzo = performance.now();

  function avanzar(ahora) {
    const progreso = Math.min(
      1,
      (ahora - comienzo) / 420
    );

    const suavizado =
      progreso * progreso *
      (3 - 2 * progreso);

    pista.audio.volume = Math.max(
      0,
      Math.min(
        1,
        inicio +
        (destino - inicio) * suavizado
      )
    );

    if (progreso < 1) {
      pista.animacion =
        requestAnimationFrame(avanzar);
    } else if (detener) {
      pista.audio.pause();
      pista.audio.currentTime = 0;
    }
  }

  pista.animacion =
    requestAnimationFrame(avanzar);
}

function actualizarAudio() {
  const categorias = categoriasActivas();

  const cantidad = Math.max(
    1,
    categorias.length
  );

  const nivel =
    muted || document.hidden
      ? 0
      : Number(volume.value) / 100;

  for (
    const [categoria, pista]
    of pistasDeAudio
  ) {
    if (!categorias.includes(categoria)) {
      cambiarVolumen(pista, 0, true);
    }
  }

  for (const categoria of categorias) {
    const pista = obtenerPista(categoria);

    if (!pista) {
      continue;
    }

    const naturalezaSuave =
      vista === "sectores" &&
      ciudad === "Buenos Aires" &&
      categoria === 2
        ? 0.6
        : 1;

    const volumenFinal =
      nivel *
      VOLUMEN_RELATIVO[categoria] *
      naturalezaSuave /
      Math.sqrt(cantidad);

    cambiarVolumen(
      pista,
      volumenFinal
    );

    if (
      audioHabilitado &&
      !muted &&
      !document.hidden &&
      pista.audio.paused
    ) {
      pista.cargando = true;

      pista.audio.play()
        .then(() => {
          errorDeAudio = "";
          pista.cargando = false;
          updateAudioStatus();
        })
        .catch(() => {
          pista.cargando = false;

          if (
            !categoriasActivas()
              .includes(categoria)
          ) {
            return;
          }

          errorDeAudio = pista.audio.error
            ? "El navegador no pudo reproducir esta grabación."
            : "Pulsa Activar sonido para escuchar el ambiente.";

          updateAudioStatus();
        });
    }
  }

  actualizarBotonAudio();
  updateAudioStatus();
}

function actualizarBotonAudio() {
  toggle.textContent =
    muted || errorDeAudio
      ? "Activar sonido"
      : "Silenciar";

  toggle.setAttribute(
    "aria-pressed",
    String(!muted)
  );
}

function updateAudioStatus() {
  const aviso = document.querySelector(
    "#scene-audio"
  );

  if (!aviso) {
    return;
  }

  if (errorDeAudio) {
    aviso.textContent = errorDeAudio;
    actualizarBotonAudio();
    return;
  }

  const categorias = categoriasActivas();

  if (!categorias.length) {
    aviso.textContent = "";
  } else if (muted) {
    aviso.textContent = "Sonido silenciado";
  } else if (
    categorias.some(
      categoria =>
        pistasDeAudio.get(categoria)?.cargando
    )
  ) {
    aviso.textContent = "Cargando ambiente…";
  } else {
    aviso.textContent =
      "Ambiente sonoro de referencia";
  }
}

document.addEventListener(
  "click",
  prepararAudio,
  true
);

document.addEventListener(
  "keydown",
  evento => {
    if (
      evento.key === "Enter" ||
      evento.key === " "
    ) {
      prepararAudio();
    }
  },
  true
);

toggle.addEventListener("click", () => {
  muted = errorDeAudio
    ? false
    : !muted;

  errorDeAudio = "";

  actualizarAudio();
});

volume.addEventListener(
  "input",
  actualizarAudio
);

document.addEventListener(
  "visibilitychange",
  () => {
    if (document.hidden) {
      for (
        const pista
        of pistasDeAudio.values()
      ) {
        cancelAnimationFrame(
          pista.animacion
        );

        pista.audio.pause();
        pista.audio.volume = 0;
      }
    } else {
      actualizarAudio();
    }
  }
);

/* =====================================================
   ONDA 3D OPTIMIZADA
   ===================================================== */

function iniciarGraficos() {
  const portal = document.querySelector(
    "#portal-canvas"
  );

  if (portal) {
    crearVolumen(
      portal,
      [0, 1, 2, 3],
      true
    );
  }

  document.querySelectorAll(
    "[data-volume]"
  ).forEach(elemento => {
    const colores =
      elemento.dataset.volume
        .split(",")
        .map(Number);

    crearVolumen(
      elemento.querySelector("canvas"),
      colores,
      false
    );
  });
}

function crearVolumen(
  canvas,
  colores,
  interactivo
) {
  const modelo = {
    canvas,
    c: canvas.getContext("2d"),
    colors: colores,
    interactive: interactivo,

    orbitX: orientacionOnda.x,
    orbitY: orientacionOnda.y,

    emphasis: interactivo
      ? -1
      : fuente,

    dragging: false,
    moved: 0,

    selection: null,
    zoom: 1,

    px: 0,
    py: 0,
    rx: 0,
    ry: 0,

    hover: -1,
    focus: 0,

    targets: [],

    w: 1000,
    h: 500
  };

  volumenes.push(modelo);

  if (!interactivo) {
    return;
  }

  canvas.style.touchAction = "none";

  canvas.addEventListener(
    "pointerdown",
    evento => {
      if (modelo.selection) {
        return;
      }

      modelo.dragging = true;
      modelo.moved = 0;
      modelo.lastX = evento.clientX;
      modelo.lastY = evento.clientY;

      canvas.setPointerCapture(
        evento.pointerId
      );
    }
  );

  canvas.addEventListener(
    "pointerup",
    evento => {
      modelo.dragging = false;

      if (
        canvas.hasPointerCapture(
          evento.pointerId
        )
      ) {
        canvas.releasePointerCapture(
          evento.pointerId
        );
      }
    }
  );

  canvas.addEventListener(
    "pointercancel",
    () => {
      modelo.dragging = false;
    }
  );

  canvas.addEventListener(
    "wheel",
    evento => {
      evento.preventDefault();

      modelo.zoom = Math.max(
        0.8,
        Math.min(
          1.4,
          modelo.zoom -
          evento.deltaY * 0.001
        )
      );
    },
    { passive: false }
  );

  function cercano(x, y) {
    if (!modelo.targets.length) {
      return null;
    }

    const ordenados = modelo.targets
      .map(punto => ({
        ...punto,

        distancia:
          Math.pow(
            (x - punto.x) / punto.r,
            2
          ) +
          Math.pow(
            (y - punto.y) /
            (punto.r * 0.85),
            2
          )
      }))
      .sort(
        (primero, segundo) =>
          primero.distancia -
          segundo.distancia
      );

    return ordenados[0].distancia < 2.8
      ? ordenados[0]
      : null;
  }

  canvas.addEventListener(
    "pointermove",
    evento => {
      if (modelo.selection) {
        return;
      }

      if (modelo.dragging) {
        const cambioX =
          evento.clientX - modelo.lastX;

        const cambioY =
          evento.clientY - modelo.lastY;

        modelo.orbitY += cambioX * 0.009;
        modelo.orbitX += cambioY * 0.009;

        modelo.moved +=
          Math.abs(cambioX) +
          Math.abs(cambioY);

        modelo.lastX = evento.clientX;
        modelo.lastY = evento.clientY;

        orientacionOnda.x = modelo.orbitX;
        orientacionOnda.y = modelo.orbitY;

        canvas.style.cursor = "grabbing";
        return;
      }

      const limites =
        canvas.getBoundingClientRect();

      modelo.px =
        (
          (evento.clientX - limites.left) /
          limites.width
        ) * 2 - 1;

      modelo.py =
        (
          (evento.clientY - limites.top) /
          limites.height
        ) * 2 - 1;

      const punto = cercano(
        (
          (evento.clientX - limites.left) /
          limites.width
        ) * modelo.w,

        (
          (evento.clientY - limites.top) /
          limites.height
        ) * modelo.h
      );

      modelo.hover = punto ? punto.i : -1;

      canvas.style.cursor =
        punto ? "pointer" : "default";
    }
  );

  canvas.addEventListener(
    "pointerleave",
    () => {
      modelo.px = 0;
      modelo.py = 0;
      modelo.hover = -1;
    }
  );

  canvas.addEventListener(
    "click",
    evento => {
      if (
        modelo.moved > 6 ||
        modelo.selection
      ) {
        return;
      }

      const limites =
        canvas.getBoundingClientRect();

      const punto = cercano(
        (
          (evento.clientX - limites.left) /
          limites.width
        ) * modelo.w,

        (
          (evento.clientY - limites.top) /
          limites.height
        ) * modelo.h
      );

      if (punto) {
        elegir(punto.i);
      }
    }
  );

  canvas.addEventListener(
    "keydown",
    evento => {
      if (
        evento.key === "ArrowRight" ||
        evento.key === "ArrowLeft"
      ) {
        evento.preventDefault();

        modelo.focus =
          (
            modelo.focus +
            (
              evento.key === "ArrowRight"
                ? 1
                : 3
            )
          ) % 4;

        modelo.hover = modelo.focus;
      }

      if (
        evento.key === "Enter" ||
        evento.key === " "
      ) {
        evento.preventDefault();
        elegir(modelo.focus);
      }
    }
  );
}

function dibujarVolumen(modelo, tiempoActual) {
  const limites =
    modelo.canvas.getBoundingClientRect();

  if (
    !limites.width ||
    !limites.height ||
    limites.bottom < 0 ||
    limites.top > innerHeight
  ) {
    return;
  }

  const ancho = Math.min(
    1120,
    Math.round(limites.width)
  );

  const alto = Math.min(
    600,
    Math.round(limites.height)
  );

  if (
    modelo.canvas.width !== ancho ||
    modelo.canvas.height !== alto
  ) {
    modelo.canvas.width = ancho;
    modelo.canvas.height = alto;
  }

  modelo.w = ancho;
  modelo.h = alto;

  const contexto = modelo.c;

  contexto.clearRect(0, 0, ancho, alto);

  modelo.rx +=
    (modelo.py * 0.18 - modelo.rx) * 0.08;

  modelo.ry +=
    (modelo.px * 0.24 - modelo.ry) * 0.08;

  const progreso = modelo.selection
    ? Math.min(
        1,
        (
          performance.now() -
          modelo.selection.start
        ) / modelo.selection.duration
      )
    : 0;

  const giro =
    progreso *
    progreso *
    (3 - 2 * progreso);

  const anguloX =
    -0.35 +
    Math.sin(tiempoActual * 0.18) * 0.10 +
    modelo.rx +
    modelo.orbitX;

  const anguloY =
    0.24 +
    Math.sin(tiempoActual * 0.13) * 0.19 +
    modelo.ry +
    modelo.orbitY +
    giro * Math.PI * 2;

  const anguloZ =
    Math.sin(tiempoActual * 0.15) * 0.035;

  const escala = Math.min(
    ancho / 6.5,
    alto / 3.1
  ) * modelo.zoom;

  function proyectar(x, y, z) {
    const vertical =
      y * Math.cos(anguloX) -
      z * Math.sin(anguloX);

    const fondo =
      y * Math.sin(anguloX) +
      z * Math.cos(anguloX);

    const horizontal =
      x * Math.cos(anguloY) +
      fondo * Math.sin(anguloY);

    const profundidad =
      -x * Math.sin(anguloY) +
      fondo * Math.cos(anguloY);

    const perspectiva =
      6 / (6 - profundidad);

    return {
      x:
        ancho / 2 +
        (
          horizontal * Math.cos(anguloZ) -
          vertical * Math.sin(anguloZ)
        ) * escala * perspectiva,

      y:
        alto / 2 +
        (
          horizontal * Math.sin(anguloZ) +
          vertical * Math.cos(anguloZ)
        ) * escala * perspectiva,

      z: profundidad
    };
  }

  function colorActual(indice) {
    const base = CATEGORIAS[indice].rgb;

    if (!modelo.selection) {
      return base;
    }

    const destino =
      CATEGORIAS[modelo.selection.index].rgb;

    const mezcla = Math.min(
      1,
      progreso * 1.3
    );

    return base.map(
      (valor, canal) => Math.round(
        valor +
        (destino[canal] - valor) * mezcla
      )
    );
  }

  const centros =
    modelo.colors.length === 1
      ? [0]
      : [-1.56, -0.52, 0.52, 1.56];

  const anillos = [];

  modelo.targets = [];

  modelo.colors.forEach((color, indice) => {
    const centro = centros[indice];
    const fase = color * 1.45;

    const centroPantalla =
      proyectar(centro, 0, 0);

    const rgb = colorActual(color).join(",");

    const destacado =
      modelo.emphasis < 0 ||
      modelo.emphasis === color;

    const presencia =
      destacado ? 1 : 0.42;

    modelo.targets.push({
      i: color,
      x: centroPantalla.x,
      y: centroPantalla.y,
      r: escala * 0.73
    });

    const halo =
      contexto.createRadialGradient(
        centroPantalla.x,
        centroPantalla.y,
        0,
        centroPantalla.x,
        centroPantalla.y,
        escala * 0.95
      );

    halo.addColorStop(
      0,
      `rgba(${rgb},${0.13 * presencia})`
    );

    halo.addColorStop(
      1,
      `rgba(${rgb},0)`
    );

    contexto.fillStyle = halo;

    contexto.fillRect(
      centroPantalla.x - escala,
      centroPantalla.y - escala,
      escala * 2,
      escala * 2
    );

    for (
      let seccion = 0;
      seccion < 19;
      seccion++
    ) {
      const recorrido =
        seccion / 9 - 1;

      const radio =
        (
          0.91 +
          0.055 * Math.sin(
            tiempoActual * 0.8 + fase
          )
        ) *
        Math.exp(
          -recorrido * recorrido * 2.7
        ) *
        (
          0.80 +
          0.16 * Math.cos(
            recorrido * 5.5 +
            tiempoActual * 0.4 +
            fase
          )
        );

      const puntos = [];
      let profundidad = 0;

      for (
        let paso = 0;
        paso <= 32;
        paso++
      ) {
        const angulo =
          paso / 32 * Math.PI * 2;

        const irregularidad =
          1 +
          0.05 * Math.sin(
            angulo * 3 +
            tiempoActual * 0.5 +
            fase +
            recorrido
          );

        const punto = proyectar(
          centro + recorrido * 0.82,

          Math.cos(angulo) *
          radio *
          irregularidad,

          Math.sin(angulo) *
          radio *
          0.85 *
          irregularidad
        );

        puntos.push(punto);
        profundidad += punto.z;
      }

      anillos.push({
        puntos,
        z: profundidad / puntos.length,
        rgb,
        presencia,
        color
      });
    }
  });

  anillos.sort(
    (primero, segundo) =>
      primero.z - segundo.z
  );

  for (const anillo of anillos) {
    const frente = Math.max(
      0,
      Math.min(
        1,
        (anillo.z + 1.7) / 3.4
      )
    );

    const resaltado =
      modelo.hover === anillo.color
        ? 1.25
        : 1;

    const presencia =
      anillo.presencia * resaltado;

    contexto.beginPath();

    anillo.puntos.forEach(
      (punto, indice) => {
        if (indice) {
          contexto.lineTo(punto.x, punto.y);
        } else {
          contexto.moveTo(punto.x, punto.y);
        }
      }
    );

    contexto.closePath();

    contexto.fillStyle =
      `rgba(${anillo.rgb},` +
      `${(0.018 + frente * 0.025) * presencia})`;

    contexto.fill();

    contexto.strokeStyle =
      `rgba(${anillo.rgb},` +
      `${(0.075 + frente * 0.22) * presencia})`;

    contexto.lineWidth =
      frente > 0.55 ? 1.05 : 0.7;

    contexto.stroke();
  }
}

/* =====================================================
   ANIMACIÓN
   ===================================================== */

function frame(milisegundos) {
  requestAnimationFrame(frame);

  if (
    document.hidden ||
    milisegundos - ultimo < 16
  ) {
    return;
  }

  const delta = Math.min(
    (milisegundos - ultimo) / 1000,
    0.06
  );

  ultimo = milisegundos;

  if (!reduced.matches) {
    tiempo += delta * 1.45;
  }

  for (const modelo of volumenes) {
    dibujarVolumen(modelo, tiempo);
  }
}

/* =====================================================
   ARRANQUE
   ===================================================== */

render();
requestAnimationFrame(frame);