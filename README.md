# Estate 2027

Dove andiamo ad agosto? Cinque viaggi sulle stesse due settimane, con tappe, case, voli e conto a testa.

**Pagina:** https://davidcelli95-code.github.io/estate-2027/

## Scegliere

Nella pagina premi **La voglio** su due mete, poi **Manda nel gruppo**: il messaggio per WhatsApp è già scritto, con i prezzi e, se vuoi, il tuo tetto di spesa. Non serve nessun account. Le scelte restano solo sul tuo telefono.

## Aggiungere qualcosa

Serve un account GitHub gratuito.

### Il modo facile: un'idea

1. Apri il [modulo](https://github.com/davidcelli95-code/estate-2027/issues/new?template=proposta.yml).
2. Scegli la meta, scrivi cosa proponi e incolla il link.
3. Invia. L'idea compare nella pagina da sola, di solito entro pochi minuti.

Per votare un'idea aprila e metti 👍.

### Modificare la pagina

I contenuti stanno nella cartella `dati`, un file per meta. Non serve toccare `index.html`.

1. Apri il file, per esempio [`dati/brasile.js`](dati/brasile.js), e premi la matita.
2. Cambia testi, prezzi o link. Lascia al loro posto virgolette e virgole.
3. Premi **Commit changes**. Se non sei tra i collaboratori, GitHub crea una richiesta che David approva.

Se qualcosa si rompe, la pagina dice quale file ha l'errore e le altre mete continuano a funzionare. Dalla cronologia del file si torna sempre indietro.

### Aggiungere una meta nuova

1. Copia [`dati/_modello.js`](dati/_modello.js) in un file nuovo, per esempio `dati/marocco.js`, e compilalo.
2. Aggiungi `"marocco"` all'elenco `mete` in [`dati/viaggio.js`](dati/viaggio.js).

Il ghiacciolo si disegna da solo: ogni strato è una tappa, alto quanto le notti. Con le foto in `luoghi` mostra i posti, senza foto resta a colori.

Nel calendario il colore viene da `tipo`, scritto su ogni tappa: `mare`, `natura`, `movida`, `citta` o `passaggio`. Il primo riempie lo strato, gli altri diventano le strisce sotto. Se non sei d'accordo con un colore, si cambia lì.

## Cosa significano i numeri

- I prezzi sono stati visti il 23 dicembre 2026 su Skyscanner e Booking per 5 adulti. Non sono bloccati.
- Il conto a testa somma il volo dalla città scelta, le case della fascia scelta e una stima di tutto il resto.
- Quando una fascia manca, il conto usa quella più vicina.
- "Cambi di letto" conta quante volte si cambia casa durante il giro.

Il repo è pubblico: niente cognomi, telefoni, documenti o dati di pagamento.

## Crediti

Foto da Wikimedia Commons: autore e licenza di ognuna sono in fondo alla pagina della meta, sotto "Autori delle foto", e valgono anche per `anteprima.jpg`. Foto delle case da Booking. Contorni delle mappe da Natural Earth, pubblico dominio. Caratteri Caprasimo e Figtree, licenza OFL. Icone Lucide, licenza ISC.
