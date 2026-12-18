/* =====================================================================
   TEODORA CAFFÈ — DATI DEL MENÙ
   Questo è l'UNICO file da modificare per cambiare prezzi e promo.
   ===================================================================== */

/* ---------------------------------------------------------------------
   PROMO
   Ogni promo è un blocco { ... }. Campi:
     titolo      testo grande (obbligatorio)
     etichetta   testo nel riquadro grigio (es. "Sempre valida")
     voci        righe della promo: [ "descrizione", "prezzo" ]
     nota        testo piccolo sotto (facoltativo)
     dal / al    date "AAAA-MM-GG": fuori da queste date la promo sparisce
                 da sola (facoltativi: se assenti è sempre visibile)
     giorni      giorni della settimana in cui vale: 1=lun ... 6=sab, 0=dom
                 (facoltativo). Il giorno giusto la promo mostra "OGGI".
     attiva      metti false per nasconderla senza cancellarla
   --------------------------------------------------------------------- */
const PROMO = [
  {
    titolo: "Drink & Shot",
    etichetta: "Sempre valida",
    voci: [
      ["1 drink + shot", "6"],
      ["2 drink + shot", "10"],
      ["3 shot", "5"],
      ["7 shot", "10"],
      ["15 shot", "15"],
    ],
  },
];

/* =====================================================================
   EVENTI & PROMO DEL MESE  (sezione blu "Questo mese")
   ---------------------------------------------------------------------
   Per aggiungere un evento: copia un blocco { ... }, incollalo dentro
   le parentesi [ ], cambia i testi e togli "attiva: false".
   Tutti i campi sono facoltativi, usa solo quelli che servono:
     tipo        etichetta oro piccola: "Evento", "Promo del mese", "Live"...
     titolo      nome dell'evento
     quando      testo libero: "Sabato 13 dicembre · ore 21"
     testo       due righe di descrizione
     immagine    locandina: caricala nella cartella img e scrivi
                 "img/nomefile.jpg" (rispetta maiuscole/minuscole)
     voci        righe di prezzo come nelle promo: ["2 Spritz", "10"]
     fino_al     "AAAA-MM-GG": il giorno dopo l'evento sparisce da solo
     dal         "AAAA-MM-GG": compare solo da quel giorno
     attiva      false = nascosto (comodo per prepararlo in anticipo)
   Se non c'è nessun evento attivo, la sezione mostra il link a Instagram.
   ===================================================================== */
const EVENTI = [

  /* ---- ESEMPIO 1: evento con locandina (togli attiva:false per vederlo) ---- */
  {
    attiva: false,
    tipo: "Evento",
    titolo: "Serata live",
    quando: "Sabato 13 dicembre · ore 21",
    testo: "Musica dal vivo in piazza. Ingresso libero.",
    immagine: "img/locandina-live.jpg",
    fino_al: "2026-12-13",
  },

  /* ---- ESEMPIO 2: promo del mese senza immagine ---- */
  {
    attiva: true,
    tipo: "Special del Mese",
    titolo: "Dicembre",
    quando: "Tutto il mese di dicembre",
    voci: [
      ["Il Bizantino", 5, "Jack Daniel's · Vodka alla fragola · Succo d'arancia · Lime"],
    ],
    immagine: "img/il-bizantino.jpg",
    fino_al: "2026-12-31",
  },

];

/* ---------------------------------------------------------------------
   LISTINO
   Ogni categoria ha un titolo e delle voci:
     [ "nome", prezzo ]                       riga semplice
     [ "nome", prezzo, "nota sotto" ]         con descrizione/varianti
     [ "nome", "da 7" ]                       prezzo testuale
   Per vini e simili si usano colonne (es. Calice / Bottiglia):
     colonne: ["Calice","Bottiglia"],  voci: [ ["nome", 4, 15, "nota"] ]
   L'ordine qui è l'ordine in pagina.
   --------------------------------------------------------------------- */
