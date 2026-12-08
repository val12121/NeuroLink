const NeuroPreferences = {

    storageKey: "neurolink-preferences",

    defaults: {

        largeText: false,

        highContrast: false,

        reducedMotion: false

    },


    // Obtener preferencias

    get() {

        try {

            const stored = JSON.parse(
                localStorage.getItem(this.storageKey) || "{}"
            );

            return {

                ...this.defaults,
                ...stored

            };

        } catch (error) {

            return { ...this.defaults };

        }

    },


    // Modificar una preferencia

    set(name, value) {

        if (!Object.hasOwn(this.defaults, name)) {
            return;
        }

        const preferences = this.get();

        preferences[name] = Boolean(value);

        localStorage.setItem(
            this.storageKey,
            JSON.stringify(preferences)
        );

        this.apply();

    },


    // Aplicar preferencias al documento

    apply() {

        const preferences = this.get();

        const root = document.documentElement;

        root.classList.toggle(
            "large-text",
            preferences.largeText
        );

        root.classList.toggle(
            "high-contrast",
            preferences.highContrast
        );

        root.classList.toggle(
            "reduced-motion",
            preferences.reducedMotion
        );

    }

};


// Aplicar al cargar cualquier pantalla

NeuroPreferences.apply();
