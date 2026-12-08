const navigationItems = [
    {
        name: "Inicio",
        page: "home.html",
        icon: '<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>'
    },
    {
        name: "Entrenar",
        page: "training.html",
        icon: '<path d="M8 13V5a2 2 0 0 1 4 0v7-9a2 2 0 0 1 4 0v9-6a2 2 0 0 1 4 0v10a6 6 0 0 1-6 6h-2a7 7 0 0 1-5-3l-4-5a2 2 0 0 1 3-2l2 2"/>'
    },
    {
        name: "Actividad",
        page: "activity.html",
        icon: '<path d="M3 3v18h18M8 16v-5M13 16V7M18 16V4"/>'
    },
    {
        name: "Ajustes",
        page: "settings.html",
        icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3"/>'
    }
];

const navigation =
    document.getElementById("bottom-navigation");

const currentPage =
    window.location.pathname.split("/").pop();

if (navigation) {

    navigation.classList.add("bottom-nav");

    navigation.innerHTML = navigationItems.map(item => {

        const isActive = currentPage === item.page;

        return `
            <a href="${item.page}"
               class="nav-item"
               ${isActive ? 'aria-current="page"' : ''}>

                <svg viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.8"
                     stroke-linecap="round"
                     stroke-linejoin="round"
                     aria-hidden="true">

                    ${item.icon}

                </svg>

                <span>${item.name}</span>

            </a>
        `;

    }).join("");

}
