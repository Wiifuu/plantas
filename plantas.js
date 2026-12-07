const PLANTAS_DATA = [
  {
    id: "aloe-vera",
    nombre: "Aloe vera (Sábila)",
    emoji: "🪴",
    calida: false,
    linea1: "Hidrata y regenera la piel; alivia irritaciones y quemaduras.",
    linea2: "Aplicación tópica del gel natural sobre la piel limpia.",
    paraQueSirve: [
      "Hidrata y regenera la piel.",
      "Alivia irritaciones, quemaduras y pequeñas heridas.",
      "Tiene efecto cicatrizante."
    ],
    comoSeToma: "Aplicación tópica: aplicar el gel natural de la hoja sobre la piel limpia.",
    consejos: "No ingerir el látex amarillo (puede ser tóxico).",
    riego: "Espaciado; dejar secar el sustrato entre riegos.",
    luz: "Mucha luz brillante o sol suave.",
    precaucion: "No ingerir el látex amarillo (puede ser tóxico)."
  },
  {
    id: "yerbabuena",
    nombre: "Yerbabuena",
    emoji: "🌿",
    calida: false,
    linea1: "Mejora la digestión, alivia hinchazón, gases y náuseas.",
    linea2: "Infusión: 1 cucharada de hojas en 1 taza de agua caliente, reposar 5–10 min.",
    paraQueSirve: [
      "Mejora la digestión.",
      "Alivia hinchazón, gases y náuseas.",
      "Refresca el aliento."
    ],
    comoSeToma: "Infusión: 1 cucharada de hojas en 1 taza de agua caliente, dejar reposar 5–10 min.",
    consejos: "No exceder 3 tazas al día.",
    riego: "Regular, manteniendo humedad sin encharcar.",
    luz: "Luz brillante o semisombra.",
    precaucion: "No exceder 3 tazas al día."
  },
  {
    id: "menta",
    nombre: "Menta",
    emoji: "🌱",
    calida: false,
    linea1: "Alivia gases, molestias estomacales, náuseas y estrés.",
    linea2: "Infusión: 6–8 hojas en 1 litro de agua, dejar reposar y colar.",
    paraQueSirve: [
      "Alivia gases y molestias estomacales.",
      "Reduce náuseas y estrés.",
      "Aporta sensación de frescura."
    ],
    comoSeToma: "Infusión: 6–8 hojas en 1 litro de agua, dejar reposar y colar.",
    consejos: "Evitar en exceso en personas con reflujo.",
    riego: "Moderado a frecuente con buen drenaje.",
    luz: "Semisombra o luz indirecta brillante.",
    precaucion: "Evitar en exceso en personas con reflujo."
  },
  {
    id: "oregano",
    nombre: "Orégano",
    emoji: "🌸",
    calida: false,
    linea1: "Combate resfríos, problemas digestivos y tiene propiedades antibacterianas.",
    linea2: "Infusión: 1 cucharadita de hojas en 1 taza de agua, reposar 5–10 min.",
    paraQueSirve: [
      "Combate resfríos y problemas digestivos.",
      "Tiene propiedades antibacterianas."
    ],
    comoSeToma: "Infusión: 1 cucharadita de hojas en 1 taza de agua, reposar 5–10 min.",
    consejos: "No usar en exceso, puede irritar el estómago.",
    riego: "Moderado; dejar secar la capa superior.",
    luz: "Buena iluminación o sol directo.",
    precaucion: "No usar en exceso, puede irritar el estómago."
  },
  {
    id: "romero",
    nombre: "Romero",
    emoji: "🌲",
    calida: false,
    linea1: "Mejora la digestión, alivia dolores musculares y estimula la memoria.",
    linea2: "Infusión: 1 cucharada en 1 litro de agua, dejar reposar y colar.",
    paraQueSirve: [
      "Mejora la digestión.",
      "Alivia dolores musculares.",
      "Estimula la memoria."
    ],
    comoSeToma: "Infusión: 1 cucharada en 1 litro de agua, dejar reposar y colar.",
    consejos: "No consumir en embarazo y evitar en exceso.",
    riego: "Espaciado y con sustrato bien drenado.",
    luz: "Sol directo varias horas al día.",
    precaucion: "No consumir en embarazo y evitar en exceso."
  },
  {
    id: "albahaca",
    nombre: "Albahaca",
    emoji: "🍃",
    calida: false,
    linea1: "Facilita la digestión, alivia cólicos y gases, aporta antioxidantes.",
    linea2: "Infusión o uso en comidas: hojas frescas en agua caliente o ensaladas.",
    paraQueSirve: [
      "Facilita la digestión.",
      "Alivia cólicos y gases.",
      "Aporta antioxidantes."
    ],
    comoSeToma: "Infusión o uso en comidas: hojas frescas en agua caliente o en ensaladas.",
    consejos: "Puede causar alergias en personas sensibles.",
    riego: "Frecuente y suave sin encharcar.",
    luz: "Mucha luz o sol suave.",
    precaucion: "Puede causar alergias en personas sensibles."
  },
  {
    id: "melisa-toronjil",
    nombre: "Melisa (Toronjil)",
    emoji: "🍀",
    calida: false,
    linea1: "Reduce estrés y ansiedad, alivia el insomnio y mejora la digestión.",
    linea2: "Infusión: 1 cucharada en 1 taza de agua, dejar reposar 5–10 min.",
    paraQueSirve: [
      "Reduce el estrés y la ansiedad.",
      "Alivia el insomnio.",
      "Mejora la digestión."
    ],
    comoSeToma: "Infusión: 1 cucharada en 1 taza de agua, dejar reposar 5–10 min.",
    consejos: "Ideal antes de dormir.",
    riego: "Moderado, manteniendo frescura.",
    luz: "Semisombra o luz filtrada.",
    precaucion: "Ideal antes de dormir; consultar si tomas fármacos sedantes."
  },
  {
    id: "llanten-mayor",
    nombre: "Llantén mayor",
    emoji: "🌾",
    calida: false,
    linea1: "Alivia tos y afecciones respiratorias, cicatrizante, antiinflamatorio y digestivo.",
    linea2: "Infusión: 2 cucharadas en 1 litro de agua, reposar y colar.",
    paraQueSirve: [
      "Alivia la tos y afecciones respiratorias.",
      "Cicatrizante y antiinflamatorio.",
      "Mejora la digestión."
    ],
    comoSeToma: "Infusión: 2 cucharadas en 1 litro de agua, reposar y colar.",
    consejos: "Uso externo en heridas y no exceder su consumo.",
    riego: "Regular, sin encharcar.",
    luz: "Sol suave o semisombra.",
    precaucion: "Uso externo en heridas y no exceder su consumo."
  },
  {
    id: "paico",
    nombre: "Paico",
    emoji: "🌿",
    calida: true,
    linea1: "Combate parásitos intestinales y alivia gases y cólicos.",
    linea2: "Infusión suave (pocas hojas) en 1 taza de agua.",
    paraQueSirve: [
      "Combate parásitos intestinales.",
      "Alivia gases y cólicos."
    ],
    comoSeToma: "Infusión suave (pocas hojas) en 1 taza de agua.",
    consejos: "No usar en exceso, puede ser tóxico.",
    riego: "Moderado con buen drenaje.",
    luz: "Buena luz natural o semisombra.",
    precaucion: "No usar en exceso, puede ser tóxico."
  },
  {
    id: "poleo",
    nombre: "Poleo",
    emoji: "🪻",
    calida: true,
    linea1: "Mejora la digestión y alivia gases y cólicos.",
    linea2: "Infusión: 1 cucharadita en 1 taza de agua, reposar 5–10 min.",
    paraQueSirve: [
      "Mejora la digestión.",
      "Alivia gases y cólicos."
    ],
    comoSeToma: "Infusión: 1 cucharadita en 1 taza de agua, reposar 5–10 min.",
    consejos: "Evitar en embarazo y niños.",
    riego: "Regular, evitando exceso de humedad.",
    luz: "Semisombra o luz brillante.",
    precaucion: "Evitar en embarazo y niños."
  },
  {
    id: "ruda",
    nombre: "Ruda",
    emoji: "🌼",
    calida: true,
    linea1: "Alivia cólicos y espasmos; se usa como repelente natural.",
    linea2: "No se recomienda su consumo como infusión medicinal.",
    paraQueSirve: [
      "Alivia cólicos y espasmos.",
      "Se usa como repelente natural."
    ],
    comoSeToma: "No se recomienda su consumo como infusión medicinal.",
    consejos: "Puede ser tóxica, especialmente en embarazadas.",
    riego: "Moderado; dejar secar ligeramente entre riegos.",
    luz: "Luz brillante o sol parcial.",
    precaucion: "Puede ser tóxica, especialmente en embarazadas."
  },
  {
    id: "viadil-cedron",
    nombre: "Viadil (si es cedrón)",
    emoji: "🎋",
    calida: true,
    linea1: "Calma nervios y ansiedad y alivia molestias digestivas.",
    linea2: "Infusión: 1 cucharada en 1 litro de agua, reposar y colar.",
    paraQueSirve: [
      "Calma nervios y ansiedad.",
      "Alivia molestias digestivas."
    ],
    comoSeToma: "Infusión: 1 cucharada en 1 litro de agua, reposar y colar.",
    consejos: "Evitar uso prolongado.",
    riego: "Moderado con buen drenaje.",
    luz: "Luz brillante o sol filtrado.",
    precaucion: "Evitar uso prolongado."
  }
];

