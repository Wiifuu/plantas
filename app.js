const DOMINIO_PRODUCCION = "https://www.lexitify.fun";

const vistaPlanta = document.getElementById("vista-planta");
const vistaCatalogo = document.getElementById("vista-catalogo");
const gridPlantas = document.getElementById("grid-plantas");
const buscador = document.getElementById("buscador");

function obtenerUrlPlanta(id) {
  const limpio = DOMINIO_PRODUCCION.replace(/\/+$/, "");
  const base = window.location.protocol.startsWith("http")
    ? `${window.location.origin}${window.location.pathname.replace(/\/[^/]*$/, "")}`.replace(/\/+$/, "")
    : limpio;
  return `${base}/?id=${encodeURIComponent(id)}`;
}

function pintarQR(canvas, texto, pxSize = 180) {
  if (!canvas) return;

  if (typeof window.qrcode !== "function") {
    console.error("No se cargó la librería qrcode-generator. Revisa la conexión o el <script> en index.html.");
    return;
  }

  const qr = window.qrcode(0, "M");
  qr.addData(texto);
  qr.make();

  const count = qr.getModuleCount();
  const quiet = 4; // Margen blanco estándar para facilitar el enfoque de la cámara
  const total = count + quiet * 2;
  const scale = Math.max(4, Math.floor(pxSize / total));
  const finalSize = total * scale;

  canvas.width = finalSize;
  canvas.height = finalSize;

  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, finalSize, finalSize);

  ctx.fillStyle = "#000000";
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (qr.isDark(r, c)) {
        ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
      }
    }
  }
}

async function renderFicha(planta) {
  vistaCatalogo.classList.add("hidden");
  vistaPlanta.classList.remove("hidden");
  vistaPlanta.classList.toggle("tema-calido", Boolean(planta.calida));

  const urlPlanta = obtenerUrlPlanta(planta.id);

  vistaPlanta.innerHTML = `
    <div style="margin-bottom: 1rem;">
      <a href="index.html" class="mini-btn">← Volver al listado</a>
    </div>
    <div class="ficha-header">
      <div class="circulo-icono">${planta.emoji}</div>
      <div>
        <h1 class="planta-titulo" style="font-size: 1.45rem;">${planta.nombre}</h1>
        <p class="planta-linea">${planta.linea1}</p>
        <p class="planta-linea">${planta.linea2}</p>
      </div>
    </div>
    <div class="ficha-detalles">
      <div class="detalle-box"><strong>💧 Riego</strong>${planta.riego}</div>
      <div class="detalle-box"><strong>☀️ Luz</strong>${planta.luz}</div>
      <div class="detalle-box"><strong>📌 Nota / Precaución</strong>${planta.precaucion}</div>
    </div>
    <div class="qr-panel">
      <canvas id="qr-detalle"></canvas>
      <span class="qr-url">${urlPlanta}</span>
    </div>
  `;

  pintarQR(document.getElementById("qr-detalle"), urlPlanta, 200);
}

async function renderCatalogo(filtro = "") {
  vistaPlanta.classList.add("hidden");
  vistaCatalogo.classList.remove("hidden");

  const q = filtro.trim().toLowerCase();
  const lista = PLANTAS_DATA.filter(
    (p) =>
      p.nombre.toLowerCase().includes(q) ||
      p.linea1.toLowerCase().includes(q) ||
      p.linea2.toLowerCase().includes(q)
  );

  gridPlantas.innerHTML = "";

  for (const planta of lista) {
    const urlPlanta = obtenerUrlPlanta(planta.id);
    const card = document.createElement("article");
    card.className = `planta-card${planta.calida ? " tema-calido" : ""}`;
    card.innerHTML = `
      <div class="circulo-icono">${planta.emoji}</div>
      <div class="planta-info">
        <h2 class="planta-titulo">${planta.nombre}</h2>
        <p class="planta-linea">${planta.linea1}</p>
        <p class="planta-linea">${planta.linea2}</p>
        <div class="planta-acciones">
          <a href="?id=${encodeURIComponent(planta.id)}" class="mini-btn">Ficha y QR</a>
        </div>
        <div class="qr-panel" id="box-qr-${planta.id}" style="margin-top: 0.6rem; padding: 0.55rem;">
          <canvas id="canvas-qr-${planta.id}"></canvas>
          <span class="qr-url">${urlPlanta}</span>
        </div>
      </div>
    `;
    gridPlantas.appendChild(card);

    const canvas = card.querySelector(`#canvas-qr-${planta.id}`);
    pintarQR(canvas, urlPlanta, 150);
  }
}

buscador.addEventListener("input", (e) => {
  renderCatalogo(e.target.value);
});

(async function init() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  if (id) {
    const encontrada = PLANTAS_DATA.find((p) => p.id === id);
    if (encontrada) {
      await renderFicha(encontrada);
      return;
    }
  }
  await renderCatalogo();
})();
