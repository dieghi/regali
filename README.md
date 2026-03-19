# Progetto regali personalizzati

Versione semplice: domande, risposte e regali vengono letti da file di testo.

## File principali

- `index.html`: pagina web principale
- `styles.css`: stile responsive
- `app.js`: logica flusso e caricamento contenuti da testo
- `contenuti/descrizione.txt`: testo iniziale
- `contenuti/indovinelli.txt`: elenco indovinelli e risposte
- `contenuti/regali.txt`: configurazione regali (titolo, descrizione, file immagine)
- `contenuti/regali/regalo-1.png`: immagine del primo regalo
- `qr-a5.html`: pagina pronta da esportare in PDF A5 con QR code
- `start.sh`: avvio rapido server locale
- `start.command`: avvio rapido su macOS (doppio click)

## Formato indovinelli

Nel file `contenuti/indovinelli.txt` usa 1 riga per indovinello:

`domanda | risposta1, risposta2, risposta3`

Le righe che iniziano con `#` vengono ignorate.

## Formato regali

Nel file `contenuti/regali.txt` usa 1 riga per regalo:

`numero_regalo | tipo | src | titolo | descrizione | alt`

Esempio:

`1 | image | ./contenuti/regali/regalo-1.png | uscita in barca a vela... | Hai sbloccato il primo regalo. | Regalo 1`

## Flusso attuale

1. Descrizione iniziale
2. Indovinelli uno alla volta
3. Ogni 3 risposte corrette: schermata regalo sbloccato
4. Fine percorso dopo l'ultimo indovinello

## Avvio locale

Importante: non aprire `index.html` con doppio click (`file://`), altrimenti i `.txt` non vengono caricati.

Usa:

```bash
cd /Users/diegosorrentino/Progetti/regali
./start.sh
```

Poi apri: `http://localhost:8080`
