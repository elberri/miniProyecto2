import { habilidades, habilidadesAdicionales } from "./habilidades.js";
import { proyectos } from "./proyectos.js";

// 1. MENU TOGGLE (abrir/cerrar en mobile)

const menuToggle = document.getElementById("menuToggle");
const menuLinks = document.getElementById("menuLinks");

// Si estamos en index.html (oculta y muestra el menú)

if (menuToggle && menuLinks) {
  menuToggle.addEventListener("click", () => {
    menuLinks.classList.toggle("hidden");
    menuLinks.classList.toggle("flex");
  });
}

// 2. CARGAR HABILIDADES DINÁMICAMENTE
// Esta función crea el HTML de cada habilidad principal

function crearHabilidadHTML(habilidad) {
  return `
    <div class="bg-black/40 border border-white/5 rounded-2xl aspect-square flex flex-col items-center justify-center gap-2
                opacity-0 animate-[fadeIn_0.5s_ease_forwards]">
      <img class="h-10 w-10 object-contain" src="${habilidad.imagen}" alt="logo ${habilidad.nombre}" />
      <span class="text-white/70 text-[10px] tracking-widest">${habilidad.nombre}</span>
    </div>
  `;
}

// Esta función crea el HTML de cada habilidad adicional
function crearAdicionalHTML(habilidad) {
  return `
    <img class="h-10 w-10 object-contain opacity-0 animate-[fadeIn_0.5s_ease_forwards]"
         src="${habilidad.imagen}" alt="logo ${habilidad.nombre}" />
  `;
}

// Función que carga todo al iniciar la página

function cargarHabilidades() {
  const contenedor = document.getElementById("contenedorHabilidades");
  const contenedorAdicionales = document.getElementById(
    "contenedorAdicionales",
  );

  // Si no estamos en index.html, no hacer nada
  if (!contenedor) return;

  // --- Habilidades principales ---
  // Bloque izquierdo: grid de iconos
  let gridHTML = '<div class="grid grid-cols-4 grid-rows-2 gap-4">';
  for (let i = 0; i < habilidades.length; i++) {
    gridHTML += crearHabilidadHTML(habilidades[i]);
  }
  gridHTML += "</div>";

  // Bloque derecho: experiencia y botón CV
  const bloqueExperiencia = `
    <div class="bg-black/40 border border-white/5 rounded-2xl p-10 flex flex-col items-center justify-center text-white text-center">
      <p class="text-6xl font-bold leading-none">1</p>
      <p class="mt-2 text-lg leading-tight">Mes<br/>Experiencia<br/>Trabajando</p>
      <button class="mt-6 bg-[#eaf9a6] text-[#4f678c] rounded-full px-6 py-2 font-bold hover:scale-105 transition-transform">
        DESCARGA MI CV
      </button>
    </div>
  `;

  contenedor.innerHTML = gridHTML + bloqueExperiencia;

  // --- Habilidades adicionales ---
  if (contenedorAdicionales) {
    let adicionalesHTML = `
      <div class="bg-black/40 border border-white/5 rounded-2xl p-8">
        <h6 class="text-[#eaf9a6] text-2xl text-center tracking-widest">HABILIDADES ADICIONALES</h6>
        <div class="mt-6 flex flex-wrap justify-center items-center gap-8">
    `;
    for (let i = 0; i < habilidadesAdicionales.length; i++) {
      adicionalesHTML += crearAdicionalHTML(habilidadesAdicionales[i]);
    }
    adicionalesHTML += "</div></div>";
    contenedorAdicionales.innerHTML = adicionalesHTML;
  }
}

// 3. CARGAR PROYECTOS DINÁMICAMENTE
// (solo en proyectos.html)

function crearProyectoHTML(proyecto) {
  return `
    <article class="rounded-3xl overflow-hidden bg-black/40 border border-white/5
                    hover:scale-105 transition-transform duration-300">
      <img class="w-full h-48 object-cover opacity-90" src="${proyecto.imagen}" alt="${proyecto.titulo}" />
      <div class="p-6">
        <h3 class="text-white text-xl font-semibold">${proyecto.titulo}</h3>
        <p class="text-white/70 mt-2 text-sm">${proyecto.descripcion}</p>
      </div>
    </article>
  `;
}

function cargarProyectos() {
  const contenedor = document.getElementById("contenedorProyectos");

  // Si no estamos en proyectos.html, no hacer nada
  if (!contenedor) return;

  let html = "";
  for (let i = 0; i < proyectos.length; i++) {
    html += crearProyectoHTML(proyectos[i]);
  }
  contenedor.innerHTML = html;
}

// 4. VALIDACIÓN DEL FORMULARIO DE CONTACTO

const formContacto = document.getElementById("formContacto");

if (formContacto) {
  formContacto.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const nombre = document.getElementById("campoNombre").value;
    const email = document.getElementById("campoEmail").value;
    const mensaje = document.getElementById("campoMensaje").value;

    // Verificar que no estén vacíos
    if (!nombre.trim() || !email.trim() || !mensaje.trim()) {
      alert("Por favor, completá todos los campos.");
      return;
    }

    // Verificar que el email tenga @
    if (!email.includes("@")) {
      alert("Por favor, ingresá un correo válido.");
      return;
    }

    // Si todo está bien, enviar por email (abre el cliente de correo)
    const asunto = `Mensaje de ${nombre}`;
    const cuerpo = `Nombre: ${nombre}%0ACorreo: ${email}%0AMensaje: ${mensaje}`;
    window.location.href = `mailto:tuemail@ejemplo.com?subject=${asunto}&body=${cuerpo}`;

    // Limpiar el formulario
    formContacto.reset();
    alert("¡Mensaje enviado!");
  });
}

// 5. EJECUTAR TODO AL CARGAR LA PÁGINA

cargarHabilidades();
cargarProyectos();
