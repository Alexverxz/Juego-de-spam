// ============================================================================
// JUEGO DE CLASIFICACIÓN DE CORREOS: SPAM VS NO SPAM
// Archivo: script.js
// ============================================================================

// ----------------------------------------------------------------------------
// 1. BANCO DE CORREOS DE EJEMPLO (SPAM / PHISHING Y NO SPAM LEGÍTIMOS)
// ----------------------------------------------------------------------------
// Cada objeto representa un correo realista con su clasificación verdadera,
// explicación educativa y pistas clave para ayudar al jugador a aprender.
const BANCO_CORREOS_BASE = [
  {
    remitente: "Seguridad Banamex Alerta",
    direccion: "<notificaciones@banamex-verificacion-segura.xyz>",
    asunto: "URGENTE: Su cuenta será bloqueada en 2 horas",
    fecha: "Hoy, 09:14 a.m.",
    cuerpo:
      "Estimado cliente,\n\nHemos detectado un inicio de sesión no autorizado en su banca en línea. Para evitar la suspensión permanente de su tarjeta, confirme su NIP y contraseña ingresando ahora mismo al siguiente enlace:\nhttp://bit.ly/validar-cuenta-ahora",
    esSpam: true,
    explicacion:
      "Es un intento clásico de phishing (Spam). Ningún banco pide tu NIP ni contraseñas por correo y el dominio '.xyz' es falso.",
    pistas: ["Dominio falso (.xyz)", "Urgencia extrema", "Enlace acortado sospechoso", "Solicita contraseña y NIP"]
  },
  {
    remitente: "Coordinación Académica ITST",
    direccion: "<servicios.escolares@itst.edu.mx>",
    asunto: "Recordatorio: Periodo de reinscripción semestre Enero - Junio",
    fecha: "Hoy, 10:05 a.m.",
    cuerpo:
      "Buen día, comunidad estudiantil:\n\nLes recordamos que la carga de materias estará habilitada en el portal institucional del lunes 12 al viernes 16 en horario de 8:00 a 18:00 hrs. Recuerden revisar su kardex previamente con su tutor académico.\n\nAtentamente,\nDepartamento de Servicios Escolares.",
    esSpam: false,
    explicacion:
      "Es un correo legítimo (No Spam). Proviene de un dominio educativo oficial (.edu.mx), no solicita datos confidenciales ni incluye enlaces sospechosos.",
    pistas: ["Dominio institucional oficial", "Tono informativo", "Sin enlaces externos engañosos"]
  },
  {
    remitente: "Premios Internacionales WhatsApp",
    direccion: "<ganador8842@free-prize-claim.net>",
    asunto: "¡FELICIDADES! Ganaste un iPhone 16 Pro Max y $50,000 MXN",
    fecha: "Ayer, 11:48 p.m.",
    cuerpo:
      "¡ENHORABUENA!\n\nTu dirección de correo fue seleccionada al azar en nuestro sorteo anual. Solo debes cubrir el costo de envío internacional de $399 MXN mediante tarjeta de regalo o transferencia antes de medianoche para reclamar tu premio.",
    esSpam: true,
    explicacion:
      "Es Spam fraudulento. Promete premios costosos de un sorteo en el que nunca participaste y pide dinero por adelantado.",
    pistas: ["Premio inesperado", "Pide pago previo por envío", "Remitente genérico sospechoso"]
  },
  {
    remitente: "GitHub Notifications",
    direccion: "<notifications@github.com>",
    asunto: "[equipo-web/sistema-pos] Pull request #14: Ajuste en reportes PDF",
    fecha: "Hoy, 11:32 a.m.",
    cuerpo:
      "@companero-dev realizó un comentario en el Pull Request #14:\n\n'Ya quedó corregido el margen de la tabla de ventas al exportar en PDF. Por favor revísalo cuando tengas oportunidad para hacer merge a main.'",
    esSpam: false,
    explicacion:
      "Es un correo legítimo (No Spam). Corresponde a una notificación normal de colaboración de código desde el dominio oficial github.com.",
    pistas: ["Dominio oficial github.com", "Contexto técnico coherente", "Sin solicitudes de pago o claves"]
  },
  {
    remitente: "Paquetería DHL Express",
    direccion: "<rastreo@dhl-entrega-pendiente-mx.info>",
    asunto: "Paquete retenido en aduana - Se requiere pago de liberación",
    fecha: "Hoy, 08:20 a.m.",
    cuerpo:
      "Su envío #MX-99281 no pudo ser entregado por falta de pago de arancel ($48.50 MXN). Haga clic aquí para ingresar los datos de su tarjeta de crédito y reprogramar la entrega hoy mismo.",
    esSpam: true,
    explicacion:
      "Es Spam (smishing/phishing de paquetería). Usa un dominio no oficial (.info) para robar datos bancarios con la excusa de un cargo pequeño.",
    pistas: ["Dominio .info no oficial", "Pide tarjeta de crédito", "Falsa retención de paquete"]
  },
  {
    remitente: "Amazon México",
    direccion: "<confirmacion-pedido@amazon.com.mx>",
    asunto: "Tu pedido de 'Memoria USB 64GB Kingston' ha sido enviado",
    fecha: "Ayer, 04:15 p.m.",
    cuerpo:
      "Hola:\n\nTe informamos que tu paquete ya salió de nuestro centro de distribución y llegará mañana entre las 9:00 a.m. y las 8:00 p.m. Puedes consultar el seguimiento directamente desde la sección 'Mis pedidos' en tu cuenta de Amazon.",
    esSpam: false,
    explicacion:
      "Es un correo legítimo (No Spam). Tiene remitente oficial amazon.com.mx y te invita a revisar tu pedido directamente en la plataforma sin pedir datos por correo.",
    pistas: ["Dominio oficial amazon.com.mx", "No pide contraseñas ni pagos", "Información clara del pedido"]
  },
  {
    remitente: "Oferta Laboral Remota",
    direccion: "<rrhh.empleos@gmail.com>",
    asunto: "Gana $4,500 pesos diarios dando likes desde tu celular",
    fecha: "Hoy, 07:03 a.m.",
    cuerpo:
      "Hola,\n\nEstamos contratando personal sin experiencia para trabajar 30 minutos al día dando 'Me Gusta' a videos en redes sociales. Pago diario garantizado de $4,500 MXN. Escríbenos ahora por Telegram para activar tu cuenta.",
    esSpam: true,
    explicacion:
      "Es Spam de estafa laboral. Ofrece ganancias irreales por tareas mínimas desde una cuenta gratuita de Gmail y desvía la conversación a Telegram.",
    pistas: ["Dinero fácil irreal", "Remitente @gmail.com para empresa", "Desvía a Telegram"]
  },
  {
    remitente: "Netflix Soporte",
    direccion: "<billing@netflix-renovacion-pago.com>",
    asunto: "Pago rechazado: Actualiza tu método de pago hoy",
    fecha: "Ayer, 06:50 p.m.",
    cuerpo:
      "No pudimos procesar el cobro de tu suscripción mensual. Tu membresía será cancelada en 24 horas si no actualizas tu tarjeta en el siguiente formulario externo.",
    esSpam: true,
    explicacion:
      "Es Spam / Phishing. El dominio 'netflix-renovacion-pago.com' imita a la marca oficial para capturar números de tarjeta.",
    pistas: ["Dominio imitador falso", "Amenaza de cancelación en 24h", "Pide datos de tarjeta"]
  },
  {
    remitente: "Prof. Carlos Méndez",
    direccion: "<cmendez@itst.edu.mx>",
    asunto: "Rúbrica de evaluación para la práctica de Inteligencia Artificial",
    fecha: "Ayer, 01:40 p.m.",
    cuerpo:
      "Hola equipo,\n\nLes comparto los criterios que revisaremos en la exposición del viernes: funcionamiento del clasificador, claridad en la interfaz y explicación breve de la lógica utilizada. Nos vemos en el laboratorio a las 11:00.\n\nSaludos.",
    esSpam: false,
    explicacion:
      "Es un correo legítimo (No Spam). Es una comunicación académica directa, coherente y proveniente de un correo institucional.",
    pistas: ["Remitente conocido institucional", "Contenido específico de clase", "Sin enlaces ni archivos maliciosos"]
  },
  {
    remitente: "Soporte Técnico Microsoft",
    direccion: "<alerta-virus@windows-defender-scan99.org>",
    asunto: "ALERTA CRÍTICA: 5 virus troyanos detectados en su PC",
    fecha: "Hoy, 12:10 p.m.",
    cuerpo:
      "Su licencia de Windows ha expirado y detectamos 5 amenazas robando sus fotos y contraseñas. Descargue de inmediato nuestra herramienta de limpieza gratuita adjunta o llame al soporte técnico urgente.",
    esSpam: true,
    explicacion:
      "Es Spam de soporte técnico falso (scareware). Busca asustar al usuario para que descargue software malicioso o llame a estafadores.",
    pistas: ["Táctica de miedo (virus detectados)", "Dominio falso con números", "Pide descargar archivo urgente"]
  },
  {
    remitente: "Google Calendar",
    direccion: "<calendar-notification@google.com>",
    asunto: "Recordatorio: Reunión de avance de proyecto hoy a las 5:00 p.m.",
    fecha: "Hoy, 02:00 p.m.",
    cuerpo:
      "Recordatorio automático de evento:\nEvento: Revisión final de software\nCuándo: Hoy, 5:00 p.m. - 5:45 p.m.\nOrganizador: Equipo de Desarrollo",
    esSpam: false,
    explicacion:
      "Es un correo legítimo (No Spam). Proviene de google.com y corresponde a un recordatorio estándar de agenda.",
    pistas: ["Dominio verificado google.com", "Notificación estándar de calendario", "Sin peticiones sospechosas"]
  },
  {
    remitente: "Dr. Abogado Barrister Cole",
    direccion: "<barrister.cole.legals@outlook.com>",
    asunto: "Transferencia confidencial de herencia de $4.8 millones de dólares",
    fecha: "Ayer, 03:12 a.m.",
    cuerpo:
      "Estimado amigo,\n\nMe comunico con usted porque comparte el mismo apellido que un cliente fallecido que dejó $4,800,000 USD sin herederos. Si acepta colaborar conmigo para reclamar los fondos, dividiremos el dinero 50% y 50%. Envíeme su nombre completo y cuenta bancaria.",
    esSpam: true,
    explicacion:
      "Es Spam clásico (estafa nigeriana o de herencia). Promete millones de dólares a cambio de datos personales y bancarios.",
    pistas: ["Herencia millonaria desconocida", "Solicita datos bancarios", "Cuenta gratuita para trámite legal millonario"]
  }
];

