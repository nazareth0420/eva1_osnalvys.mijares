console.log("JS funcionando");

// DARK MODE
document.getElementById("toggleTheme")?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// MENU
document.getElementById("menuToggle")?.addEventListener("click", () => {
  document.querySelector(".nav")?.classList.toggle("active");
});

// FORMULARIO
document.getElementById("form")?.addEventListener("submit", (e) => {
  e.preventDefault();

  let nombre = document.getElementById("nombre");
  let mensaje = document.getElementById("mensaje");

  if (nombre.value.length < 3) {
    alert("Nombre inválido");
    return;
  }

  if (mensaje.value.length < 10) {
    alert("Mensaje corto");
    return;
  }

  console.log({
    nombre: nombre.value,
    mensaje: mensaje.value
  });

  alert("Formulario enviado");
});

// ===============================
// MODAL SERVICIOS PRO
// ===============================

function mostrarServicio(tipo) {

  const modal = document.getElementById("modal");
  const title = document.getElementById("modalTitle");
  const text = document.getElementById("modalText");

  const servicios = {

    consultoria: {
      titulo: "Consultoría Digital",
      descripcion: "Deje de adivinar y empiece a escalar. Transformamos la complejidad tecnológica en una estrategia clara de crecimiento. Analizamos su infraestructura para eliminar cuellos de botella, optimizar procesos y diseñar el ecosistema técnico que su negocio necesita."
    },

    multi: {
      titulo: "Soluciones Multiexperiencia",
      descripcion: "Conecte con sus clientes donde quiera que estén. Creamos experiencias digitales que fluyen entre apps móviles, web y dispositivos inteligentes."
    },

    ecosistema: {
      titulo: "Evolución de Ecosistemas",
      descripcion: "Transformamos arquitecturas rígidas en sistemas dinámicos y resilientes, integrando nuevas capacidades sin detener la operación."
    },

    lowcode: {
      titulo: "Soluciones Low-Code",
      descripcion: "Desarrollamos aplicaciones en menor tiempo para que su empresa innove y despliegue soluciones rápidamente."
    }

  };

  title.textContent = servicios[tipo].titulo;
  text.textContent = servicios[tipo].descripcion;

  modal.style.display = "flex";
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}