const CONSEJOS_GENERALES_PLANTAS = [
  "Usa agua recién hervida.",
  "Deja reposar 5–10 min.",
  "Cuela antes de beber."
];

const AVISO_IMPORTANTE_PLANTAS = [
  "No todas las plantas son aptas para todos.",
  "Consulta a un profesional si tomas medicamentos, estás embarazada, tienes alguna enfermedad o presentas reacciones adversas.",
  "Las plantas medicinales son un apoyo natural, pero no reemplazan el tratamiento médico."
];
```[cite: 21]

---

### 2. Mostrar `paraQueSirve`, `comoSeToma` y `consejos` al escanear el QR (`renderFicha` en `app.js`)

Para que al escanear el QR de una planta (`?id=...`) se muestren en detalle los puntos de **¿Para qué sirve?**, **¿Cómo se toma?** y **Consejos / precauciones** de esa planta en particular, actualiza la función `renderFicha(planta)` en tu `app.js` con este bloque:

```javascript
async function renderFicha(planta) {
  vistaCatalogo.classList.add("hidden");
  vistaPlanta.classList.remove("hidden");
  vistaPlanta.classList.toggle("tema-calido", Boolean(planta.calida));

  const urlPlanta = obtenerUrlPlanta(planta.id);
  const listaUsos = Array.isArray(planta.paraQueSirve)
    ? `<ul style="margin: 0.35rem 0 0; padding-left: 1.15rem;">${planta.paraQueSirve.map((item) => `<li>${item}</li>`).join("")}</ul>`
    : `<p style="margin: 0.35rem 0 0;">${planta.paraQueSirve || ""}</p>`;

  vistaPlanta.innerHTML = `
    <div style="margin-bottom: 1rem;">
      <a href="index.html" class="mini-btn">← Volver al listado</a>
    </div>
    <div class="ficha-header">
      <div class="circulo-icono">${planta.emoji}</div>
      <div>
        <h1 class="planta-titulo" style="font-size: 1.45rem;">${planta.nombre}</h1>
        <p class="planta-linea">Plantas Medicinales · Para qué sirven y cómo se toman</p>
      </div>
    </div>
    <div class="ficha-detalles">
      <div class="detalle-box">
        <strong>🌿 ¿Para qué sirve?</strong>
        ${listaUsos}
      </div>
      <div class="detalle-box">
        <strong>🍵 ¿Cómo se toma?</strong>
        <p style="margin: 0.35rem 0 0;">${planta.comoSeToma || planta.riego}</p>
      </div>
      <div class="detalle-box">
        <strong>⚠️ Consejos y precauciones</strong>
        <p style="margin: 0.35rem 0 0;">${planta.consejos || planta.precaucion}</p>
      </div>
    </div>
    <p class="planta-linea" style="margin-bottom: 1rem; font-size: 0.8rem;">
      <strong>Importante:</strong> Las plantas medicinales son un apoyo natural, no reemplazan el tratamiento médico; consulta con un profesional si estás embarazada, tomas medicamentos o tienes alguna condición de salud.
    </p>
    <div class="qr-panel">
      <canvas id="qr-detalle"></canvas>
      <span class="qr-url">${urlPlanta}</span>
    </div>
  `;

  pintarQR(document.getElementById("qr-detalle"), urlPlanta, 180);
}
```[cite: 21]

---

### Cómo aplicarlo
1. Reemplaza el contenido de `plantas.js` por el código de arriba y actualiza `renderFicha` en `app.js`[cite: 21].
2. Sube los cambios a GitHub (`git add plantas.js app.js`, `git commit -m "Actualizar fichas medicinales por QR"`, `git push`).
3. Espera el despliegue en Vercel y prueba abriendo o escaneando cualquier enlace (`?id=aloe-vera`, `?id=melisa-toronjil`, `?id=ruda`, etc.)[cite: 21].

*(Nota: la información de uso tradicional y precauciones proviene directamente de la infografía proporcionada[cite: 21]; ante síntomas, embarazo, medicación o dudas clínicas, conviene consultarlo con un profesional de la salud.)*
