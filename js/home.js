const storedUser = sessionStorage.getItem("neurolink-user");

if (!storedUser) {

    window.location.replace("../index.html");

} else {

    const user = JSON.parse(storedUser);

    const greeting = document.getElementById("user-greeting");

    greeting.textContent = `Hola, ${user.name}`;

    const logoutButton = document.getElementById("logout");

    logoutButton.addEventListener("click", () => {

        sessionStorage.removeItem("neurolink-user");
        sessionStorage.removeItem("neurolink-consent");
        sessionStorage.removeItem("neurolink-active");

        window.location.replace("../index.html");

    });

}
