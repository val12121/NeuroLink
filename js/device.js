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
hasSession() {

    return Boolean(
        sessionStorage.getItem("neurolink-user")
    );

},

canMove() {

    return this.hasSession() &&
           this.hasConsent() &&
           this.isConnected() &&
           this.isActive() &&
           !this.isBlocked();

},

getState() {

    if (!this.hasSession()) {
        return "unauthenticated";
    }

    if (!this.hasConsent()) {
        return "no-consent";
    }

    if (!this.isConnected()) {
        return "disconnected";
    }

    if (this.isBlocked()) {
        return "blocked";
    }

    if (this.isActive()) {
        return "active";
    }

    return "connected";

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

    if (confirmed !== true ||
        !this.hasSession() ||
        !this.hasConsent() ||
        !this.isConnected() ||
        this.isBlocked()) {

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

    if (confirmed !== true ||
        !this.hasSession() ||
        !this.hasConsent() ||
        !this.isConnected()) {

        this.deactivate();

        return false;
    }

    sessionStorage.removeItem(
        "neurolink-blocked"
    );

    return this.activate(true);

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
