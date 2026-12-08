const NeuroHistory = {

    // Obtener una clave diferente para cada usuario

    getStorageKey() {

        const storedUser =
            sessionStorage.getItem("neurolink-user");

        if (!storedUser) {
            return null;
        }

        const user = JSON.parse(storedUser);

        return `neurolink-history-${user.email}`;

    },


    // Obtener historial

    getAll() {

        const key = this.getStorageKey();

        if (!key) {
            return [];
        }

        try {

            return JSON.parse(
                localStorage.getItem(key) || "[]"
            );

        } catch (error) {

            return [];

        }

    },


    // Registrar un ejercicio

    add(grip, result) {

        const key = this.getStorageKey();

        if (!key) {
            return false;
        }

        const history = this.getAll();

        history.push({

            grip: grip,

            date: new Date().toISOString(),

            result: result

        });

        localStorage.setItem(
            key,
            JSON.stringify(history)
        );

        return true;

    },


    // Obtener ejercicios de hoy

    getToday() {

        const today = new Date().toDateString();

        return this.getAll().filter(item => {

            return new Date(item.date).toDateString()
                === today;

        });

    },


    // Eliminar historial del usuario actual

    clear() {

        const key = this.getStorageKey();

        if (key) {
            localStorage.removeItem(key);
        }

    }

};
