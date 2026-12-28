"use strict";

// Hämtar elemeten från blogg.html
const titleInput = document.getElementById("title");
const textInput = document.getElementById("text")
const blogg = document.getElementById("blogg");
const bloggForm = document.getElementById("blogg-form");

// Hämtar användaren som är inloggad
const användareInloggad = localStorage.getItem("användare");

// Räknar för att varje kommentar ska få ett unikt ID
let kommentarRäknare = 0;

// Lyssnar efter när användaren skickar in blogginlägget.
if (bloggForm) {
  bloggForm.addEventListener("submit", (event) => {
    event.preventDefault();
    visablogginlägg();
  });
}

// Kontrollerar inloggning och skapar ett nytt blogginlägg. 
function visablogginlägg() {

    if (!användareInloggad) {
      alert("Du måste vara inloggad för att skapa ett blogginlägg.");
      window.location.href = "logga_in.html";
      return;
    }

    if (
      !(titleInput instanceof HTMLInputElement) ||
      !(textInput instanceof HTMLTextAreaElement) ||
      !blogg
    ){
      return;
    }

    const titelText = titleInput.value.trim();
    const inläggText = textInput.value.trim();

    if (titelText === "" || inläggText === "") {
      alert("Du måste fylla i både titel och text.");
      return;
    }
    
      const datumNew = new Date();

      const blogginlägg1 = new Blogginlägg(
        användareInloggad,
        titelText,
        inläggText,
        datumNew.toLocaleDateString("sv-SE")
    );

    const nyttInlägg = document.createElement("article");
    nyttInlägg.classList.add("blogg-inlägg");
  }

    
    const titel = document.createElement("h2");
    titel.classList.add("blogg-titel");
    titel.textContent = blogginlägg1.title;

    const användaretext = document.createElement("p");
    användaretext.classList.add("blogg-användaretext");
    användaretext.textContent = "Användare: " + blogginlägg1.användare;

    const textIn = document.createElement("p");
    textIn.classList.add("blogg-textIn");
    textIn.textContent = blogginlägg1.text;

    const datum = document.createElement("p");
    datum.classList.add("blogg-datum");
    datum.textContent = blogginlägg1.datum;

    nyttInlägg.appendChild(användaretext);
    nyttInlägg.appendChild(titel);
    nyttInlägg.appendChild(textIn);
    nyttInlägg.appendChild(datum);
    
    // kommetars fältet
    const kommentarForm = document.createElement("form");
    const kommentarLabel = document.createElement("label");
    kommentarLabel.textContent = "Skriv en kommentar:";
    kommentarLabel.htmlFor = "kommentar";

    const kommentarInput = document.createElement("textarea");
    kommentarInput.id = "kommentar";
    kommentarInput.name = "kommentar";
    kommentarInput.placeholder = "Skriv kommentar";
    kommentarInput.required = true;
    kommentarInput.classList.add("blogg-kommentarInput");

    const kommentarKnapp = document.createElement("button");
    kommentarKnapp.textContent = "Kommentera";
    kommentarKnapp.classList.add("blogg-kommentarKnapp");

    kommentarKnapp.type = "submit";

    kommentarForm.appendChild(kommentarLabel);
    kommentarForm.appendChild(kommentarInput);
    kommentarForm.appendChild(kommentarKnapp);

    const kommenteraContainer = document.createElement("div");

    kommentarForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!användareInloggad) {
        alert("Du måste vara inloggad för att kommentera.");
        window.location.href = "logga_in.html";
        return;
      }

      const kommentarText = kommentarInput.value.trim();
      if (kommentarText === "") {
        alert("Du måste skriva en kommentar.");
        return;
      }

      const kommentar = document.createElement("p");
      kommentar.textContent = "Kommentar: " + kommentarText;
      kommentar.classList.add("blogg-kommentar");

      const författare = document.createElement("p");
      författare.textContent = "Författare: " + användareInloggad;
      författare.classList.add("blogg-författare");

      const kommentarDatum = document.createElement("p");
      kommentarDatum.textContent = "Datum " + new Date().toLocaleDateString("sv-SE");
      kommentarDatum.classList.add("blogg-kommentarDatum");

      kommenteraContainer.appendChild(kommentar);
      kommenteraContainer.appendChild(författare);
      kommenteraContainer.appendChild(kommentarDatum);
 
    });

    nyttInlägg.appendChild(kommentarForm);
    nyttInlägg.appendChild(kommenteraContainer);
    blogg.appendChild(nyttInlägg);


  }
};

class Blogginlägg{
  användare: string;
  title : string;
  text : string;
  datum : string;

    constructor(
      användare: string,
      title : string,
      text : string,
      datum : string,
    ) {
      this.användare = användare;
      this.title = title;
      this.text = text;
      this.datum = datum;
    }
} 

// Logga ut
const logoutButton = document.getElementById("logout-btn");

if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    localStorage.removeItem("användare");
    alert("Du är nu utloggad.");
    window.location.href = "logga_in.html";
  });
} 