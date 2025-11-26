document.addEventListener("DOMContentLoaded", cargarDatos);

function cargarDatos() {
    const datos = JSON.parse(localStorage.getItem("crm_data")) || [];
    const tbody = document.querySelector("#tabla tbody");
    tbody.innerHTML = "";

    datos.forEach((item, index) => {
        const fila = `
            <tr>
                <td>${item.fecha}</td>
                <td>${item.horario}</td>
                <td>${item.proyecto}</td>
                <td>${item.objetivo}</td>
                <td>${item.tipo}</td>
                <td>${item.estatus}</td>
                <td><button class="eliminar" onclick="eliminarActividad(${index})">X</button></td>
            </tr>
        `;
        tbody.innerHTML += fila;
    });
}

function agregarActividad() {
    const datos = JSON.parse(localStorage.getItem("crm_data")) || [];

    const registro = {
        fecha: document.getElementById("fecha").value,
        horario: document.getElementById("horario").value,
        proyecto: document.getElementById("proyecto").value,
        objetivo: document.getElementById("objetivo").value,
        tipo: document.getElementById("tipo").value,
        estatus: document.getElementById("estatus").value
    };

    datos.push(registro);
    localStorage.setItem("crm_data", JSON.stringify(datos));

    cargarDatos();
}

function eliminarActividad(i) {
    const datos = JSON.parse(localStorage.getItem("crm_data"));
    datos.splice(i, 1);
    localStorage.setItem("crm_data", JSON.stringify(datos));
    cargarDatos();
}