// ----------------------------------------------------------------------------
// 2. ESTADO DE LA PARTIDA
// ----------------------------------------------------------------------------
let correosEnRonda = [];
let indiceActual = 0;
let puntaje = 0;
let aciertos = 0;
let rachaActual = 0;
let mejorRacha = 0;
let respondidoActual = false;
let historialRespuestas = [];

// ----------------------------------------------------------------------------
// 3. INICIALIZACIÓN Y EVENTOS DE INTERFAZ
// ----------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  configurarEventosJuego();
  iniciarNuevaPartida();
});

/**
 * Conecta los botones de clasificación, siguiente correo, reinicio, teclado
 * y formulario para agregar correos personalizados.
 */
function configurarEventosJuego() {
  document.getElementById("btn-clasificar-spam")?.addEventListener("click", () => {
    evaluarRespuestaUsuario(true);
  });

  document.getElementById("btn-clasificar-nospam")?.addEventListener("click", () => {
    evaluarRespuestaUsuario(false);
  });

  document.getElementById("btn-siguiente-correo")?.addEventListener("click", () => {
    avanzarSiguienteCorreo();
  });

  document.getElementById("btn-reiniciar-juego")?.addEventListener("click", () => {
    iniciarNuevaPartida();
  });

  document.getElementById("btn-jugar-de-nuevo")?.addEventListener("click", () => {
    iniciarNuevaPartida();
  });

  // Atajos de teclado: 1 = Spam, 2 = No Spam, Enter = Siguiente
  document.addEventListener("keydown", (e) => {
    const modalAbierto = document.querySelector(".modal.show");
    if (modalAbierto) return;

    if (!respondidoActual) {
      if (e.key === "1") evaluarRespuestaUsuario(true);
      if (e.key === "2") evaluarRespuestaUsuario(false);
    } else if (e.key === "Enter") {
      avanzarSiguienteCorreo();
    }
  });

  // Formulario para agregar un nuevo ejemplo personalizado a la partida actual
  document.getElementById("form-nuevo-correo")?.addEventListener("submit", (e) => {
    e.preventDefault();
    agregarCorreoPersonalizado();
  });
}

