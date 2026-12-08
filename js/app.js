document.addEventListener("DOMContentLoaded", () => {

    const googleButton =
        document.getElementById("google-login");

    const feedback =
        document.getElementById("login-feedback");

    if (googleButton && feedback) {

        googleButton.addEventListener("click", () => {

            feedback.textContent =
                "El acceso con Google está simulado en este prototipo.";

        });

    }

});
