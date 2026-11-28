# Teodora Caffè — Menù digitale

## Pubblicare su GitHub Pages
1. Crea un repository pubblico (es. `teodora-menu`).
2. Carica TUTTI i file di questa cartella (index.html, dati.js, cartella img/) con "Add file → Upload files".
3. Settings → Pages → Source: "Deploy from a branch" → Branch `main`, cartella `/ (root)` → Save.
4. Dopo 1-2 minuti il sito è su `https://<tuo-utente>.github.io/teodora-menu/`.
5. Genera il QR code con quell'indirizzo.

## Modificare prezzi e promo
Si modifica solo `dati.js` (su GitHub: apri il file → matita → Commit).
- Promo: aggiungi un blocco nella lista `PROMO`. Con `dal`/`al` la promo appare e sparisce da sola; con `giorni` mostra il badge "OGGI" nel giorno giusto; `attiva: false` la nasconde.
- Listino: modifica i prezzi nella lista `MENU`. L'ordine nel file è l'ordine in pagina.

Il QR non va mai rigenerato: l'indirizzo resta lo stesso.