// ----------------------------------------------------------------------------
// 4. LÓGICA PRINCIPAL DEL JUEGO
// ----------------------------------------------------------------------------
/**
 * Mezcla los correos del banco, reinicia marcadores y muestra el primer caso.
 */
function iniciarNuevaPartida() {
  correosEnRonda = mezclarArreglo([...BANCO_CORREOS_BASE]);
  indiceActual = 0;
  puntaje = 0;
  aciertos = 0;
  rachaActual = 0;
  mejorRacha = 0;
  respondidoActual = false;
  historialRespuestas = [];

  document.getElementById("contenedor-juego-activo")?.classList.remove("d-none");
  document.getElementById("contenedor-resumen-final")?.classList.add("d-none");

  renderizarHistorial();
  actualizarMarcadores();
  mostrarCorreoActual();
}

/**
 * Carga en pantalla los datos del correo correspondiente al índice actual.
 */
function mostrarCorreoActual() {
  const correo = correosEnRonda[indiceActual];
  if (!correo) return;

  respondidoActual = false;

  document.getElementById("badge-categoria-correo").textContent = `Caso #${indiceActual + 1}`;
  document.getElementById("correo-fecha").textContent = correo.fecha;
  document.getElementById("correo-remitente").textContent = correo.remitente;
  document.getElementById("correo-direccion").textContent = correo.direccion;
  document.getElementById("correo-asunto").textContent = correo.asunto;
  document.getElementById("correo-cuerpo").textContent = correo.cuerpo;

  // Habilitar botones de decisión y ocultar retroalimentación anterior
  document.getElementById("zona-botones-decision")?.classList.remove("d-none");
  document.getElementById("panel-retroalimentacion")?.classList.add("d-none");

  actualizarMarcadores();
}

