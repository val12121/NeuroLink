const registerForm = document.getElementById("register-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const confirmPasswordInput =
    document.getElementById("confirm-password");

const feedback =
    document.getElementById("register-feedback");


registerForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    feedback.textContent = "";

    nameInput.removeAttribute("aria-invalid");
    passwordInput.removeAttribute("aria-invalid");
    confirmPasswordInput.removeAttribute("aria-invalid");


    // Validar nombre

    if (name.length === 0) {

        feedback.textContent = "Introduce un nombre válido.";

        nameInput.setAttribute("aria-invalid", "true");
        nameInput.focus();

        return;
    }


    // Validar longitud de contraseña

    if (password.length < 8) {

        feedback.textContent =
            "La contraseña debe tener al menos 8 caracteres.";

        passwordInput.setAttribute("aria-invalid", "true");
        passwordInput.focus();

        return;
    }


    // Comprobar que ambas contraseñas coinciden

    if (password !== confirmPassword) {

        feedback.textContent =
            "Las contraseñas no coinciden.";

        confirmPasswordInput.setAttribute(
            "aria-invalid",
            "true"
        );

        confirmPasswordInput.focus();

        return;
    }


    // Crear una sesión ficticia sin guardar la contraseña

    const user = {
        name: name,
        email: email
    };

    sessionStorage.setItem(
        "neurolink-user",
        JSON.stringify(user)
    );

    sessionStorage.removeItem("neurolink-consent");
    sessionStorage.removeItem("neurolink-active");
    sessionStorage.removeItem("neurolink-connected");
    sessionStorage.removeItem("neurolink-blocked");
    sessionStorage.removeItem("neurolink-history");


    // Solicitar consentimiento

    window.location.href = "consent.html";

});
