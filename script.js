document.getElementById("btnEntrar").addEventListener("click", validar);

function validar() {
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (email && pass) {
        window.location.href = "pagina1.html"; 
    } else {
        alert("Por favor, completa todos los campos.");
    }
}