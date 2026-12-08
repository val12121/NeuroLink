function initActivity() {

    // Protección de sesión

    if (!sessionStorage.getItem("neurolink-user")) {

        window.location.replace("../index.html");
        return;

    }

    if (!sessionStorage.getItem("neurolink-consent")) {

        window.location.replace("consent.html");
        return;

    }


    const gripNames = {

        pinza: "Pinza",
        puno: "Puño",
        llave: "Llave"

    };

    const gripIcons = {

        pinza: "🤏",
        puno: "✊",
        llave: "🔑"

    };

    const resultNames = {

        completed: "Completado",
        failed: "Fallido",
        blocked: "Bloqueado"

    };


    const history = NeuroHistory.getAll();

    const completed = history.filter(item => {

        return item.result === "completed";

    });


    // Ejercicios completados hoy

    const todayCompleted =
        NeuroHistory.getToday().filter(item => {

            return item.result === "completed";

        });

    document.getElementById("today-count")
        .textContent = todayCompleted.length;


    // Total de ejercicios completados

    document.getElementById("total-count")
        .textContent = completed.length;


    // Tasa de éxito

    const successRate = history.length > 0

        ? Math.round(
            completed.length / history.length * 100
        ) + "%"

        : "—";

    document.getElementById("success-rate")
        .textContent = successRate;


    // Contabilizar agarres completados

    const gripCounts = {

        pinza: 0,
        puno: 0,
        llave: 0

    };

    completed.forEach(item => {

        if (Object.hasOwn(gripCounts, item.grip)) {

            gripCounts[item.grip]++;

        }

    });


    // Agarre más utilizado

    const maximum = Math.max(
        ...Object.values(gripCounts)
    );

    const favoriteGrips = Object.keys(gripCounts)
        .filter(grip => gripCounts[grip] === maximum);

    const favoriteText = maximum === 0

        ? "—"

        : favoriteGrips.length > 1

            ? "Empate"

            : gripNames[favoriteGrips[0]];

    document.getElementById("favorite-grip")
        .textContent = favoriteText;


    // Gráfico semanal

    function renderWeeklyChart() {

        const chart =
            document.getElementById("weekly-chart");

        const days = [];


        for (let i = 6; i >= 0; i--) {

            const date = new Date();

            date.setDate(date.getDate() - i);

            const count = completed.filter(item => {

                return new Date(item.date).toDateString()
                    === date.toDateString();

            }).length;

            days.push({

                label: date.toLocaleDateString(
                    "es-ES",
                    { weekday: "short" }
                ),

                date: date.toLocaleDateString("es-ES"),

                count: count

            });

        }


        const maximum = Math.max(
            1,
            ...days.map(day => day.count)
        );


        chart.innerHTML = days.map(day => {

            const height =
                day.count / maximum * 100;

            return `

                <div class="chart-column"
                     role="listitem"
                     aria-label="${day.date}: ${day.count} ejercicios">

                    <span class="chart-value">
                        ${day.count}
                    </span>

                    <div class="chart-track"
                         aria-hidden="true">

                        <div class="chart-bar"
                             style="height: ${height}%">
                        </div>

                    </div>

                    <span class="chart-day">
                        ${day.label}
                    </span>

                </div>

            `;

        }).join("");

    }


    // Distribución de agarres

    function renderDistribution() {

        const container =
            document.getElementById("grip-distribution");

        container.innerHTML =
            Object.entries(gripCounts).map(([grip, count]) => {

                const percentage = completed.length > 0

                    ? count / completed.length * 100

                    : 0;

                return `

                    <div class="distribution-item">

                        <div class="distribution-label">

                            <span>
                                ${gripNames[grip]}
                            </span>

                            <span>
                                ${count} · ${Math.round(percentage)}%
                            </span>

                        </div>

                        <div class="progress-track"
                             role="progressbar"
                             aria-label="${gripNames[grip]}"
                             aria-valuemin="0"
                             aria-valuemax="100"
                             aria-valuenow="${Math.round(percentage)}">

                            <div class="progress-fill"
                                 style="width: ${percentage}%">
                            </div>

                        </div>

                    </div>

                `;

            }).join("");

    }


    // Historial de ejercicios

    function renderHistory(filter = "all") {

        const list =
            document.getElementById("history-list");

        const summary =
            document.getElementById("history-summary");

        const filtered = history.filter(item => {

            return filter === "all" ||
                   item.result === filter;

        });


        filtered.sort((a, b) => {

            return new Date(b.date) - new Date(a.date);

        });


        summary.textContent =
            `${filtered.length} registros`;


        // Estado vacío

        if (filtered.length === 0) {

            list.innerHTML = `

                <article class="card empty-state">

                    <span class="empty-icon"
                          aria-hidden="true">▥</span>

                    <h3>Sin actividad registrada</h3>

                    <p>
                        No hay ejercicios que coincidan
                        con esta selección.
                    </p>

                    <a href="training.html"
                       class="btn btn-primary">

                        Ir a entrenamiento

                    </a>

                </article>

            `;

            return;

        }


        // Crear registros

        list.replaceChildren();

        filtered.forEach(item => {

            const article =
                document.createElement("article");

            article.className = "card history-item";


            const icon =
                document.createElement("span");

            icon.className = "history-icon";

            icon.textContent =
                gripIcons[item.grip] || "✋";

            icon.setAttribute("aria-hidden", "true");


            const content =
                document.createElement("div");

            content.className = "history-content";


            const title =
                document.createElement("h3");

            title.textContent =
                `Agarre de ${gripNames[item.grip] || "desconocido"}`;


            const date =
                document.createElement("p");

            date.textContent =
                new Date(item.date).toLocaleString("es-ES");


            const result =
                document.createElement("span");

            result.className = "result-label";

            result.dataset.result = item.result;

            result.textContent =
                resultNames[item.result] || "Desconocido";


            content.append(title, date, result);

            article.append(icon, content);

            list.append(article);

        });

    }


    // Filtros

    const filter =
        document.getElementById("history-filter");

    filter.addEventListener("change", () => {

        renderHistory(filter.value);

    });


    // Inicializar pantalla

    renderWeeklyChart();

    renderDistribution();

    renderHistory();

}


initActivity();

window.addEventListener("pageshow", (event) => {

    if (event.persisted) {

        window.location.reload();

    }

});