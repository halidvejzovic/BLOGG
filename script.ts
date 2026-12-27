

const titleInput = document.getElementById("title");
const textInput = document.getElementById("text")

const blogg = document.getElementById("blogg");

const bloggForm = document.getElementById("blogg-form");

const användareInloggad = localStorage.getItem("användare");

if (bloggForm) {
  bloggForm.addEventListener("submit", (event) => {
    event.preventDefault();
    visablogginlägg();
  });
}

function visablogginlägg() {

    if (!användareInloggad) {
      alert("Du måste vara inloggad för att skapa ett blogginlägg.");
      window.location.href = "logga_in.html";
      return;
    }

    if (
      titleInput instanceof HTMLInputElement &&
      textInput instanceof HTMLTextAreaElement &&
      blogg
    ) {

      const datumNew = new Date();

      const blogginlägg1 = new blogginlägg(
        användareInloggad,
        titleInput.value,
        textInput.value,
        datumNew.toLocaleDateString("sv-SE")
    );

    const nyttInlägg = document.createElement("div");
    nyttInlägg.classList.add("blogg-inlägg");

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
    const kommentarInput = document.createElement("textarea");
    kommentarInput.placeholder = "Skriv kommentar";
    kommentarInput.classList.add("blogg-kommentarInput");

    const kommentarKnapp = document.createElement("button");
    kommentarKnapp.textContent = "Kommentera";
    kommentarKnapp.classList.add("blogg-kommentarKnapp");

    const kommenteraContainer = document.createElement("div");

    kommentarKnapp.addEventListener("click", () => {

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

    nyttInlägg.appendChild(kommentarInput);
    nyttInlägg.appendChild(kommentarKnapp);
    nyttInlägg.appendChild(kommenteraContainer);
    blogg.appendChild(nyttInlägg);


  }
};

class blogginlägg{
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

export {};