const NeuroDevice = {

    hasConsent() {

        return sessionStorage.getItem(
            "neurolink-consent"
        ) === "accepted";

    },

    isConnected() {

        return sessionStorage.getItem(
            "neurolink-connected"
        ) === "true";

    },

isActive() {

    return this.hasConsent() &&
           this.isConnected() &&
           !this.isBlocked() &&
           sessionStorage.getItem(
               "neurolink-active"
           ) === "true";

},
    async connect() {

        if (!this.hasConsent()) {
            return false;
        }

        // La conexión nunca activa el movimiento

        this.deactivate();

        // Simulación del tiempo de conexión

        await new Promise(resolve => {
            setTimeout(resolve, 1500);
        });

        if (!this.hasConsent()) {
            this.disconnect();
            return false;
        }

        sessionStorage.setItem(
            "neurolink-connected",
            "true"
        );

        return true;

    },

    disconnect() {

    this.deactivate();

    sessionStorage.setItem(
        "neurolink-connected",
        "false"
    );

    sessionStorage.removeItem(
        "neurolink-blocked"
    );

},

    activate(confirmed = false) {

    if (!confirmed ||
        !this.hasConsent() ||
        !this.isConnected()) {

        this.deactivate();

        return false;
    }

    sessionStorage.setItem(
        "neurolink-active",
        "true"
    );

    return true;

},

block() {

    this.deactivate();

    sessionStorage.setItem(
        "neurolink-blocked",
        "true"
    );

},

isBlocked() {

    return sessionStorage.getItem(
        "neurolink-blocked"
    ) === "true";

},

reactivate(confirmed = false) {

    if (!this.activate(confirmed)) {
        return false;
    }

    sessionStorage.removeItem(
        "neurolink-blocked"
    );

    return true;

},

    deactivate() {

        sessionStorage.setItem(
            "neurolink-active",
            "false"
        );

    },

    revokeConsent() {

        this.disconnect();

        sessionStorage.setItem(
            "neurolink-consent",
            "rejected"
        );

    }

};
