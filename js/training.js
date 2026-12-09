function initTraining() {

    // =========================
    // PROTECCIÓN DE SESIÓN
    // =========================

    if (!NeuroGuard.check()) {
        return;
    }


    // =========================
    // ELEMENTOS DE LA INTERFAZ
    // =========================

    const gripButtons =
        document.querySelectorAll(".grip-button");

    const actionButton =
        document.getElementById("action-button");

    const stopButton =
        document.getElementById("stop-button");

    const connectionLink =
        document.getElementById("connection-link");

    const handStatus =
        document.getElementById("hand-status");

    const trainingStatus =
        document.getElementById("training-status");

    const trainingStatusText =
        document.getElementById("training-status-text");

    const feedback =
        document.getElementById("training-feedback");

    const urgentFeedback =
        document.getElementById("urgent-feedback");

    const normalFeedback =
        document.getElementById("normal-feedback");

    const gripDescription =
        document.getElementById("grip-description");

    const dialog =
        document.getElementById("activation-dialog");

    const confirmButton =
        document.getElementById("confirm-activation");

    const cancelButton =
        document.getElementById("cancel-activation");

    const simulateDisconnection =
        document.getElementById("simulate-disconnection");


    // =========================
    // ESTADO DEL ENTRENAMIENTO
    // =========================

    let selectedGrip = "pinza";

    let objectHeld = false;

    const descriptions = {

        pinza: "Ideal para recoger objetos pequeños.",

        puno: "Ideal para sujetar vasos y botellas.",

        llave: "Ideal para sujetar llaves y objetos planos."

    };


    // Iniciar sin movimiento autorizado

    NeuroDevice.deactivate();

    VirtualHand.init();


    // =========================
    // FEEDBACK ACCESIBLE
    // =========================

    function showFeedback(message, type = "info") {

        feedback.dataset.type = type;

        feedback.textContent = message;

        if (urgentFeedback && normalFeedback) {

            urgentFeedback.textContent =
                type === "error" ? message : "";

            normalFeedback.textContent =
                type !== "error" ? message : "";

        }

    }


    // =========================
    // REGISTRO DE ACTIVIDAD
    // =========================

    function registerActivity(result) {

        try {

            return NeuroHistory.add(
                selectedGrip,
                result
            );

        } catch (error) {

            console.error(
                "Error al registrar actividad:",
                error
            );

            return false;

        }

    }


    // =========================
    // ACTUALIZAR INTERFAZ
    // =========================

    function render() {

        const available =
            NeuroDevice.hasSession() &&
            NeuroDevice.hasConsent() &&
            NeuroDevice.isConnected();

        const blocked =
            NeuroDevice.isBlocked();

        const active =
            NeuroDevice.canMove();


        if (simulateDisconnection) {

            simulateDisconnection.disabled =
                !NeuroDevice.isConnected();

        }


        connectionLink.hidden = available;

        actionButton.disabled = !available;

        stopButton.disabled = !active;


        if (!available) {

            trainingStatus.dataset.state =
                "disconnected";

            trainingStatusText.textContent =
                "Control no disponible";

            actionButton.textContent =
                "Activar control";

            handStatus.textContent = objectHeld

                ? "Control no disponible. Objeto virtual retenido."

                : "Conecta el implante y revisa el consentimiento.";


        } else if (blocked) {

            trainingStatus.dataset.state =
                "blocked";

            trainingStatusText.textContent =
                "Movimiento bloqueado";

            actionButton.textContent =
                "Reactivar control";

            handStatus.textContent = objectHeld

                ? "Bloqueado por seguridad. Objeto retenido."

                : "Bloqueado por seguridad";


        } else {

            trainingStatus.dataset.state =
                "connected";

            trainingStatusText.textContent =
                "Implante conectado";


            if (!active) {

                actionButton.textContent =
                    "Activar control";

                handStatus.textContent = objectHeld

                    ? "Control desactivado. Objeto retenido."

                    : "Movimiento desactivado";


            } else if (objectHeld) {

                actionButton.textContent =
                    "Liberar objeto";

                handStatus.textContent =
                    "Objeto agarrado correctamente";


            } else {

                actionButton.textContent =
                    "Simular intención motora";

                handStatus.textContent =
                    "Esperando intención motora";

            }

        }


        gripButtons.forEach(button => {

            button.disabled =
                objectHeld || blocked;

            button.setAttribute(
                "aria-pressed",
                String(
                    button.dataset.grip === selectedGrip
                )
            );

        });

    }


    // =========================
    // SELECCIONAR AGARRE
    // =========================

    gripButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedGrip = button.dataset.grip;

            gripDescription.textContent =
                descriptions[selectedGrip];

            showFeedback("");

            render();

        });

    });


    // =========================
    // CONFIRMAR ACTIVACIÓN
    // =========================

    confirmButton.addEventListener("click", () => {

        const success = NeuroDevice.isBlocked()

            ? NeuroDevice.reactivate(true)

            : NeuroDevice.activate(true);


        dialog.close();


        if (success) {

            showFeedback(

                objectHeld

                    ? "Control habilitado. Puedes liberar el objeto."

                    : "Control habilitado. Esperando tu intención motora.",

                "success"

            );

        } else {

            showFeedback(
                "No se puede activar el control.",
                "error"
            );

        }

        render();

    });


    // Cancelar activación

    cancelButton.addEventListener("click", () => {

        dialog.close();

    });


    // =========================
    // ACCIÓN PRINCIPAL
    // =========================

    actionButton.addEventListener("click", () => {

        showFeedback("");


        // Comprobar autorización

        if (!NeuroDevice.hasSession() ||
            !NeuroDevice.hasConsent() ||
            !NeuroDevice.isConnected()) {

            NeuroDevice.deactivate();

            showFeedback(
                "Movimiento no autorizado.",
                "error"
            );

            render();

            return;

        }


        // Solicitar confirmación explícita

        if (!NeuroDevice.isActive()) {

            dialog.showModal();

            return;

        }


        // Comprobación centralizada

        if (!NeuroDevice.canMove()) {

            showFeedback(
                "Movimiento no autorizado.",
                "error"
            );

            render();

            return;

        }


        // Leer señal neuronal simulada

        const signalInput = document.querySelector(
            'input[name="signal"]:checked'
        );

        const signal = signalInput?.value;


        // =========================
        // SEÑAL AMBIGUA O DESCONOCIDA
        // =========================

        if (!["clear", "failed-grip"].includes(signal)) {

            NeuroDevice.block();

            const saved = registerActivity("blocked");

            let message = objectHeld

                ? "Liberación bloqueada. El objeto permanece retenido."

                : "Señal no válida o ambigua. Movimiento bloqueado por seguridad.";

            if (!saved) {

                message += " No se ha podido guardar el registro.";

            }

            showFeedback(message, "error");

            render();

            return;

        }


        // =========================
        // LIBERAR OBJETO
        // =========================

        if (objectHeld) {

            if (signal !== "clear") {

                showFeedback(
                    "Selecciona una señal clara para liberar el objeto.",
                    "warning"
                );

                return;

            }


            VirtualHand.render("open");

            objectHeld = false;

            const saved = registerActivity("completed");


            showFeedback(

                saved

                    ? "Objeto liberado. Ejercicio completado."

                    : "Objeto liberado, pero no se ha podido guardar el ejercicio.",

                saved ? "success" : "warning"

            );

            render();

            return;

        }


        // =========================
        // AGARRE FALLIDO
        // =========================

        if (signal === "failed-grip") {

            const saved = registerActivity("failed");

            showFeedback(

                saved

                    ? "No se ha agarrado el objeto. Ajusta la posición y vuelve a intentarlo."

                    : "Agarre fallido. No se ha podido guardar el registro.",

                "warning"

            );

            render();

            return;

        }


        // =========================
        // EJECUTAR AGARRE
        // =========================

        VirtualHand.render(selectedGrip);

        objectHeld = true;

        showFeedback(
            "Agarre ejecutado correctamente.",
            "success"
        );

        render();

    });


    // =========================
    // DESACTIVACIÓN VOLUNTARIA
    // =========================

    stopButton.addEventListener("click", () => {

        NeuroDevice.deactivate();

        if (dialog.open) {

            dialog.close();

        }

        showFeedback(

            objectHeld

                ? "Control desactivado. Reactiva el sistema para liberar el objeto."

                : "Control desactivado. No se ejecutarán nuevos movimientos.",

            "warning"

        );

        render();

    });


    // =========================
    // PÉRDIDA DE CONEXIÓN
    // =========================

    if (simulateDisconnection) {

        simulateDisconnection.addEventListener("click", () => {

            NeuroDevice.disconnect();

            if (dialog.open) {

                dialog.close();

            }

            showFeedback(

                objectHeld

                    ? "Conexión perdida. Movimiento desactivado y objeto virtual retenido."

                    : "Conexión perdida. Vuelve a conectar el implante para continuar.",

                "error"
            );
            render();
        });
    }

    // =========================
    // SEGURIDAD EN LA NAVEGACIÓN
    // =========================

    window.addEventListener("pagehide", () => {
        NeuroDevice.deactivate();
    });
    window.addEventListener("pageshow", (event) => {
        NeuroDevice.deactivate();
        if (!NeuroGuard.check()) {
            return;
        }
        if (event.persisted) {
            window.location.reload();
            return;
        }
        render();
    });
    // Renderizado inicial
    render();
}
initTraining();
