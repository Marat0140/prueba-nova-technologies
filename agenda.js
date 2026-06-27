// Mostrar y ocultar el formulario
const btnAgendar = document.getElementById("btnAgendar");
const formulario = document.getElementById("formulario");

btnAgendar.addEventListener("click", () => {
    formulario.style.display = "block";
});

// Cambiar placeholder según el dispositivo
const tipo = document.getElementById("tipo");
const dispositivo = document.getElementById("dispositivo");

tipo.addEventListener("change", () => {

    if (tipo.value === "Consola") {
        dispositivo.placeholder = "Ej: PlayStation 5, Xbox Series X, Nintendo Switch";
    }
    else if (tipo.value === "Control") {
        dispositivo.placeholder = "Ej: DualSense, DualShock 4, Joy-Con";
    }

});

// Mostrar precio según el servicio
const servicioSelect = document.getElementById("servicio");

servicioSelect.addEventListener("change", () => {

    if (servicioSelect.value === "Reparación") {
        document.getElementById("precio").textContent = "$100.000";
    }
    else if (servicioSelect.value === "Mantenimiento") {
        document.getElementById("precio").textContent = "$60.000";
    }
    else {
        document.getElementById("precio").textContent = "$0";
    }

});

// Confirmar cita
document.getElementById("confirmar").addEventListener("click", () => {

    const nombre = document.getElementById("nombre").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const servicio = document.getElementById("servicio").value;
    const tipo = document.getElementById("tipo").value;
    const dispositivo = document.getElementById("dispositivo").value.trim();
    const problema = document.getElementById("problema").value.trim();
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
    const recogida = document.getElementById("recogida").checked;

    // Validar campos
    if (
        nombre === "" ||
        direccion === "" ||
        telefono === "" ||
        servicio === "" ||
        tipo === "" ||
        dispositivo === "" ||
        problema === "" ||
        fecha === "" ||
        hora === ""
    ) {
        alert("Complete todos los campos.");
        return;
    }

    // Obtener día de la semana
    const dia = new Date(fecha).getDay();

    // Variable booleana para disponibilidad
    let disponible = true;

    // Domingo no hay atención
    if (dia === 0) {
        disponible = false;
    }

    // Verificar horario (8:00 AM - 6:00 PM)
    const horaSeleccionada = parseInt(hora.split(":")[0]);

    if (horaSeleccionada < 8 || horaSeleccionada >= 18) {
        disponible = false;
    }

    // Si no hay disponibilidad
    if (disponible === false) {

        document.getElementById("mensaje").innerHTML =
            "<h3>❌ No hay disponibilidad</h3>" +
            "Horario de atención:<br>" +
            "<b>Lunes a sábado</b><br>" +
            "8:00 a.m. - 6:00 p.m.";

        return;
    }

    // Generar número de cita
    const numero = Math.floor(Math.random() * 9000) + 1000;

    // Mostrar información
    document.getElementById("mensaje").innerHTML = `
        <h3>✅ Cita registrada correctamente</h3>

        <b>Número de cita:</b> #${numero}<br><br>

        <b>Nombre:</b> ${nombre}<br>
        <b>Dirección:</b> ${direccion}<br>
        <b>Teléfono:</b> ${telefono}<br>
        <b>Servicio:</b> ${servicio}<br>
        <b>Tipo:</b> ${tipo}<br>
        <b>Dispositivo:</b> ${dispositivo}<br>
        <b>Problema:</b> ${problema}<br>
        <b>Fecha:</b> ${fecha}<br>
        <b>Hora:</b> ${hora}<br>
        <b>Recogida a domicilio:</b> ${recogida ? "Sí" : "No"}<br>
        <b>Precio estimado:</b> ${document.getElementById("precio").textContent}<br><br>

        ¡Gracias por confiar en Nova Technologies!
    `;

    // Opcional: limpiar el formulario después de registrar la cita
    document.getElementById("nombre").value = "";
    document.getElementById("direccion").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("servicio").value = "";
    document.getElementById("tipo").value = "";
    document.getElementById("dispositivo").value = "";
    document.getElementById("problema").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("hora").value = "";
    document.getElementById("recogida").checked = false;
    document.getElementById("precio").textContent = "$0";

});