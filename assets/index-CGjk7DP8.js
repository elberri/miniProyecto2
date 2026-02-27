(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const s of t.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function r(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function i(e){if(e.ep)return;e.ep=!0;const t=r(e);fetch(e.href,t)}})();const l=[{nombre:"HTML5",imagen:"./logos/html-icon.png",nivel:90},{nombre:"CSS3",imagen:"./logos/css-icon.png",nivel:85},{nombre:"JavaScript",imagen:"./logos/javascript-programming-language-icon.png",nivel:75},{nombre:"React",imagen:"./logos/react-js-icon.png",nivel:70},{nombre:"Next.js",imagen:"./logos/nextjs-icon.png",nivel:60},{nombre:"Node.js",imagen:"./logos/node-js-icon.png",nivel:65},{nombre:"Tailwind",imagen:"./logos/tailwind-css-icon.png",nivel:88},{nombre:"MongoDB",imagen:"./logos/mongodb-icon.png",nivel:55}],d=[{nombre:"Bootstrap",imagen:"./logos/bootstrap-5-logo-icon.png"},{nombre:"Axios",imagen:"./logos/101181820-f3a63780-3612-11eb-9d3a-05452f2b0ad8.png"},{nombre:"Redux",imagen:"./logos/redux-icon.png"},{nombre:"Material UI",imagen:"./logos/material-ui-icon.png"},{nombre:"Firebase",imagen:"./logos/google-firebase-icon.png"},{nombre:"WordPress",imagen:"./logos/wordpress-icon.png"},{nombre:"Framer Motion",imagen:"./logos/framer-motion(1).svg"}],m=[{titulo:"Templos de Argentina",descripcion:"Página web sobre los templos más importantes de Argentina. Diseño responsivo con HTML, CSS y JavaScript.",imagen:"./logos/proy1.jpeg"},{titulo:"Portafolio Personal",descripcion:"Mi primer portafolio web creado con Tailwind CSS y Vite. Diseño moderno y responsivo.",imagen:"./logos/proyect2.jpeg"},{titulo:"Lista de Contactos",descripcion:"Aplicación para gestionar contactos con JavaScript. Permite agregar, validar y mostrar contactos dinámicamente.",imagen:"./logos/proyect3.jpeg"}],g=document.getElementById("menuToggle"),a=document.getElementById("menuLinks");g&&a&&g.addEventListener("click",()=>{a.classList.toggle("hidden"),a.classList.toggle("flex")});function p(o){return`
    <div class="bg-black/40 border border-white/5 rounded-2xl aspect-square flex flex-col items-center justify-center gap-2
                opacity-0 animate-[fadeIn_0.5s_ease_forwards]">
      <img class="h-10 w-10 object-contain" src="${o.imagen}" alt="logo ${o.nombre}" />
      <span class="text-white/70 text-[10px] tracking-widest">${o.nombre}</span>
    </div>
  `}function u(o){return`
    <img class="h-10 w-10 object-contain opacity-0 animate-[fadeIn_0.5s_ease_forwards]"
         src="${o.imagen}" alt="logo ${o.nombre}" />
  `}function f(){const o=document.getElementById("contenedorHabilidades"),n=document.getElementById("contenedorAdicionales");if(!o)return;let r='<div class="grid grid-cols-4 grid-rows-2 gap-4">';for(let e=0;e<l.length;e++)r+=p(l[e]);r+="</div>";const i=`
    <div class="bg-black/40 border border-white/5 rounded-2xl p-10 flex flex-col items-center justify-center text-white text-center">
      <p class="text-6xl font-bold leading-none">1</p>
      <p class="mt-2 text-lg leading-tight">Mes<br/>Experiencia<br/>Trabajando</p>
      <button class="mt-6 bg-[#eaf9a6] text-[#4f678c] rounded-full px-6 py-2 font-bold hover:scale-105 transition-transform">
        DESCARGA MI CV
      </button>
    </div>
  `;if(o.innerHTML=r+i,n){let e=`
      <div class="bg-black/40 border border-white/5 rounded-2xl p-8">
        <h6 class="text-[#eaf9a6] text-2xl text-center tracking-widest">HABILIDADES ADICIONALES</h6>
        <div class="mt-6 flex flex-wrap justify-center items-center gap-8">
    `;for(let t=0;t<d.length;t++)e+=u(d[t]);e+="</div></div>",n.innerHTML=e}}function b(o){return`
    <article class="rounded-3xl overflow-hidden bg-black/40 border border-white/5
                    hover:scale-105 transition-transform duration-300">
      <img class="w-full h-48 object-cover opacity-90" src="${o.imagen}" alt="${o.titulo}" />
      <div class="p-6">
        <h3 class="text-white text-xl font-semibold">${o.titulo}</h3>
        <p class="text-white/70 mt-2 text-sm">${o.descripcion}</p>
      </div>
    </article>
  `}function v(){const o=document.getElementById("contenedorProyectos");if(!o)return;let n="";for(let r=0;r<m.length;r++)n+=b(m[r]);o.innerHTML=n}const c=document.getElementById("formContacto");c&&c.addEventListener("submit",o=>{o.preventDefault();const n=document.getElementById("campoNombre").value,r=document.getElementById("campoEmail").value,i=document.getElementById("campoMensaje").value;if(!n.trim()||!r.trim()||!i.trim()){alert("Por favor, completá todos los campos.");return}if(!r.includes("@")){alert("Por favor, ingresá un correo válido.");return}const e=`Mensaje de ${n}`,t=`Nombre: ${n}%0ACorreo: ${r}%0AMensaje: ${i}`;window.location.href=`mailto:tuemail@ejemplo.com?subject=${e}&body=${t}`,c.reset(),alert("¡Mensaje enviado!")});f();v();
