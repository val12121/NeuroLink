const storedUser =
    sessionStorage.getItem("neurolink-user");

if (!storedUser) {

    window.location.replace("../index.html");

} else if (!sessionStorage.getItem("neurolink-consent")) {

    window.location.replace("consent.html");

} else {

    const user = JSON.parse(storedUser);

    const greeting =
        document.getElementById("user-greeting");

    const profileInitial =
        document.getElementById("profile-initial");

    const deviceStatus =
        document.getElementById("device-status");

    const connectionText =
        document.getElementById("connection-text");

    const controlStatus =
        document.getElementById("control-status");

    const connectButton =
        document.getElementById("connect-button");

    const feedback =
        document.getElementById("device-feedback");


    greeting.textContent = `Hola, ${user.name}`;

    profileInitial.textContent =
        user.name.charAt(0).toUpperCase();


    // Actualizar la interfaz

    function renderDevice() {

        const hasConsent = NeuroDevice.hasConsent();
        const connected = NeuroDevice.isConnected();

        if (!hasConsent) {

            NeuroDevice.disconnect();

            deviceStatus.dataset.state = "blocked";

            connectionText.textContent =
                "Consentimiento no concedido";

            connectButton.textContent =
                "Revisar consentimiento";

        } else if (connected) {

            deviceStatus.dataset.state = "connected";

            connectionText.textContent =
                "Implante conectado";

            connectButton.textContent =
                "Desconectar implante";

        } else {

            deviceStatus.dataset.state = "disconnected";

            connectionText.textContent =
                "Implante desconectado";

            connectButton.textContent =
                "Conectar implante";

        }

        controlStatus.textContent =
            NeuroDevice.isActive()
                ? "Control neuronal activado"
                : "Control neuronal desactivado";
        const safetyTitle =
            document.getElementById("safety-title");

        const safetyDescription =
            document.getElementById("safety-description");


        if (!NeuroDevice.hasConsent()) {

            safetyTitle.textContent =
                "Consentimiento no concedido";

            safetyDescription.textContent =
                "El control neuronal no está autorizado.";

        } else if (NeuroDevice.isBlocked()) {

            safetyTitle.textContent =
                "Movimiento bloqueado";

            safetyDescription.textContent =
                "Se requiere una confirmación para reactivar.";

        } else if (NeuroDevice.isActive()) {

            safetyTitle.textContent =
                "Control habilitado";

            safetyDescription.textContent =
                "Esperando una intención motora.";

        } else {

            safetyTitle.textContent =
                "Sistema desactivado";

            safetyDescription.textContent =
                "No se ejecutarán movimientos.";

        }
    }


    // Gestionar conexión y desconexión

    connectButton.addEventListener("click", async () => {

        feedback.textContent = "";

        if (!NeuroDevice.hasConsent()) {

            window.location.href = "consent.html";

            return;
        }

        if (NeuroDevice.isConnected()) {

            NeuroDevice.disconnect();

            feedback.textContent =
                "El implante se ha desconectado.";

            renderDevice();

            return;
        }


        // Estado de carga

        connectButton.disabled = true;

        connectButton.textContent = "Conectando...";

        deviceStatus.dataset.state = "connecting";

        connectionText.textContent =
            "Estableciendo conexión...";


        // Simular conexión

        try {

            const success = await NeuroDevice.connect();

            if (success) {

                feedback.textContent =
                    "Conexión establecida. El movimiento sigue desactivado.";

            } else {

                feedback.textContent =
                    "No se ha podido establecer la conexión.";

            }

        } catch (error) {

            NeuroDevice.disconnect();

            feedback.textContent =
                "Error de conexión. Inténtalo de nuevo.";

        } finally {

            connectButton.disabled = false;

            renderDevice();

        }

    });


    renderDevice();
    window.addEventListener("pageshow", () => {

    if (!sessionStorage.getItem("neurolink-user")) {

        window.location.replace("../index.html");

        return;

    }

    if (!sessionStorage.getItem("neurolink-consent")) {

        window.location.replace("consent.html");

        return;

    }

    renderDevice();

});

}
