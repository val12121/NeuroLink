function initTraining() {
    const simulateDisconnection =
    document.getElementById(
        "simulate-disconnection"
    );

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
    // Comprobar sesión y consentimiento

    if (!sessionStorage.getItem("neurolink-user")) {

        window.location.replace("../index.html");
        return;

    }

    if (!sessionStorage.getItem("neurolink-consent")) {

        window.location.replace("consent.html");
        return;

    }


    // Elementos de la interfaz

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

    const gripDescription =
        document.getElementById("grip-description");

    const dialog =
        document.getElementById("activation-dialog");

    const confirmButton =
        document.getElementById("confirm-activation");

    const cancelButton =
        document.getElementById("cancel-activation");


    // Estado del entrenamiento

    let selectedGrip = "pinza";

    let objectHeld = false;

    const descriptions = {

        pinza: "Ideal para recoger objetos pequeños.",

        puno: "Ideal para sujetar vasos y botellas.",

        llave: "Ideal para sujetar llaves y objetos planos."

    };


    // Iniciar siempre sin movimiento autorizado

    NeuroDevice.deactivate();

    VirtualHand.init();


    // Mostrar mensajes

    function showFeedback(message, type = "info") {

        feedback.dataset.type = type;

        feedback.textContent = message;

    }


    // Actualizar interfaz

    function render() {
        simulateDisconnection.disabled =
        !NeuroDevice.isConnected();
        const available =
            NeuroDevice.hasConsent() &&
            NeuroDevice.isConnected();

        const blocked =
            NeuroDevice.isBlocked();

        const active =
            NeuroDevice.isActive();


        connectionLink.hidden = available;

        actionButton.disabled = !available;

        stopButton.disabled =
            !active && !objectHeld;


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

            handStatus.textContent =
                "Bloqueado por seguridad";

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
                String(button.dataset.grip === selectedGrip)
            );

        });

    }


    // Seleccionar agarre

    gripButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedGrip = button.dataset.grip;

            gripDescription.textContent =
                descriptions[selectedGrip];

            showFeedback("");

            render();

        });

    });


    // Confirmar activación

    confirmButton.addEventListener("click", () => {

        const success =
            NeuroDevice.reactivate(true);

        dialog.close();

        if (success) {

            showFeedback(
                "Control habilitado. Esperando tu intención motora.",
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


    // Acción principal

    actionButton.addEventListener("click", () => {

        showFeedback("");


        if (!NeuroDevice.hasConsent() ||
            !NeuroDevice.isConnected()) {

            NeuroDevice.deactivate();

            render();

            return;

        }


        // Solicitar confirmación explícita

        if (!NeuroDevice.isActive()) {

            dialog.showModal();

            return;

        }


        // Liberar objeto

        if (objectHeld) {

    if (!NeuroDevice.canMove()) {
        render();
        return;
    }

    const signal = document.querySelector(
        'input[name="signal"]:checked'
    ).value;

    if (signal === "ambiguous") {

        NeuroDevice.block();

        NeuroHistory.add(
            selectedGrip,
            "blocked"
        );

        showFeedback(
            "Liberación bloqueada. El objeto permanece retenido.",
            "error"
        );

        render();

        return;

    }

    if (signal !== "clear") {

        showFeedback(
            "Selecciona una señal clara para liberar el objeto.",
            "warning"
        );

        return;

    }

    VirtualHand.render("open");

    objectHeld = false;

    NeuroHistory.add(
        selectedGrip,
        "completed"
    );

    showFeedback(
        "Objeto liberado. Ejercicio completado.",
        "success"
    );

    render();

    return;

}


        // Leer señal neuronal simulada

        const signal = document.querySelector(
            'input[name="signal"]:checked'
        ).value;


        // Señal ambigua: bloquear sin ejecutar agarre

        if (signal === "ambiguous") {

            NeuroDevice.block();

            NeuroHistory.add(selectedGrip, "blocked");

            showFeedback(
                "Señal ambigua detectada. Movimiento bloqueado por seguridad.",
                "error"
            );

            render();

            return;

        }


        // Objeto no agarrado

        if (signal === "failed-grip") {

            NeuroHistory.add(selectedGrip, "failed");

            showFeedback(
                "No se ha agarrado el objeto. Ajusta la posición y vuelve a intentarlo.",
                "warning"
            );

            render();

            return;

        }

        // Ejecutar agarre
        if (!NeuroDevice.canMove()) {

            showFeedback(
                "Movimiento no autorizado.",
                "error"
            );

            render();

            return;

        }
        VirtualHand.render(selectedGrip);

        objectHeld = true;

        showFeedback(
            "Agarre ejecutado correctamente.",
            "success"
        );

        render();

    });


    // Desactivación voluntaria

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


    // Registrar ejercicio completado

    // Desactivar al abandonar la pantalla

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


    render();

}


initTraining();
