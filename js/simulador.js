const USUARIO = {}

function registrarUsuario(e) {
    e.preventDefault();
  
    const nombre = document.querySelector("#nombre").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
  
    if (!nombre || !email || !password) {
      mostrarMensaje("Por favor, completa todos los campos.", "error");
      return;
    }
  
    const usuario = { nombre, email, password };
    localStorage.setItem("usuario_registrado", JSON.stringify(usuario));
    mostrarMensaje("Usuario registrado con éxito.");
    log("Usuario registrado:", usuario);
  
    document.querySelector("#form-registro").reset();
  }
  

const RETIROS = [
    {
      id: "martinez",
      nombre: "Martínez (Paola)",
      contacto: "Coordinación por WhatsApp",
      telefono: "+54 9 11 3041-3331",
      direccion: "Castro Barros 1250, Martínez",
      mapa: "https://www.google.com/maps/place/CPL,+Castro+Barros+1250,+B1640+Martínez,+Provincia+de+Buenos+Aires/@-34.4923228,-58.524166,17z/data=!3m1!4b1!4m6!3m5!1s0x95bcb05a3d519703:0xed833901da141733!8m2!3d-34.4923272!4d-58.5215857!16s%2Fg%2F11jtyjs_sy?entry=ttu&g_ep=EgoyMDI1MDkyNC4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      id: "maschwitz",
      nombre: "Ing. Maschwitz (Agostina)",
      contacto: "Entrega Agostina",
      telefono: "+54 9 11 6042-9954",
      direccion: "Colombres 1350, Ing. Maschwitz",
      mapa: "https://www.google.com/maps/place/Colombres+1350,+B1623DMX+Ingeniero+Maschwitz,+Provincia+de+Buenos+Aires/@-34.3716201,-58.7475778,17z/data=!3m1!4b1!4m6!3m5!1s0x95bc9ff09c4c4c6b:0x49832ae89670fabd!8m2!3d-34.3716246!4d-58.7449975!16s%2Fg%2F11s9k5k4dz?entry=ttu&g_ep=EgoyMDI1MDkyNC4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      id: "tigre",
      nombre: "Tigre (Carlos y Mónica)",
      contacto: "Carlos y Mónica",
      telefono: "+54 9 11 4980-0005",
      direccion: "Santa María de las Conchas 3280 L.268, Tigre",
      mapa: "https://www.google.com/maps/place/Av.+Sta.+María+de+las+Conchas+3280,+B1648+Rincón+de+Milberg,+Provincia+de+Buenos+Aires/@-34.4146084,-58.6059948,17z/data=!4m6!3m5!1s0x95bca433cba82acd:0xf750c27bb99f2f1c!8m2!3d-34.4145774!4d-58.6037471!16s%2Fg%2F11d_bhx9m5?entry=ttu&g_ep=EgoyMDI1MDkyNC4wIKXMDSoASAFQAw%3D%3D"
    }
  ];
  
