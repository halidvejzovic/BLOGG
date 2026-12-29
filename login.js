"use strict";
// Inloggning
const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const nameInput = document.getElementById("namn");
        const lösenordInput = document.getElementById("lösenord");
        if (nameInput instanceof HTMLInputElement &&
            lösenordInput instanceof HTMLInputElement) {
            const namn = nameInput.value.trim();
            const lösenord = lösenordInput.value;
            if (namn === "kalle" && lösenord === "qwe123") {
                localStorage.setItem("användare", namn);
                alert("Du är nu inloggad som " + namn);
                window.location.href = "blogg.html";
            }
            else {
                alert("Fel användarnamn eller lösenord. Försök igen.");
            }
        }
    });
}
// Logga ut
const logoutButtonBlogg = document.getElementById("logout-btn");
if (logoutButtonBlogg) {
    logoutButtonBlogg.addEventListener("click", () => {
        localStorage.removeItem("användare");
        alert("Du är nu utloggad.");
        window.location.href = "logga_in.html";
    });
}
