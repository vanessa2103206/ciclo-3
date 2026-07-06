let scelta;

do {
    // Il prompt mostra una finestra pop-up in cui l'utente può scrivere qualsiasi cosa
    scelta = prompt("Benvenuto nel distributore! Inserisci una scelta:\n1 - Acqua\n2 - Coca Cola\n3 - Birra");

    // Lo switch controlla cosa ha scritto l'utente (accetta sia il numero sia il testo)
    switch (scelta) {
        case "1":
            console.log("È stata selezionata l’acqua");
            break;
        case "2":
            console.log("È stata selezionata coca cola");
            break;
        case "3":
            console.log("È stata selezionata birra");
            break;
        default:
            // Se l'utente scrive un altro numero, un testo vuoto o una parola, il ciclo ricomincia
            alert("Scelta non valida! Riposizionamento della domanda...");
            break;
    }

// Il ciclo continua a girare FINCHÉ la scelta NON è 1, 2 o 3
} while (scelta !== "1" && scelta !== "2" && scelta !== "3");
