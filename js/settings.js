function initSettings() {

    // Protección de sesión

    const storedUser =
        sessionStorage.getItem("neurolink-user");

    if (!storedUser) {

        window.location.replace("../index.html");

        return;

    }

    if (!sessionStorage.getItem("neurolink-consent")) {

        window.location.replace("consent.html");

        return;

    }


    const user = JSON.parse(storedUser);


    // Elementos de la interfaz

    const consentStatus =
        document.getElementById("consent-status");

    const implantStatus =
        document.getElementById("implant-status");

    const disconnectButton =
        document.getElementById("disconnect-button");

    const revokeButton =
        document.getElementById("revoke-button");

    const deleteButton =
        document.getElementById("delete-history");

    const logoutButton =
        document.getElementById("logout");

    const storedRecords =
        document.getElementById("stored-records");

    const feedback =
        document.getElementById("settings-feedback");


    // Ventana de confirmación

    const dialog =
        document.getElementById("settings-dialog");

    const dialogTitle =
        document.getElementById("confirmation-title");

    const dialogDescription =
        document.getElementById("confirmation-description");

    const confirmButton =
        document.getElementById("confirm-action");

    const cancelButton =
        document.getElementById("cancel-action");


    let pendingAction = null;


    // Mostrar perfil

    document.getElementById("profile-name")
        .textContent = user.name;

    document.getElementById("profile-email")
        .textContent = user.email;

    document.getElementById("profile-avatar")
        .textContent = user.name.charAt(0).toUpperCase();


    // Desactivar el movimiento al entrar en ajustes

    NeuroDevice.deactivate();


    // Feedback

    function showFeedback(message, type = "info") {

        feedback.dataset.type = type;

        feedback.textContent = message;

    }


    // Actualizar interfaz

    function render() {

        const accepted = NeuroDevice.hasConsent();

        const connected = NeuroDevice.isConnected();


        consentStatus.textContent = accepted

            ? "Consentimiento aceptado"

            : "Consentimiento no concedido";


        consentStatus.className = accepted

            ? "consent-accepted"

            : "consent-rejected";


        implantStatus.textContent = connected

            ? "Implante conectado. Movimiento desactivado."

            : "Implante desconectado";


        disconnectButton.disabled = !connected;

        revokeButton.disabled = !accepted;


        const count = NeuroHistory.getAll().length;

        storedRecords.textContent =
            `${count} registros almacenados`;

        deleteButton.disabled = count === 0;

    }


    // Abrir confirmación reutilizable

    function requestConfirmation(
        title,
        description,
        buttonText,
        action
    ) {

        dialogTitle.textContent = title;

        dialogDescription.textContent = description;

        confirmButton.textContent = buttonText;

        pendingAction = action;

        dialog.showModal();

    }


    // Confirmar acción

    confirmButton.addEventListener("click", () => {

        const action = pendingAction;

        pendingAction = null;

        dialog.close();

        if (action) {

            try {

                action();

            } catch (error) {

                showFeedback(
                    "No se ha podido completar la operación.",
                    "error"
                );

            }

        }

        render();

    });


    // Cancelar acción

    cancelButton.addEventListener("click", () => {

        pendingAction = null;

        dialog.close();

    });


    dialog.addEventListener("cancel", () => {

        pendingAction = null;

    });


    // Desactivar y desconectar inmediatamente

    disconnectButton.addEventListener("click", () => {

        NeuroDevice.disconnect();

        showFeedback(
            "Implante desconectado. Control neuronal desactivado.",
            "success"
        );

        render();

    });


    // Retirar consentimiento

    revokeButton.addEventListener("click", () => {

        requestConfirmation(

            "Retirar consentimiento",

            "El control neuronal se desactivará y el implante se desconectará. Podrás volver a conceder el consentimiento cuando quieras.",

            "Retirar consentimiento",

            () => {

                NeuroDevice.revokeConsent();

                showFeedback(
                    "Consentimiento retirado correctamente.",
                    "success"
                );

            }

        );

    });


    // Eliminar historial

    deleteButton.addEventListener("click", () => {

        requestConfirmation(

            "Eliminar historial",

            "Se eliminarán todos tus ejercicios almacenados en este navegador. Esta acción no se puede deshacer.",

            "Eliminar historial",

            () => {

                NeuroHistory.clear();

                showFeedback(
                    "Historial eliminado correctamente.",
                    "success"
                );

            }

        );

    });


    // Preferencias de accesibilidad

    const preferenceControls = {

        "large-text": "largeText",

        "high-contrast": "highContrast",

        "reduced-motion": "reducedMotion"

    };


    const preferences = NeuroPreferences.get();


    Object.entries(preferenceControls)
        .forEach(([id, preference]) => {

            const input = document.getElementById(id);

            input.checked = preferences[preference];

            input.addEventListener("change", () => {

                NeuroPreferences.set(
                    preference,
                    input.checked
                );

            });

        });


    // Cerrar sesión

    logoutButton.addEventListener("click", () => {

        requestConfirmation(

            "Cerrar sesión",

            "El implante se desconectará y el control neuronal quedará desactivado. Tu historial de ejercicios se conservará.",

            "Cerrar sesión",

            () => {

                NeuroDevice.disconnect();

                [

                    "neurolink-user",
                    "neurolink-consent",
                    "neurolink-connected",
                    "neurolink-active",
                    "neurolink-blocked",
                    "neurolink-history"

                ].forEach(key => {

                    sessionStorage.removeItem(key);

                });

                window.location.replace("../index.html");

            }

        );

    });


    window.addEventListener("pageshow", () => {

        if (!sessionStorage.getItem("neurolink-user")) {

            window.location.replace("../index.html");

            return;

        }

        NeuroDevice.deactivate();

        render();

    });


    render();

}


initSettings();
