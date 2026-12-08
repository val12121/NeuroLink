const NeuroGuard = {

    check() {

        const user = sessionStorage.getItem(
            "neurolink-user"
        );

        if (!user) {

            window.location.replace("../index.html");

            return false;

        }

        const consent = sessionStorage.getItem(
            "neurolink-consent"
        );

        if (consent !== "accepted" &&
            consent !== "rejected") {

            window.location.replace("consent.html");

            return false;

        }

        return true;

    }

};


// Comprobar al cargar la página

NeuroGuard.check();


// Comprobar al regresar con el botón Atrás

window.addEventListener("pageshow", () => {

    if (!NeuroGuard.check()) {
        return;
    }

    NeuroDevice.deactivate();

});
