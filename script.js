// El temario ya está en HTML: no se necesita API, Python ni Nextcloud.
// Los enlaces funcionan incluso si JavaScript está desactivado.
const contenedor = document.getElementById("tarjetas");
const tarjetas = Array.from(contenedor.querySelectorAll(".tarjeta"));
const buscar = document.getElementById("buscar");
const grupo = document.getElementById("grupo");
const ordenar = document.getElementById("ordenar");
const estado = document.getElementById("estado");
const vacio = document.getElementById("vacio");

// Ignorar mayúsculas y tildes al buscar.
function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function actualizar() {
  const consulta = normalizar(buscar.value.trim());
  const ordenadas = [...tarjetas];
  if (ordenar.value !== "original") {
    const sentido = ordenar.value === "az" ? 1 : -1;
    ordenadas.sort((a, b) => sentido * a.querySelector("h2").textContent.localeCompare(b.querySelector("h2").textContent, "es"));
  }
  let cantidad = 0;
  let apuntes = 0;
  for (const tarjeta of ordenadas) {
    const coincide = (grupo.value === "todas" || grupo.value === tarjeta.dataset.grupo) && normalizar(tarjeta.textContent).includes(consulta);
    tarjeta.hidden = !coincide;
    if (coincide) {
      cantidad++;
      apuntes += Number(tarjeta.dataset.apuntes);
    }
    contenedor.append(tarjeta);
  }
  estado.textContent = `${cantidad} ${cantidad === 1 ? "asignatura" : "asignaturas"} · ${apuntes} ${apuntes === 1 ? "apunte" : "apuntes"} disponibles`;
  vacio.hidden = cantidad !== 0;
}
buscar.addEventListener("input", actualizar);
grupo.addEventListener("change", actualizar);
ordenar.addEventListener("change", actualizar);
document.querySelector(".filtros").hidden = false;
actualizar();
