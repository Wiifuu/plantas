const DOMINIO_PRODUCCION = "https://www.lexitify.fun/";

const vistaPlanta = document.getElementById("vista-planta");
const vistaCatalogo = document.getElementById("vista-catalogo");
const gridPlantas = document.getElementById("grid-plantas");
const buscador = document.getElementById("buscador");

function obtenerUrlPlanta(id) {
  const base = window.location.protocol.startsWith("http")
    ? `${window.location.origin}${window.location.pathname.replace(/\/[^/]*$/, "")}`
    : DOMINIO_PRODUCCION;
  return `${base}/?id=${encodeURIComponent(id)}`;
}

/* Generador QR real en Canvas (Modo Byte, nivel L, versiones 1 a 6) */
const QRReal = (() => {
  const EXP = new Uint8Array(256);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 256) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const rem = new Array(ecLen).fill(0);
    for (const byte of data) {
      const factor = byte ^ rem[0];
      rem.shift();
      rem.push(0);
      for (let i = 0; i < ecLen; i++) {
        rem[i] ^= gfMul(gen[i], factor);
      }
    }
    return rem;
  }

  const CAP_L = [0, 17, 32, 53, 78, 106, 134];
  const EC_L = [0, 7, 10, 15, 20, 26, 18];
  const BLOCKS_L = [0, 1, 1, 1, 1, 1, 2];
  const ALIGN_POS = {
    2: [6, 18],
    3: [6, 22],
    4: [6, 26],
    5: [6, 30],
    6: [6, 34]
  };

  function buildMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    let ver = 1;
    while (ver <= 6 && CAP_L[ver] < bytes.length) ver++;
    if (ver > 6) throw new Error("URL demasiado larga para QR v1-v6");

    const size = ver * 4 + 17;
    const matrix = Array.from({ length: size }, () => Array(size).fill(null));
    const reserved = Array.from({ length: size }, () => Array(size).fill(false));

    function placeFinder(r, c) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const rr = r + dr;
          const cc = c + dc;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          const inBorder = dr === -1 || dr === 7 || dc === -1 || dc === 7;
          const inOuter = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          matrix[rr][cc] = !inBorder && (inOuter || inInner);
          reserved[rr][cc] = true;
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      const bit = i % 2 === 0;
      if (!reserved[6][i]) {
        matrix[6][i] = bit;
        reserved[6][i] = true;
      }
      if (!reserved[i][6]) {
        matrix[i][6] = bit;
        reserved[i][6] = true;
      }
    }

    if (ALIGN_POS[ver]) {
      const centers = ALIGN_POS[ver];
      for (const r of centers) {
        for (const c of centers) {
          if (
            (r === 6 && c === 6) ||
            (r === 6 && c === centers[centers.length - 1]) ||
            (c === 6 && r === centers[centers.length - 1])
          ) {
            continue;
          }
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const rr = r + dr;
              const cc = c + dc;
              matrix[rr][cc] = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
              reserved[rr][cc] = true;
            }
          }
        }
      }
    }

    matrix[size - 8][8] = true;
    reserved[size - 8][8] = true;

    for (let i = 0; i < 8; i++) {
      reserved[8][i] = true;
      reserved[8][size - 1 - i] = true;
      reserved[i][8] = true;
      reserved[size - 1 - i][8] = true;
    }
    reserved[8][8] = true;

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    for (const b of bytes) pushBits(b, 8);

    const totalDataBytes = CAP_L[ver];
    const totalDataBits = totalDataBytes * 8;
    const termLen = Math.min(4, totalDataBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | (bits[i + j] || 0);
      dataBytes.push(byte);
    }

    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataBytes.length < totalDataBytes) {
      dataBytes.push(padBytes[padIdx % 2]);
      padIdx++;
    }

    const numBlocks = BLOCKS_L[ver];
    const ecLen = EC_L[ver];
    const baseLen = Math.floor(totalDataBytes / numBlocks);
    const extra = totalDataBytes % numBlocks;

    const dBlocks = [];
    const eBlocks = [];
    let cursor = 0;
    for (let b = 0; b < numBlocks; b++) {
      const len = baseLen + (b >= numBlocks - extra ? 1 : 0);
      const chunk = dataBytes.slice(cursor, cursor + len);
      cursor += len;
      dBlocks.push(chunk);
      eBlocks.push(rsEncode(chunk, ecLen));
    }

    const finalBytes = [];
    const maxLen = Math.max(...dBlocks.map((item) => item.length));
    for (let i = 0; i < maxLen; i++) {
      for (const blk of dBlocks) if (i < blk.length) finalBytes.push(blk[i]);
    }
    for (let i = 0; i < ecLen; i++) {
      for (const blk of eBlocks) finalBytes.push(blk[i]);
    }

    const finalBits = [];
    for (const byte of finalBytes) {
      for (let i = 7; i >= 0; i--) finalBits.push((byte >> i) & 1);
    }

    let bitIdx = 0;
    let dir = -1;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let row = dir === -1 ? size - 1 : 0; row >= 0 && row < size; row += dir) {
        for (let cOffset = 0; cOffset < 2; cOffset++) {
          const c = col - cOffset;
          if (!reserved[row][c]) {
            const bit = bitIdx < finalBits.length ? finalBits[bitIdx++] : 0;
            const masked = (row + c) % 2 === 0 ? bit ^ 1 : bit;
            matrix[row][c] = masked === 1;
          }
        }
      }
      dir *= -1;
    }

    const fmtBits = [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0];
    for (let i = 0; i < 6; i++) matrix[8][i] = fmtBits[i] === 1;
    matrix[8][7] = fmtBits[6] === 1;
    matrix[8][8] = fmtBits[7] === 1;
    matrix[7][8] = fmtBits[8] === 1;
    for (let i = 9; i < 15; i++) matrix[14 - i][8] = fmtBits[i] === 1;

    for (let i = 0; i < 8; i++) matrix[size - 1 - i][8] = fmtBits[i] === 1;
    for (let i = 8; i < 15; i++) matrix[8][size - 15 + i] = fmtBits[i] === 1;

    return matrix;
  }

  function drawToCanvas(canvas, text, pxSize = 140) {
    if (!canvas) return;
    const matrix = buildMatrix(text);
    const count = matrix.length;
    const quiet = 2;
    const total = count + quiet * 2;
    const scale = Math.max(2, Math.floor(pxSize / total));
    const finalSize = total * scale;

    canvas.width = finalSize;
    canvas.height = finalSize;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, finalSize, finalSize);

    ctx.fillStyle = "#1a2e22";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (matrix[r][c]) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
  }

  return { drawToCanvas };
})();

async function pintarQR(canvas, texto, size) {
  if (!canvas) return;
  try {
    QRReal.drawToCanvas(canvas, texto, size);
  } catch (err) {
    console.error("Error al generar QR:", err);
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
        </div>
        <div class="qr-panel" id="box-qr-${planta.id}" style="margin-top: 0.6rem; padding: 0.55rem;">
          <canvas id="canvas-qr-${planta.id}"></canvas>
          <span class="qr-url">${urlPlanta}</span>
        </div>
      </div>
    `;
    gridPlantas.appendChild(card);

    const canvas = card.querySelector(`#canvas-qr-${planta.id}`);
    await pintarQR(canvas, urlPlanta, 120);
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