/**
 * Evalúa si la elección del jugador coincide con la clasificación real del correo.
 * @param {boolean} eleccionEsSpam - true si eligió "Es Spam", false si eligió "No es Spam"
 */
function evaluarRespuestaUsuario(eleccionEsSpam) {
  if (respondidoActual) return;
  respondidoActual = true;

  const correo = correosEnRonda[indiceActual];
  const esCorrecto = eleccionEsSpam === correo.esSpam;

  if (esCorrecto) {
    aciertos++;
    rachaActual++;
    if (rachaActual > mejorRacha) mejorRacha = rachaActual;
    // Bono por racha de aciertos consecutivos
    const bonoRacha = rachaActual >= 3 ? 50 : 0;
    puntaje += 100 + bonoRacha;
  } else {
    rachaActual = 0;
  }

  // Registrar en el historial lateral
  historialRespuestas.unshift({
    numero: indiceActual + 1,
    asunto: correo.asunto,
    esSpam: correo.esSpam,
    acerto: esCorrecto
  });

  mostrarRetroalimentacion(correo, esCorrecto);
  renderizarHistorial();
  actualizarMarcadores();
}

/**
 * Muestra si el jugador acertó o falló, la explicación y las pistas clave.
 */
function mostrarRetroalimentacion(correo, esCorrecto) {
  const panel = document.getElementById("panel-retroalimentacion");
  const titulo = document.getElementById("retro-titulo");
  const etiquetaReal = document.getElementById("retro-etiqueta-real");
  const explicacion = document.getElementById("retro-explicacion");
  const pistasBox = document.getElementById("retro-pistas");
  const btnSiguiente = document.getElementById("btn-siguiente-correo");

  document.getElementById("zona-botones-decision")?.classList.add("d-none");
  panel.classList.remove("d-none");

  if (esCorrecto) {
    panel.className = "mt-3 p-3 rounded border border-success bg-success-subtle text-light";
    titulo.innerHTML = `<i class="bi bi-check-circle-fill text-success me-1"></i> ¡Correcto! (+${rachaActual >= 3 ? 150 : 100} pts)`;
  } else {
    panel.className = "mt-3 p-3 rounded border border-danger bg-danger-subtle text-light";
    titulo.innerHTML = `<i class="bi bi-x-circle-fill text-danger me-1"></i> Incorrecto`;
  }

  if (correo.esSpam) {
    etiquetaReal.className = "badge bg-danger";
    etiquetaReal.textContent = "Clasificación real: SPAM";
  } else {
    etiquetaReal.className = "badge bg-success";
    etiquetaReal.textContent = "Clasificación real: NO SPAM";
  }

  explicacion.textContent = correo.explicacion;

  pistasBox.innerHTML = (correo.pistas || [])
    .map((pista) => `<span class="badge bg-dark border border-secondary text-light">${escaparHTML(pista)}</span>`)
    .join("");

  const esUltimo = indiceActual >= correosEnRonda.length - 1;
  btnSiguiente.innerHTML = esUltimo
    ? `Ver Resultados Finales <i class="bi bi-flag-fill ms-1"></i>`
    : `Siguiente Correo <i class="bi bi-arrow-right ms-1"></i>`;
}

