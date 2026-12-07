const vistaPlanta = document.getElementById("vista-planta");
const vistaCatalogo = document.getElementById("vista-catalogo");
const gridPlantas = document.getElementById("grid-plantas");
const buscador = document.getElementById("buscador");

function obtenerUrlPlanta(id) {
  const url = new URL(window.location.href);
  url.searchParams.set("id", id);
  return url.toString();
}

async function pintarQR(canvas, texto, size) {
  if (!canvas) return;
  if (window.QRCode && typeof window.QRCode.toCanvas === "function") {
    try {
      await window.QRCode.toCanvas(canvas, texto, { width: size, margin: 1 });
      return;
    } catch {
      // Fallback visual si no hay conexión al CDN en local
    }
  }
  const ctx = canvas.getContext("2d");
  canvas.width = size;
  canvas.height = size;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = "#275d3b";
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, size - 12, size - 12);
  ctx.fillStyle = "#23382c";
  ctx.font = "11px sans-serif";
  ctx.fillText("QR: " + texto.slice(-18), 12, size / 2);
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

  await pintarQR(document.getElementById("qr-detalle"), urlPlanta, 165);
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
          <button type="button" class="mini-btn" data-ver-qr="${planta.id}">Ver QR aquí</button>
        </div>
        <div class="qr-panel hidden" id="box-qr-${planta.id}" style="margin-top: 0.6rem; padding: 0.55rem;">
          <canvas id="canvas-qr-${planta.id}"></canvas>
          <span class="qr-url">${urlPlanta}</span>
        </div>
      </div>
    `;
    gridPlantas.appendChild(card);
  }
}

document.addEventListener("click", async (e) => {
  const btnQr = e.target.closest("[data-ver-qr]");
  if (!btnQr) return;
  const id = btnQr.getAttribute("data-ver-qr");
  const box = document.getElementById(`box-qr-${id}`);
  const canvas = document.getElementById(`canvas-qr-${id}`);
  if (!box || !canvas) return;
  box.classList.toggle("hidden");
  if (!box.classList.contains("hidden")) {
    await pintarQR(canvas, obtenerUrlPlanta(id), 120);
  }
});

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
