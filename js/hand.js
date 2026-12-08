const VirtualHand = {

    container: null,

    init() {

        this.container =
            document.getElementById("virtual-hand");

        this.render("open");

    },

    render(position = "open") {

        if (!this.container) {
            return;
        }

        // Ángulos de cada dedo:
        // índice, corazón, anular y meñique

        const positions = {

            open:  [0, 0, 0, 0],

            pinza: [65, 0, 0, 0],

            puno:  [90, 90, 90, 90],

            llave: [85, 90, 90, 90]

        };

        const angles =
            positions[position] || positions.open;

        const fingers = [
            { x: 65, length: 75 },
            { x: 89, length: 95 },
            { x: 113, length: 85 },
            { x: 137, length: 65 }
        ];

        const fingerSVG = fingers.map((finger, index) => {

            const angle = angles[index];

            const visibleLength =
                finger.length *
                Math.max(0.35, Math.cos(angle * Math.PI / 180));

            return `

                <g transform="translate(${finger.x}, 110)">

                    <rect
                        x="0"
                        y="${-visibleLength}"
                        width="20"
                        height="${visibleLength + 5}"
                        rx="9"
                        fill="#CBD5E1"
                    />

                    <path
                        d="M1 ${-visibleLength / 2}
                           H19"
                        stroke="#475569"
                        stroke-width="4"
                    />

                    ${angle > 0 ? `
                        <rect
                            x="1"
                            y="-5"
                            width="18"
                            height="24"
                            rx="7"
                            fill="#94A3B8"
                        />
                    ` : ""}

                </g>

            `;

        }).join("");


        const thumbAngles = {

            open: -30,
            pinza: -85,
            puno: -65,
            llave: -100

        };

        const thumbAngle =
            thumbAngles[position] ?? -30;


        this.container.innerHTML = `

            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 220 240"
                 aria-hidden="true">

                <g stroke="#64748B"
                   stroke-width="2"
                   stroke-linejoin="round">

                    <rect x="62" y="100"
                          width="100" height="85"
                          rx="20"
                          fill="#CBD5E1"/>

                    ${fingerSVG}

                    <rect x="0" y="0"
                          width="24" height="65"
                          rx="12"
                          transform="translate(40 105)
                          rotate(${thumbAngle} 12 32)"
                          fill="#CBD5E1"/>

                    <rect x="79" y="130"
                          width="65" height="40"
                          rx="10"
                          fill="#334155"/>

                    <circle cx="111" cy="150"
                            r="12"
                            fill="#1E293B"/>

                    <circle cx="111" cy="150"
                            r="5"
                            fill="#93C5FD"/>

                    <rect x="80" y="185"
                          width="63" height="45"
                          rx="8"
                          fill="#64748B"/>

                    <path d="M111 170 V220"
                          stroke="#93C5FD"
                          stroke-width="3"/>

                </g>

            </svg>

        `;


        const descriptions = {

            open: "Mano virtual abierta",
            pinza: "Mano virtual realizando una pinza",
            puno: "Mano virtual cerrada en puño",
            llave: "Mano virtual realizando un agarre de llave"

        };

        this.container.setAttribute(
            "aria-label",
            descriptions[position] || descriptions.open
        );

    }

};