/**
 * Pasa al siguiente correo o muestra el resumen final si ya se completó la ronda.
 */
function avanzarSiguienteCorreo() {
  if (indiceActual < correosEnRonda.length - 1) {
    indiceActual++;
    mostrarCorreoActual();
  } else {
    mostrarResumenFinal();
  }
}

/**
 * Muestra la pantalla de cierre con el desempeño general del jugador.
 */
function mostrarResumenFinal() {
  document.getElementById("contenedor-juego-activo")?.classList.add("d-none");
  document.getElementById("contenedor-resumen-final")?.classList.remove("d-none");

  const total = correosEnRonda.length;
  const pct = total > 0 ? Math.round((aciertos / total) * 100) : 0;

  document.getElementById("resumen-puntaje").textContent = puntaje;
  document.getElementById("resumen-aciertos").textContent = `${aciertos} / ${total}`;
  document.getElementById("resumen-mejor-racha").textContent = mejorRacha;

  let mensaje = "Buen intento. Revisa las pistas de dominio y urgencia para mejorar tu detección.";
  if (pct >= 90) {
    mensaje = "¡Excelente ojo de ciberseguridad! Identificaste casi todos los correos con precisión.";
  } else if (pct >= 70) {
    mensaje = "¡Buen trabajo! Sabes distinguir la mayoría de los intentos de spam y correos legítimos.";
  }
  document.getElementById("resumen-mensaje-nivel").textContent = `${mensaje} (${pct}% de precisión)`;

  // Barra al 100%
  document.getElementById("barra-progreso-ronda").style.width = "100%";
}

