// Credenciales ficticias del prototipo

const DEMO_USER = {
    name: "Pablo",
    email: "pablo@ejemplo.com",
    password: "neurolink123"
};


// Elementos del formulario

const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("toggle-password");
const authFeedback = document.getElementById("auth-feedback");


// Mostrar y ocultar contraseña

if (togglePassword && passwordInput) {

    togglePassword.addEventListener("click", () => {

        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";

        togglePassword.textContent =
            isHidden ? "Ocultar" : "Mostrar";

        togglePassword.setAttribute(
            "aria-pressed",
            String(isHidden)
        );

    });

}


// Inicio de sesión simulado

if (loginForm) {

    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value;

        authFeedback.textContent = "";

        emailInput.removeAttribute("aria-invalid");
        passwordInput.removeAttribute("aria-invalid");

        if (email !== DEMO_USER.email ||
            password !== DEMO_USER.password) {

            authFeedback.textContent =
                "Correo electrónico o contraseña incorrectos.";

            emailInput.setAttribute("aria-invalid", "true");
            passwordInput.setAttribute("aria-invalid", "true");

            return;
        }

        // Guardamos únicamente la sesión ficticia

        sessionStorage.setItem(
            "neurolink-user",
            JSON.stringify({
                name: DEMO_USER.name,
                email: DEMO_USER.email
            })
        );

        // Navegamos a la pantalla principal

        sessionStorage.removeItem("neurolink-consent");
        sessionStorage.removeItem("neurolink-active");
        sessionStorage.removeItem("neurolink-connected");
        sessionStorage.removeItem("neurolink-blocked");
        sessionStorage.removeItem("neurolink-history");

        window.location.href = "consent.html"

    });

}
