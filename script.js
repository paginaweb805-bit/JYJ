function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (user && pass) {
        document.getElementById("login").style.display = "none";
        document.getElementById("app").style.display = "block";
    } else {
        alert("Completa los datos");
    }
}

// Cambiar tema
function cambiarTema() {
    document.body.classList.toggle("light");
}

// Cargar foto
function cargarFoto(e) {
    const reader = new FileReader();

    reader.onload = function () {
        document.getElementById("fotoPerfil").src = reader.result;
    };

    reader.readAsDataURL(e.target.files[0]);
}

// Guardar perfil
function guardarPerfil() {
    document.getElementById("nombrePerfil").innerText =
        document.getElementById("nombre").value;

    document.getElementById("apodoPerfil").innerText =
        document.getElementById("apodo").value;
}