// ----------------------------------------------------------------------------
// 5. ACTUALIZACIÓN DE MARCADORES, HISTORIAL Y CORREOS PERSONALIZADOS
// ----------------------------------------------------------------------------
function actualizarMarcadores() {
  const total = correosEnRonda.length;
  const respondidos = historialRespuestas.length;
  const precision = respondidos > 0 ? Math.round((aciertos / respondidos) * 100) : 0;
  const avancePct = total > 0 ? Math.round((respondidos / total) * 100) : 0;

  document.getElementById("stat-puntaje").textContent = puntaje;
  document.getElementById("stat-progreso").textContent = `${Math.min(indiceActual + 1, total)} / ${total}`;
  document.getElementById("stat-racha").textContent = rachaActual;
  document.getElementById("stat-precision").textContent = `${precision}%`;
  document.getElementById("stat-aciertos-texto").textContent = `${aciertos} aciertos`;
  document.getElementById("barra-progreso-ronda").style.width = `${avancePct}%`;
}

function renderizarHistorial() {
  const lista = document.getElementById("lista-historial");
  const contador = document.getElementById("contador-historial");
  if (!lista || !contador) return;

  contador.textContent = historialRespuestas.length;

  if (historialRespuestas.length === 0) {
    lista.innerHTML = `
      <div class="p-4 text-center small text-secondary">
        Aún no has clasificado ningún correo en esta partida.
      </div>
    `;
    return;
  }

  lista.innerHTML = historialRespuestas
    .map((item) => {
      const icono = item.acerto
        ? `<i class="bi bi-check-circle-fill text-success me-1"></i>`
        : `<i class="bi bi-x-circle-fill text-danger me-1"></i>`;
      const badge = item.esSpam
        ? `<span class="badge bg-danger">Spam</span>`
        : `<span class="badge bg-success">No Spam</span>`;

      return `
        <div class="list-group-item d-flex justify-content-between align-items-start gap-2 py-2 small">
          <div class="text-truncate">
            ${icono}<strong>#${item.numero}</strong> ${escaparHTML(item.asunto)}
          </div>
          ${badge}
        </div>
      `;
    })
    .join("");
}

/**
 * Agrega un correo creado desde el modal a la cola de la partida actual.
 */
function agregarCorreoPersonalizado() {
  const remitente = document.getElementById("nuevo-remitente").value.trim();
  let direccion = document.getElementById("nuevo-direccion").value.trim();
  const asunto = document.getElementById("nuevo-asunto").value.trim();
  const cuerpo = document.getElementById("nuevo-cuerpo").value.trim();
  const esSpam = document.getElementById("nuevo-tipo").value === "spam";
  const explicacion = document.getElementById("nuevo-explicacion").value.trim();

  if (!direccion.startsWith("<")) {
    direccion = `<${direccion}>`;
  }

  const nuevoCorreo = {
    remitente,
    direccion,
    asunto,
    fecha: "Agregado ahora",
    cuerpo,
    esSpam,
    explicacion,
    pistas: [esSpam ? "Ejemplo personalizado: Spam" : "Ejemplo personalizado: Legítimo"]
  };

  BANCO_CORREOS_BASE.push(nuevoCorreo);
  correosEnRonda.push(nuevoCorreo);

  document.getElementById("form-nuevo-correo").reset();
  const modalEl = document.getElementById("modalAgregarCorreo");
  bootstrap.Modal.getInstance(modalEl)?.hide();

  // Si ya había terminado la ronda, reactiva el juego en el nuevo correo
  if (!document.getElementById("contenedor-resumen-final").classList.contains("d-none")) {
    document.getElementById("contenedor-resumen-final").classList.add("d-none");
    document.getElementById("contenedor-juego-activo").classList.remove("d-none");
    indiceActual = correosEnRonda.length - 1;
    mostrarCorreoActual();
  } else {
    actualizarMarcadores();
  }
}

// ----------------------------------------------------------------------------
// 6. FUNCIONES AUXILIARES
// ----------------------------------------------------------------------------
/**
 * Algoritmo Fisher-Yates para mezclar aleatoriamente los correos de cada partida.
 */
function mezclarArreglo(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

function escaparHTML(texto) {
  return String(texto ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}