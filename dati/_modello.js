// MODELLO PER UNA META NUOVA
// 1. Copia questo file in dati/ con il nome della meta, per esempio dati/marocco.js
// 2. Compila quello che sai. Solo id, nome e una versione con le tappe sono obbligatori
// 3. Aggiungi il nome del file all'elenco "mete" in dati/viaggio.js
meta({
  id: "nuova-meta", // uguale al nome del file
  nome: "Nuova meta",
  colori: ["#FFB3A7", "#BFE3C0"], // due colori chiari: lo sfondo della pagina e gli strati senza foto
  frase: "Una riga per spiegare perché andarci.",
  clima: "Com'è il tempo ad agosto.",
  fuso: "Quante ore di differenza",
  pro: ["Primo motivo per andarci"],
  contro: ["Primo motivo per non andarci"],
  // Le righe della tabella che mette a confronto le mete: usa le stesse voci delle altre
  inBreve: {
    "Come ci si muove": "Auto, treno, voli interni",
    "Tempo ad agosto": "Caldo, piogge, notti fredde",
    "Documenti e salute": "Passaporto, visto, vaccini",
  },
  // Facoltativo. Il nome deve essere uguale a "dove" nelle tappe.
  // Foto: basta l'indirizzo di un'immagine. La prima è uno strato del ghiacciolo, la seconda sta nel giro.
  // lat e lon servono solo per la mappa, che compare se c'è anche il contorno in dati/mappe.js
  luoghi: {
    "Prima tappa": {
      // foto: [{ src: "https://...", alt: "Cosa si vede", credito: "Autore, licenza" }],
    },
  },
  versioni: [
    {
      id: "12-notti",
      nome: "12 notti",
      nota: "Com'è fatto il giro.",
      tappe: [
        // "tipo" colora il calendario: mare, natura, movida, citta, passaggio. Il primo è quello che conta di più, al massimo tre
        // "alloggio" è il nome di una voce in "alloggi" qui sotto
        { dove: "Prima tappa", tipo: ["mare", "movida"], dal: "2027-08-02", notti: 4, alloggio: "prima", testo: "Cosa si fa." },
        { dove: "Seconda tappa", tipo: ["natura"], dal: "2027-08-06", notti: 8, testo: "Cosa si fa." },
      ],
      voli: [
        // "scelto: true" è il volo usato nel conto. Prezzi a testa.
        // Orari: partenza → arrivo (durata). Scrivi +1 dopo l'arrivo se si atterra il giorno dopo
        { da: "Roma", tratta: "Con chi e via dove", andata: "lun 2 ago 10:00 → 14:00 (5h)", ritorno: "sab 14 ago 22:00 → 06:00 +1 (7h)", prezzo: 500, link: "https://www.skyscanner.it", scelto: true },
        { da: "Milano", tratta: "Con chi e via dove", andata: "lun 2 ago", ritorno: "sab 14 ago", prezzo: 480, link: "https://www.skyscanner.it", scelto: true },
      ],
      // Spese a testa: da un minimo a un massimo
      spese: [{ voce: "Cibo", da: 250, a: 400 }],
    },
  ],
  alloggi: {
    prima: {
      dal: "2027-08-02",
      notti: 4,
      unita: 1, // quante camere o case cercare su Booking
      opzioni: [
        // prezzo totale per tutti. fascia: economica, media o deluxe. "link" va bene per qualsiasi sito
        { fascia: "media", nome: "Nome della casa", link: "https://www.booking.com", prezzo: 600, voto: "9,0", testo: "Casa, 3 camere" },
      ],
    },
  },
  daSapere: [{ titolo: "Da non dimenticare", testo: "Una cosa importante." }],
  documenti: ["Passaporto"],
});
