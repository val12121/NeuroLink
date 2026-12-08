const storedUser = sessionStorage.getItem("neurolink-user");

if (!storedUser) {

    window.location.replace("login.html");

} else {

    const checkbox =
        document.getElementById("accept-consent");

    const continueButton =
        document.getElementById("continue-button");

    const rejectButton =
        document.getElementById("reject-button");


    // Habilitar o deshabilitar el botón

    checkbox.addEventListener("change", () => {

        continueButton.disabled = !checkbox.checked;

    });


    // Aceptar consentimiento

    continueButton.addEventListener("click", () => {

        if (!checkbox.checked) {
            return;
        }

        sessionStorage.setItem(
            "neurolink-consent",
            "accepted"
        );

        sessionStorage.setItem(
            "neurolink-active",
            "false"
        );

        window.location.replace("home.html");

    });


    // Rechazar consentimiento

    rejectButton.addEventListener("click", () => {

        sessionStorage.setItem(
            "neurolink-consent",
            "rejected"
        );

        sessionStorage.setItem(
            "neurolink-active",
            "false"
        );
        sessionStorage.setItem("neurolink-connected", "false");
        sessionStorage.removeItem("neurolink-blocked");
        
        window.location.replace("home.html");
    });
}
