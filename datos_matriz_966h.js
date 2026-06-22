const componentes = [
  { item: 1, parte: "333-6439", componente: "Filtro de transmisión", pond: 13, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 2, parte: "1R-1808", componente: "Filtro de aceite del motor", pond: 12, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 3, parte: "1R-0762", componente: "Filtro de combustible", pond: 12, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 4, parte: "194-6722", componente: "Sensores de presión", pond: 13, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 5, parte: "352-0205", componente: "Bomba de agua", pond: 14, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 6, parte: "241-8686", componente: "Bomba de transmisión", pond: 9, criticidad: "REGULAR", pmp: "Si" },
  { item: 7, parte: "247-2957", componente: "Turbo compresor", pond: 10, criticidad: "REGULAR", pmp: "Si" },
  { item: 8, parte: "190-8977", componente: "Separador de agua", pond: 11, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 9, parte: "314-9336", componente: "Cilindro de dirección", pond: 12, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 10, parte: "339-9833", componente: "Conjunto de pasadores de la articulación", pond: 9, criticidad: "REGULAR", pmp: "Si" },
  { item: 11, parte: "178-7913", componente: "Grupo de asiento", pond: 10, criticidad: "REGULAR", pmp: "Si" },
  { item: 12, parte: "173-2142", componente: "Vidrio frontal", pond: 9, criticidad: "REGULAR", pmp: "Si" },
  { item: 13, parte: "165-6163", componente: "Neumáticos con excesivo desgaste y cortes", pond: 11, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 14, parte: "194-6725", componente: "Sensor de presión de combustible", pond: 12, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 15, parte: "247-4863", componente: "Conjunto de mazo de cables de la transmisión", pond: 12, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 16, parte: "248-5513", componente: "Termostatos", pond: 14, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 17, parte: "235-1075", componente: "Filtros de aire", pond: 11, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 18, parte: "262-6813", componente: "Conjunto de aspa de ventilador", pond: 11, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 19, parte: "262-6813", componente: "Sensor de temperatura", pond: 12, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 20, parte: "1278910", componente: "Diferenciales y reductores finales", pond: 13, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 21, parte: "1294298...1294289", componente: "Pernos de cardan y crucetas", pond: 11, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 22, parte: "1423996", componente: "Kit de sellos de cilindros de inclinación del cucharón", pond: 10, criticidad: "REGULAR", pmp: "Si" },
  { item: 23, parte: "242-4274", componente: "Kit de cilindros de inclinación del cucharón", pond: 9, criticidad: "REGULAR", pmp: "Si" },
  { item: 24, parte: "185-7522", componente: "Enfriador de aceite", pond: 14, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 25, parte: "133-1667", componente: "Bomba de transferencia", pond: 9, criticidad: "REGULAR", pmp: "Si" },
  { item: 26, parte: "384-8611", componente: "Control electrohidráulico", pond: 13, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 27, parte: "563-5532", componente: "Aire acondicionado y calefacción", pond: 9, criticidad: "REGULAR", pmp: "Si" },
  { item: 28, parte: "243-1088", componente: "Espejos retrovisores", pond: 15, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 29, parte: "197-6474", componente: "Luces de trabajo", pond: 9, criticidad: "REGULAR", pmp: "Si" },
  { item: 30, parte: "219-6487", componente: "Baterías de arranque", pond: 13, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 31, parte: "328-4404", componente: "Arnés eléctrico de motor", pond: 11, criticidad: "IMPORTANTE", pmp: "Si" },
  { item: 32, parte: "326-1644", componente: "Separador de combustible y agua primario", pond: 9, criticidad: "REGULAR", pmp: "Si" }
];

const cuerpoTabla = document.getElementById("cuerpoTabla");
const tarjetasMovil = document.getElementById("tarjetasMovil");
const buscador = document.getElementById("buscador");
const filtroCriticidad = document.getElementById("filtroCriticidad");

function mostrarComponentes(lista) {
  cuerpoTabla.innerHTML = "";
  tarjetasMovil.innerHTML = "";

  lista.forEach(dato => {
    const fila = document.createElement("tr");
    fila.className = dato.criticidad.toLowerCase();

    fila.innerHTML = `
      <td>${dato.item}</td>
      <td>${dato.parte}</td>
      <td>${dato.componente}</td>
      <td>${dato.pond}</td>
      <td>
        <span class="etiqueta ${dato.criticidad.toLowerCase()}">
          ${dato.criticidad}
        </span>
      </td>
      <td class="${dato.pmp.toLowerCase() === "si" ? "pmp-si" : "pmp-no"}">
        ${dato.pmp}
      </td>
    `;

    cuerpoTabla.appendChild(fila);

    const tarjeta = document.createElement("div");
    tarjeta.className = `card-componente ${dato.criticidad.toLowerCase()}`;


    tarjeta.innerHTML = `
      <h3>${dato.item}. ${dato.componente}</h3>
      <p><strong>N° de parte:</strong> ${dato.parte}</p>
      <p><strong>Ponderación:</strong> ${dato.pond}</p>
      <p>
        <strong>Criticidad:</strong>
        <span class="etiqueta ${dato.criticidad.toLowerCase()}">
          ${dato.criticidad}
        </span>
      </p>
      <p><strong>PMP:</strong> ${dato.pmp}</p>
    `;

    tarjetasMovil.appendChild(tarjeta);
  });
}

function actualizarResumen() {
  document.getElementById("totalComponentes").textContent = componentes.length;

  document.getElementById("totalImportantes").textContent =
    componentes.filter(d => d.criticidad === "IMPORTANTE").length;

  document.getElementById("totalRegulares").textContent =
    componentes.filter(d => d.criticidad === "REGULAR").length;

  document.getElementById("totalCriticos").textContent =
    componentes.filter(d => d.criticidad === "CRITICO").length;
}

function filtrarDatos() {
  const texto = buscador.value.toLowerCase();
  const criticidad = filtroCriticidad.value;

  const filtrados = componentes.filter(dato => {
    const coincideTexto =
      dato.componente.toLowerCase().includes(texto) ||
      dato.parte.toString().toLowerCase().includes(texto) ||
      dato.item.toString().includes(texto);

    const coincideCriticidad =
      criticidad === "TODOS" || dato.criticidad === criticidad;

    return coincideTexto && coincideCriticidad;
  });

  mostrarComponentes(filtrados);
}

buscador.addEventListener("input", filtrarDatos);
filtroCriticidad.addEventListener("change", filtrarDatos);

actualizarResumen();
mostrarComponentes(componentes);
