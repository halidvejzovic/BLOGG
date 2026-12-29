"use strict";

// Hämtar elementen från blogg.html
const titleInput = document.getElementById("title");
const textInput = document.getElementById("text");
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

    const nyttInlägg = skapaBloggElement(blogginlägg1);
    blogg.appendChild(nyttInlägg);
  }

    // Skapar HTML-elementen med klass och text.
  function skapaElement(element: string, klass: string, text: string): HTMLElement {
    const nyttElement = document.createElement(element);
    nyttElement.classList.add(klass);
    nyttElement.textContent = text;

    return nyttElement;
  }

    // Skapar HTML-elementen för ett blogginlägg.
  function skapaBloggElement(blogginlägg1: Blogginlägg): HTMLElement {
    const nyttInlägg = document.createElement("article");
    nyttInlägg.classList.add("blogg-inlägg");

    const titel = skapaElement("h2", "blogg-titel", blogginlägg1.title);

    const användaretext = skapaElement("p", "blogg-användaretext", "Användare: " + blogginlägg1.användare);

    const textIn = skapaElement("p", "blogg-textIn", blogginlägg1.text);

    const datum = skapaElement("p", "blogg-datum", blogginlägg1.datum);

    nyttInlägg.append(användaretext, titel, textIn, datum);

    const kommentarContainer = document.createElement("div");
    const kommentarForm = skapaKommentarForm(kommentarContainer);

    nyttInlägg.append(kommentarForm, kommentarContainer);

    return nyttInlägg;
  }
    
    // Skapar formuläret där användaren kan skriva en kommenter.
  function skapaKommentarForm( kommentarContainer: HTMLElement): HTMLFormElement {

    const kommentarForm = document.createElement("form");
    const kommentarLabel = document.createElement("label");
    const kommentarInput = document.createElement("textarea");

    kommentarRäknare++;
    kommentarInput.id = "kommentar-" + kommentarRäknare;

    kommentarLabel.textContent = "Skriv en kommentar:";
    kommentarLabel.htmlFor = kommentarInput.id;

    kommentarInput.name = "kommentar";
    kommentarInput.placeholder = "Skriv kommentar";
    kommentarInput.required = true;
    kommentarInput.classList.add("blogg-kommentarInput");

    const kommentarKnapp = document.createElement("button");
    kommentarKnapp.textContent = "Kommentera";
    kommentarKnapp.classList.add("blogg-kommentarKnapp");
    kommentarKnapp.type = "submit";

    kommentarForm.append(kommentarLabel, kommentarInput, kommentarKnapp);

    kommentarForm.addEventListener("submit", (event) => {
      hanteraKommentar(event, kommentarInput, kommentarContainer);
    });
    
    return kommentarForm;
  }



    // Kontrollerar kommentaren och lägger till den i blogginlägget.
  function hanteraKommentar(
    event: SubmitEvent, 
    kommentarInput: HTMLTextAreaElement, 
    kommentarContainer: HTMLElement
  ): void {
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
      
    läggTillKommentar(kommentarText, kommentarContainer);
}

// Skapar och visar kommentarens innehåll.
function läggTillKommentar(
  kommentarText: string, 
  kommentarContainer: HTMLElement
): void {

  const kommentar = skapaElement("p", "blogg-kommentar", "Kommentar: " + kommentarText);

  const författare = skapaElement("p", "blogg-författare", "Författare: " + användareInloggad);

  const kommetarDatum = skapaElement("p", "blogg-kommentarDatum", "Datum: " + new Date().toLocaleDateString("sv-SE"));

  kommentarContainer.append(kommentar, författare, kommetarDatum);

}



// Klass som beskriver ett blogginlägg.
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