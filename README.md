# Estate 2027

Cinque mete sullo stesso calendario, con tappe, alloggi, voli e conto a testa.

**Pagina:** https://davidcelli95-code.github.io/estate-2027/

## Aggiungere qualcosa

Serve solo un account GitHub gratuito.

### Il modo facile: una proposta

1. Apri il [modulo](https://github.com/davidcelli95-code/estate-2027/issues/new?template=proposta.yml).
2. Scegli la meta, scrivi cosa proponi e incolla il link.
3. Invia. La proposta compare nella pagina da sola, di solito entro pochi minuti.

Per votare una proposta aprila e metti 👍.

### Modificare la pagina

I contenuti stanno nella cartella `dati`, un file per meta. Non serve toccare `index.html`.

1. Apri il file, per esempio [`dati/brasile.js`](dati/brasile.js), e premi la matita.
2. Cambia testi, prezzi o link. Lascia al loro posto virgolette e virgole.
3. Premi **Commit changes**. Se non sei tra i collaboratori, GitHub crea una richiesta che David approva.

Se qualcosa si rompe, la pagina dice quale file ha l'errore e le altre mete continuano a funzionare. Dalla cronologia del file si torna sempre indietro.

### Aggiungere una meta nuova

1. Copia [`dati/_modello.js`](dati/_modello.js) in un file nuovo, per esempio `dati/marocco.js`, e compilalo.
2. Aggiungi `"marocco"` all'elenco `mete` in [`dati/viaggio.js`](dati/viaggio.js).

## Cosa significano i numeri

- I prezzi sono stati visti il 23 dicembre 2026 su Skyscanner e Booking per 5 adulti. Non sono bloccati.
- Il conto a testa somma il volo dalla città scelta, gli alloggi della fascia scelta e una stima di tutto il resto.
- Quando una fascia manca, il conto usa quella più vicina.

Il repo è pubblico: niente cognomi, telefoni, documenti o dati di pagamento.

Foto: Wikimedia Commons, con autore e licenza indicati nella pagina, e Booking per gli alloggi. Caratteri Bricolage Grotesque e Atkinson Hyperlegible Next, licenza OFL.
