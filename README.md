# Teodora Caffè — Menù digitale

- Menù pubblico: https://teodoracafferavenna.github.io
- Gestione (per i proprietari): https://teodoracafferavenna.github.io/admin.html

## File
- `index.html` — il menù che vedono i clienti
- `admin.html` — pagina di gestione: listino, promo, eventi, locandine
- `dati.json` — tutti i contenuti (lo modifica la pagina di gestione, non serve toccarlo a mano)
- `img/` — logo, sfondo; `img/eventi/` — locandine caricate dalla gestione

## Chiave di accesso per la gestione
La pagina admin salva su GitHub tramite una chiave (fine-grained token) limitata a questo solo repository.

Creazione (dall'account teodoracafferavenna):
1. Foto profilo → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token
2. Nome: `Menu Teodora` · Scadenza: 1 anno (segnarsi la data)
3. Repository access: Only select repositories → `teodoracafferavenna.github.io`
4. Permissions → Repository permissions → Contents: **Read and write**
5. Generate token → copiare la chiave (inizia con `github_pat_`)

Su ogni telefono: aprire `/admin.html`, incollare la chiave, Entra. Resta salvata sul telefono.
Per bloccare l'accesso: eliminare il token da GitHub (stessa pagina) e crearne uno nuovo.

## Modifiche pianificate
In gestione: Pianificazioni → + Nuova pianificazione → scegli la base (menù pubblicato, una pianificazione in coda o le modifiche in corso) → giorno e ora → modifica → Salva pianificazione.
Le versioni in coda stanno in `programmati.json` (creato in automatico). Il sito, a ogni apertura, mostra l'ultima già scattata se più recente dell'ultima pubblicazione diretta.
Nota: `programmati.json` è pubblico come il resto del repository.