const CATALOGO = [
    {
      id: "pasta-lisa-blanca",
      nombre: "Pasta Lisa Blanca (bolsa 10 kg)",
      tipo: "pasta",
      precios: { unidad: 14000, pack10: 13500, pack20: 12500 }
    },
    {
      id: "pasta-blanca-con-chamote",
      nombre: "Pasta Blanca con Chamote (bolsa 5 kg)",
      tipo: "pasta",
      precios: { unidad: 11000, pack10: 10000, pack20: 9500 }
    },
    {
      id: "pasta-roja",
      nombre: "Pasta Roja (bolsa 5 kg)",
      tipo: "pasta",
      precios: { unidad: 11000, pack10: 10000, pack20: 9500  }
    },
    {
      id: "pasta-fuego-directo",
      nombre: "Pasta Fuego Directo (bolsa 5 kg)",
      tipo: "pasta",
      precios: { unidad: 11000, pack10: 10000, pack20: 9500 }
    },
    {
        id: "pasta-raku",
        nombre: "Pasta Raku (bolsa 5 kg)",
        tipo: "pasta",
        precios: { unidad: 12000, pack10: 11000, pack20: 10000 }
      },
    {
      id: "barbotina",
      nombre: "Barbotina (bidón 9 kg)",
      tipo: "barbotina",
      precios: { unidad: 12000, pack10: 10000, pack20: 10000 }
    },
    {
      id: "barbotina-canje",
      nombre: "Barbotina Canje (bidón 9 kg)",
      tipo: "barbotina",
      precios: { unidad: 9500, pack10: 8500, pack20: 8500 }
    },
    {
        id: "barbotina-gres",
        nombre: "Barbotina Gres Tostado Oscuro(bidón 9 kg)",
        tipo: "barbotina",
        precios: { unidad: 13500, pack10: 12000, pack20: 12000 }
      },
  ];
  
  const STORAGE_KEY = "aa_carrito_v1";
  const STORAGE_PICKUP = "aa_retiro_v1";
  let carrito = [];
  let retiroSeleccionado = null;
  
  const $ = (sel) => document.querySelector(sel);
  const formatMoney = (n) =>
    n.toLocaleString("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 2 });
  
  
  const DEBUG = true;
  const log = (...a) => DEBUG && console.log("[AA]", ...a);
  const warn = (...a) => DEBUG && console.warn("[AA]", ...a);
  
  function poblarRetirosSelect() {
    const sel = $("#retiro");
    sel.innerHTML = `<option value="">Elegí un punto de retiro</option>` +
      RETIROS.map(r => `<option value="${r.id}">${r.nombre}</option>`).join("");
  }
  
  function renderRetirosGrid() {
    const wrap = $("#retiros-grid");
    if (!wrap) return;
    wrap.innerHTML = RETIROS.map(r => `
      <article class="retiro-card">
        <h4>${r.nombre}</h4>
        <p><strong>Contacto:</strong> ${r.contacto}</p>
        <p><strong>WhatsApp:</strong> <a href="https://wa.me/${r.telefono.replace(/\D/g, '')}" target="_blank" rel="noopener">${r.telefono}</a></p>
        <p><strong>Dirección:</strong> ${r.direccion}</p>
        ${r.mapa ? `<p><a href="${r.mapa}" target="_blank" rel="noopener">Ver mapa</a></p>` : ""}
      </article>
    `).join("");
  }
  
  function guardarRetiro() {
    localStorage.setItem(STORAGE_PICKUP, JSON.stringify(retiroSeleccionado));
    log("Retiro guardado:", retiroSeleccionado);
  }
  
  function cargarRetiro() {
    const raw = localStorage.getItem(STORAGE_PICKUP);
    retiroSeleccionado = raw ? JSON.parse(raw) : null;
    log("Retiro cargado:", retiroSeleccionado);
  }
  
  function renderInfoRetiro() {
    const info = $("#retiro-info");
    const sel = $("#retiro");
    if (!info || !sel) return;
  
    if (!retiroSeleccionado) {
      info.textContent = "Elegí un punto de retiro para coordinar la entrega.";
      sel.value = "";
      return;
    }
    const r = RETIROS.find(x => x.id === retiroSeleccionado);
    if (!r) {
      info.textContent = "Elegí un punto de retiro.";
      return;
    }
  
    sel.value = r.id;
    info.innerHTML = `
      <strong>Retiro seleccionado:</strong> ${r.nombre} — ${r.direccion}.
      WhatsApp: <a href="https://wa.me/${r.telefono.replace(/\D/g, '')}" target="_blank" rel="noopener">${r.telefono}</a>.
    `;
    log("Info retiro mostrada:", retiroSeleccionado);
  }
  function escalaPorCantidad(q){
    if (q >= 20) return 'pack20';
    if (q >= 10) return 'pack10';
    return 'unidad';
  }
  function labelEscala(key){
    if (key === 'pack20') return '20+ (pack ×20)';
    if (key === 'pack10') return '10–19 (pack ×10)';
    return '1–9 (unidad)';
  }
  
  function unitPrice(producto, escala){
    return producto.precios[escala] ?? producto.precios.unidad;
  }
  function getProducto(id) {
    return CATALOGO.find((p) => p.id === id);
  }
  
  function poblarSelect() {
    const sel = $("#producto");
    sel.innerHTML = CATALOGO.map(
      (p) => `<option value="${p.id}">${p.nombre}</option>`
    ).join("");
    log("Catálogo cargado:", CATALOGO.map(p => p.id));
  }
  
  function guardarCarrito() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
    log("Carrito guardado:", carrito);
  }
  
  function cargarCarrito() {
    const raw = localStorage.getItem(STORAGE_KEY);
    carrito = raw ? JSON.parse(raw) : [];
    log("Carrito cargado:", carrito);
  }
  
  function renderCarrito() {
    const tbody = $("#carrito-body");
    tbody.innerHTML = "";
  
    let total = 0;
  
    carrito.forEach((item, i) => {
      const prod = getProducto(item.productoId);
      if (!prod) return;
  
      const escalaKey = escalaPorCantidad(item.cantidad); // 'unidad' | 'pack10' | 'pack20'
      const precioUnit = unitPrice(prod, escalaKey);
      const escalaTxt  = labelEscala(escalaKey);
      const subtotal   = precioUnit * item.cantidad;
      total += subtotal;
  
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>
          <div><strong>${prod.nombre}</strong></div>
          ${item.nota ? `<small class="hint">${item.nota}</small>` : ""}
        </td>
        <td class="num">
          <input type="number" min="1" step="1" value="${item.cantidad}" data-index="${i}" class="qty" aria-label="Cambiar cantidad"/>
        </td>
        <td>${escalaTxt}</td>
        <td class="num">${formatMoney(precioUnit)}</td>
        <td class="num">${formatMoney(subtotal)}</td>
        <td class="num"><button class="btn-remove" data-index="${i}" title="Quitar">✕</button></td>
      `;
      tbody.appendChild(tr);
    });
  
    $("#total").textContent = formatMoney(total);
    guardarCarrito();
    log("Render carrito → total:", total);
  }
  
  
  function onAgregar(e) {
    e.preventDefault();
  
    const productoId = $("#producto").value;
    const cantidad = parseInt($("#cantidad").value, 10);
    const nota = $("#nota").value.trim();
  
    if (!productoId || isNaN(cantidad) || cantidad < 1) {
      mostrarMensaje("Completá producto y una cantidad válida (≥ 1).", "error");
      return;
    }
  
    const idx = carrito.findIndex((it) => it.productoId === productoId && it.nota === nota);
    if (idx >= 0) {
      carrito[idx].cantidad += cantidad;
      log("Cantidad acumulada", carrito[idx]);
    } else {
      carrito.push({ productoId, cantidad, nota });
      log("Item agregado", { productoId, cantidad, nota });
    }
  
    $("#cantidad").value = "";
    $("#nota").value = "";
    mostrarMensaje("Producto agregado al carrito.");
    renderCarrito();
  }
  
  function onCambioRetiro(e) {
    const id = e.target.value;
    if (!id) {
      retiroSeleccionado = null;
      guardarRetiro();
      renderInfoRetiro();
      log("Cambio de retiro:", retiroSeleccionado);
      return;
    }
    retiroSeleccionado = id;
    guardarRetiro();
    renderInfoRetiro();
  }
  
  function onVaciar() {
    carrito = [];
    renderCarrito();
    mostrarMensaje("Carrito vaciado.");
    log("Carrito vaciado");
  }
  
  function onRestaurar() {
    cargarCarrito();
    renderCarrito();
    mostrarMensaje("Carrito restaurado desde almacenamiento.");
    log("Carrito restaurado");
  }
  
  function onCambioCantidad(e) {
    if (!e.target.classList.contains("qty")) return;
    const i = Number(e.target.dataset.index);
    const nueva = Math.max(1, parseInt(e.target.value, 10) || 1);
    carrito[i].cantidad = nueva;
    renderCarrito();
    log("Cantidad cambiada", { index: i, nueva });
  }
  
  function onQuitar(e) {
    if (!e.target.classList.contains("btn-remove")) return;
    const i = Number(e.target.dataset.index);
    const quitado = carrito.splice(i, 1)[0];
    renderCarrito();
    mostrarMensaje("Producto quitado.");
    log("Item quitado:", quitado);
  }
  
  
  let msgTimer;
  function mostrarMensaje(texto, tipo = "ok") {
    Swal.fire({
      text: texto,
      icon: tipo === "error" ? "error" : "success",
      timer: 2000,
      showConfirmButton: false,
    });
  }
  
  function confirmarCompra(){
    if (!carrito.length){ mostrarMensaje("Tu carrito está vacío.","error"); return; }
    const nro = Math.floor(100000 + Math.random()*900000);
    Swal.fire({
      title: "¡Pedido confirmado!",
      html: `Número de pedido <strong>#${nro}</strong>. Te contactamos por WhatsApp para coordinar el retiro.`,
      icon: "success"
    });
    carrito = [];
    guardarCarrito();
    renderCarrito();
  }
  // En el init:
  const btnConf = document.querySelector("#btn-confirmar");
  if (btnConf) btnConf.addEventListener("click", confirmarCompra);
  
  
  document.addEventListener("DOMContentLoaded", () => {
    poblarSelect();
    poblarRetirosSelect();
    renderRetirosGrid();
    cargarRetiro();
    cargarCarrito();
    renderInfoRetiro();
    renderCarrito();
  
    $("#form-producto").addEventListener("submit", onAgregar);
    $("#btn-vaciar").addEventListener("click", onVaciar);
    $("#btn-restaurar").addEventListener("click", onRestaurar);
    $("#tabla-carrito").addEventListener("input", onCambioCantidad);
    $("#tabla-carrito").addEventListener("click", onQuitar);
    $("#retiro").addEventListener("change", onCambioRetiro);
  });
    
  document.addEventListener("DOMContentLoaded", () => {
    // UI inicial
    poblarSelect();
    poblarRetirosSelect();
    renderRetirosGrid();
  
    // Estado
    cargarRetiro();
    cargarCarrito();
    renderInfoRetiro();
    renderCarrito();
  
    // Eventos
    $("#form-producto").addEventListener("submit", onAgregar);
    $("#btn-vaciar").addEventListener("click", onVaciar);
    $("#btn-restaurar").addEventListener("click", onRestaurar);
    $("#tabla-carrito").addEventListener("input", onCambioCantidad);
    $("#tabla-carrito").addEventListener("click", onQuitar);
    $("#retiro").addEventListener("change", onCambioRetiro);
  
    // Si usás el form de registro:
    const formReg = document.querySelector("#form-registro");
    if (formReg) formReg.addEventListener("submit", registrarUsuario);
  });
  

  