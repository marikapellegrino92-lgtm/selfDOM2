


let titoloInput = document.querySelector('#titolo');
let testoInput = document.querySelector('#testo');
let creaBtn = document.querySelector('#crea');
let articoliContainer = document.querySelector('#articoli');


creaBtn.addEventListener("click", function() {

    let titolo = titoloInput.value;
    let testo = testoInput.value;

    
    if (titolo === "" || testo === "") {
        alert("Compila tutti i campi prima di creare l'articolo");
        return;
    }

   
    let nuovoArticolo = document.createElement("div");
    nuovoArticolo.innerHTML = `
        <h2>${titolo}</h2>
        <p>${testo}</p>
    `;

    articoliContainer.appendChild(nuovoArticolo);

   
    titoloInput.value = "";
    testoInput.value = "";
});