const MENU = [
  {
    id: "cocktail", titolo: "Cocktail", sopra: "Il bancone",
    gruppi: [
      { titolo: "Classici", voci: [
        ["Spritz", 6, "Aperol · Campari · Hugo"],
        ["Americano", 6],
        ["Negroni", 6],
        ["Moscow Mule", 6],
        ["Piña Colada", 6],
        ["Coca Rum", 6],
        ["Malibu Cola", 6],
        ["Quattro Bianchi", 7],
        ["Long Island", 7],
        ["Caipiroska / Caipirinha", 8],
      ]},
      { titolo: "Tonic & Lemon", voci: [
        ["Gin Tonic / Gin Lemon", 5, "Gin base"],
        ["Gin Tonic / Gin Lemon Premium", "da 7", "Chiedi la selezione di gin al banco"],
        ["Vodka Tonic / Vodka Lemon", 5],
      ]},
      { titolo: "Zero alcol", voci: [
        ["Drink analcolico", 6],
      ]},
    ],
  },
  {
    id: "birre", titolo: "Birre", sopra: "In bottiglia",
    gruppi: [
      { titolo: "Vetro 33 cl", voci: [
        ["Moretti", 2.5],
        ["Beck's · Heineken · Ichnusa · Corona · Bjørne", 3.5],
        ["Peroni senza glutine", 3.5],
        ["Tennent's · Ceres", 4],
      ]},
      { titolo: "Vetro 66 cl", voci: [
        ["Moretti · Forst · Peroni", 4],
      ]},
    ],
  },
  {
    id: "vini", titolo: "Vini & Bollicine", sopra: "La cantina",
    gruppi: [
      { colonne: ["Calice", "Bottiglia"], voci: [
        ["Bianco fermo", 5, 15, "Soave · Falanghina"],
        ["Bianco frizzante", 4, 15, "Brut · Extra Dry"],
        ["Rosso", 4, 15, "Sangiovese · Cabernet"],
        ["Prosecco DOC", 5, 20],
        ["Franciacorta", 7, 30],
      ]},
    ],
  },
  {
    id: "distillati", titolo: "Distillati & Digestivi", sopra: "Dopocena",
    gruppi: [
      { titolo: "Whiskey", voci: [
        ["Jack Daniel's classico", 5],
        ["Jack Daniel's speciali", 6, "Miele · Cannella · Mela verde"],
      ]},
      { titolo: "Amari", colonne: ["Mezzo", "Intero"], voci: [
        ["Amari e digestivi", 3, 4],
      ]},
      { titolo: "Punch", voci: [
        ["Punch caldo", 4, "Rum · Mandarino · Arancia"],
      ]},
      { titolo: "Grappe", voci: [
        ["Grappa bianca", 4],
        ["Grappa barricata", 4],
      ]},
    ],
  },
  {
    id: "analcolici", titolo: "Analcolici & Bibite", sopra: "Senza alcol",
    gruppi: [
      { titolo: "Aperitivi analcolici", voci: [
        ["Tassoni · Crodino · Bitter rosso", 2.5],
      ]},
      { titolo: "Bibite", voci: [
        ["Bibite in lattina", 2.5, "Coca-Cola · Fanta · Acqua brillante · Lemon soda"],
        ["Tè freddo in bottiglia", 2.5, "Pesca · Limone"],
        ["Succhi di frutta", 2.5, "Pesca · Ananas · Mirtillo · ACE · Pera"],
        ["Red Bull", 3],
        ["Power drink", 2],
        ["Acqua ½ litro", 1.2],
      ]},
    ],
  },
  {
    id: "caffetteria", titolo: "Caffetteria", sopra: "Dal mattino",
    gruppi: [
      { voci: [
        ["Caffè · Orzo · Macchiato", 1.3],
        ["Caffè corretto", 1.8],
        ["Caffè al ginseng", 1.8],
        ["Cappuccino", 1.8],
        ["Tè · Infusi · Camomilla", 1.5],
        ["Cioccolata calda", 3.5],
        ["Caffè shakerato", 3],
        ["Irish Coffee", 3.5],
        ["Caffè shakerato corretto", 4],
      ]},
    ],
  },
  {
    id: "cucina", titolo: "Piccola ristorazione", sopra: "Qualcosa da mangiare",
    gruppi: [
      { titolo: "Pizza rettangolare", colonne: ["Mezza", "Intera"], voci: [
        ["Pomodorini e mozzarella", 3.5, 6, "Teglia da 400 g"],
      ]},
      { titolo: "Panini e piadina romagnola farcita", voci: [
        ["Prosciutto cotto", 4],
        ["Prosciutto cotto e fontina", 5],
        ["Prosciutto crudo", 5],
        ["Prosciutto crudo e fontina", 6],
      ]},
      { titolo: "Snack caldi", voci: [
        ["Toast cotto e fontina", 3.5],
        ["Hot-dog", 3.5, "Würstel e salse"],
      ]},
    ],
  },
];

/* Informazioni del locale */
const LOCALE = {
  nome: "Teodora",
  sottotitolo: "Caffè · Ravenna",
  indirizzo: "Via Corrado Ricci · Ravenna Centro",
  instagram: "TeodoraCaffeRavenna",
};
