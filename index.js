document.getElementById("btnLogin").addEventListener("click", function () {

    const email = document.getElementById("email").value.trim();
    const contraseña = document.getElementById("contraseña").value.trim();

    // Validar correo
    if (!email.includes("@")) {
        alert("Ingrese un correo válido.");
        return;
    }

    // Validar contraseña
    if (contraseña === "") {
        alert("Debe ingresar una contraseña.");
        return;
    }

    const datos = {
        email,
        contraseña
    };

    localStorage.setItem("usuario", JSON.stringify(datos));

    window.location.href = "index-sesioniniciada.html";
});