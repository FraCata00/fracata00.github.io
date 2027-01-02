// All the Italian content. Same exports as en.js: change them together.
// Links, icons, stacks and technical details come from en.js.
import * as en from "./en.js";

const NOTE = "Software privato di un cliente: schermata ridisegnata e semplificata. Codice e dati sono inventati.";

export const ui = {
  skip: "Vai al contenuto",
  backToTop: "Torna su",
  nav: { label: "Sezioni della pagina", work: "Progetti", toolbox: "Strumenti", oss: "Open source", about: "Chi sono", contact: "Contatti" },
  menu: { label: "Menu", open: "Apri il menu", close: "Chiudi il menu" },
  options: "Apri le opzioni",
  language: "Lingua",
  profiles: "Profili",
  theme: { title: "Tema", system: "sistema", light: "chiaro", dark: "scuro" },
  sections: {
    projects: "Cinque progetti",
    toolbox: "Strumenti",
    openSource: "Open source",
    about: "Chi sono",
    how: "Come funziona",
    usedIn: "Dove è usato",
    decisions: "Decisioni",
    also: "Altro su questo progetto",
  },
  myPart: "La mia parte",
  built: "Cosa ho realizzato",
  readCase: "Leggi il case study",
  allProjects: "Tutti i progetti",
  code: { show: "Mostra il codice", hide: "Mostra la schermata", label: "{title}: sposta il confine tra la schermata e il codice", value: "{n}% codice" },
  nextProject: "Progetto successivo",
  so: "Quindi",
  details: "Dettagli tecnici (in inglese)",
  talk: { text: "{em}.", em: "Parliamone" },
  search: {
    open: "Cerca",
    label: "Cerca nel portfolio",
    placeholder: "Un progetto, una tecnologia, una parola",
    clear: "Chiudi la ricerca",
    tries: ["fatture", "Flutter", "interpreti", "PostgreSQL", "Oslo"],
    try: "Prova con",
    none: "Niente con queste parole.",
    one: "1 risultato",
    many: "{n} risultati",
    kinds: { project: "Progetto", decision: "Decisione", tool: "Strumenti", about: "Chi sono", contact: "Contatti", command: "Comando" },
    actions: {
      light: { title: "Accendi la luce", also: "tema chiaro giorno bianco light" },
      dark: { title: "Spegni la luce", also: "tema scuro notte nero dark" },
      system: { title: "Tema del dispositivo", also: "automatico" },
      lang: { title: "Read in English", also: "inglese lingua language" },
      email: { title: "Copia la mia email", also: "contatto scrivere mail indirizzo" },
    },
    copied: "Email copiata.",
    notCopied: "Il browser non ha permesso la copia: {email}",
  },
  colophon: { stack: "Fatto con", colours: "Colori" },
};

export const hero = {
  title: "Francesco sviluppa il software dietro a servizi {em}.",
  em: "ricchi di dati",
  lede: "Sono uno sviluppatore full-stack di Torino e lavoro soprattutto con Python e Django. Mi occupo di prodotti che le persone usano ogni giorno, dal database alla web app, fino al telefono che hanno in mano.",
  projects: "Guarda i progetti",
  now: "Ho oltre 5 anni di esperienza e lavoro in {company}.",
  drag: "Trascina il confine: a sinistra il codice, a destra quello che vede chi lo usa.",
  note: "Codice e dati inventati",
  slider: "Sposta il confine tra il codice e il grafico",
  chart: "Grafico con le letture di cinque sensori in un mese. Una lettura è fuori dai limiti.",
  flag: "Fuori limite",
  ticks: ["1 mag", "8 mag", "15 mag", "22 mag"],
};

export const about = {
  text: "Il mio primo PC l'ho montato a 7 anni, con mio papà e mio zio. Oggi mi piace seguire le cose dal database allo schermo. Lavoro in Spinforward, su software che le persone usano ogni giorno. Uso molto Claude Code e i suoi agenti: io studio il problema, decido la strada e rivedo il codice.",
  more: "Leggi la mia storia",
};

export const story = {
  title: "Chi sono",
  lede: "Sviluppatore full-stack di Torino, con più di 5 anni di esperienza. Da un PC montato in famiglia al software su cui lavoro oggi, e quello che c'è fuori dal lavoro.",
  chapters: [
    {
      when: "A 7 anni",
      title: "Il primo PC",
      text: ["L'ho montato con mio papà e mio zio. Il monitor era ancora a tubo catodico. L'informatica mi affascina da allora."],
    },
    {
      when: "In prima superiore",
      title: "Le basi della programmazione",
      text: ["Le ho viste per la prima volta all'istituto Carlo Grassi, dove ho studiato informatica e reti."],
      tags: ["C", "Java", "Reti"],
    },
    {
      when: "Dopo il diploma",
      title: "Da lì al lavoro",
      text: ["Ho frequentato un ITS per diventare Cloud Specialist. Nel 2021 sono entrato in Spinforward con uno stage sul backend, e Python e Django sono diventati i miei strumenti di ogni giorno."],
      tags: en.story.chapters[2].tags,
    },
    {
      when: "Dal 2024",
      title: "Anni di lavoro, e poi in piedi",
      text: [
        "La piattaforma per gli interpreti è costata a me e ai miei colleghi anni di sviluppo, e anche di errori. Io ho lavorato soprattutto su fatturazione, prenotazioni e notifiche, dal backend alla web app.",
        "Ho capito che stava in piedi quando sono arrivate le chiamate di emergenza, una dopo l'altra, e il sistema ha retto. È il lavoro di cui vado più fiero.",
      ],
      tags: en.story.chapters[3].tags,
      page: "work/interpreting-platform/",
    },
    {
      when: "Dal 2026",
      title: "Che cosa c'è dietro un grafico",
      text: [
        "Mi piace sapere che cosa c'è dietro le cose, fino al momento in cui le vedi. Per questo sono fiero anche della piattaforma di monitoraggio: raccoglie milioni di letture, e continuano ad aumentare.",
        "Lì uno dei miglioramenti è stato togliere qualcosa: cinque indici del database occupavano spazio e nessuna ricerca li usava.",
      ],
      tags: en.story.chapters[4].tags,
      page: "work/monitoring-platform/",
    },
    {
      when: "Oggi",
      title: "Stesso schermo, nuovo modo di lavorare",
      text: [
        "Uso moltissimo Claude Code e i suoi agenti. Con loro faccio soprattutto l'analista e il code reviewer: studio il problema, decido la strada e rivedo il codice che scrivono.",
        "Posso farlo perché prima vengono gli anni di esperienza: i pattern di sviluppo, i database, Git, Docker e lo stack che uso ogni giorno in azienda. Senza, non saprei cosa correggere.",
        "Anche questo sito è fatto così. Le regole che do agli agenti sono nel suo repository, e niente va online finché non lo approvo io.",
      ],
      tags: ["Analisi", "Code review", "Claude Code", "Agenti", "AI", "MCP"],
    },
  ],
  music: {
    title: "Quello che suona",
    text: "Mentre programmo, in macchina o pensando a Oslo: qualche brano che amo, scelto con una query, il modo che conosco meglio. Dalla Norvegia, soprattutto gli Undergrunn.",
    choose: "Scegli i brani",
    note: "Ogni brano si apre su Spotify.",
    playlists: [
      { ...en.story.music.playlists[0], label: "Mentre programmo" },
      { ...en.story.music.playlists[1], label: "In macchina" },
      { ...en.story.music.playlists[2], label: "Dalla Norvegia" },
    ],
  },
  flights: {
    title: "55 voli",
    text: [
      "Tra il 2025 e il 2026 ho preso 55 voli, la maggior parte da e per il Nord Europa, soprattutto per amore.",
      "Per alcuni periodi ho vissuto a Oslo, lavorando da remoto per Spinforward: stessi progetti, stessi colleghi, un po' più di neve.",
      "A terra ci sono la palestra e la mia Opel Astra GS Line.",
    ],
    map: "Mappa dell'Europa: scegli una città",
    cities: [
      { name: "Torino", at: [7.69, 45.07], home: true, when: "Casa", text: "Da qui parte ogni viaggio." },
      { name: "Oslo", at: [10.75, 59.91], when: "2025 e 2026", text: "La città verso cui ho volato di più. Per alcuni periodi è stata anche casa, e ufficio." },
      { name: "Stavanger", at: [5.73, 58.97], left: true, when: "Agosto 2025", text: "Qualche giorno sulla costa ovest della Norvegia." },
      { name: "Francoforte", at: [8.68, 50.11], stop: true, when: "Scalo", text: "Sulla strada per il nord." },
      { name: "Amsterdam", at: [4.9, 52.37], left: true, stop: true, when: "Scalo", text: "Sulla strada per il nord." },
    ],
  },
};

export const profile = en.profile;

export const projects = [
  {
    title: "Una sola piattaforma, dalla richiesta alla fattura",
    ctx: "Piattaforma per servizi di interpretariato · web",
    summary:
      "Un ospedale, un comune o una scuola ha bisogno di un interprete. La piattaforma ne trova uno libero, organizza l'incontro di persona, in video o al telefono, e calcola quanto fatturare al cliente e quanto pagare all'interprete.",
    part: "Sono la persona del team che ha contribuito di più, tra backend e web app. Gran parte del codice di fatturazione è mia.",
    built: [
      "Fatturazione per clienti e interpreti, con tariffe che cambiano da contratto a contratto.",
      "Prenotazioni su più date, che l'interprete può accettare dal telefono.",
      "Rinnovo dei contratti dalla web app, con email prima della scadenza.",
      "Notifiche nell'app, esportazioni in PDF e interfaccia in tre lingue.",
    ],
    stack: en.projects[0].stack,
    mock: en.projects[0].mock,
    page: en.projects[0].page,
  },
  {
    title: "Il telefono squilla, un interprete risponde",
    ctx: "App di interpretariato telefonico · iOS e Android",
    summary:
      "Gli interpreti ricevono le chiamate ovunque si trovino. L'app dice quale lingua serve, collega la chiamata e conserva lo storico delle chiamate.",
    part: "Ci lavoro con un team mobile. Mi concentro sull'interfaccia e sui suoi test. I colleghi hanno realizzato gran parte del sistema che gestisce le chiamate e ne hanno esteso i test.",
    built: [
      "Una sola schermata chiara per tutta la chiamata, dallo squillo alla chiusura.",
      "Home, profilo e storico delle chiamate ridisegnati.",
      "Una guida all'uso per gli interpreti.",
      "I primi test automatici con chiamate vere, fatte da un server di prova a un telefono.",
    ],
    stack: en.projects[1].stack,
    mock: en.projects[1].mock,
    page: en.projects[1].page,
  },
  {
    title: "Dal sensore al grafico",
    ctx: "Piattaforma di monitoraggio strutturale · web",
    summary:
      "I sensori su ponti ed edifici registrano come si comporta una struttura nel tempo. La piattaforma raccoglie le letture, le corregge e le trasforma in grafici che gli ingegneri possono controllare.",
    part: "Ho realizzato il nucleo del backend, la parte che non si vede: come le letture vengono salvate e corrette, e la prima versione del servizio che invia i dati ai grafici. I colleghi hanno realizzato l'interfaccia web, gli allarmi, i report e l'importazione delle letture da file.",
    built: [
      "Dati dei grafici per sensore e periodo, con esportazione in Excel.",
      "Correzioni che ricalcolano in background le letture passate.",
      "Intervalli accettati, per segnalare le letture fuori dai limiti.",
      "Importazione ed esportazione delle configurazioni dei sensori in Excel e JSON.",
    ],
    stack: en.projects[2].stack,
    mock: en.projects[2].mock,
    page: en.projects[2].page,
  },
  {
    title: "Ha risposto qualcuno?",
    ctx: "Analisi di registrazioni telefoniche · strumento locale",
    summary:
      "Una telefonata registrata può durare ore ed essere quasi tutta menu e «resti in attesa». Questo strumento separa i messaggi registrati da quelle che probabilmente sono persone, e mostra una trascrizione da ascoltare riga per riga.",
    part: "L'ho progettato e realizzato da solo: l'analisi dell'audio, l'API, la pagina web, i test e la guida.",
    built: [
      "Messaggi registrati riconosciuti dal suono, perché si ripetono.",
      "Una trascrizione che fa sentire la registrazione dalla riga su cui fai clic.",
      "Trascrizione e modello linguistico sul computer, senza servizi esterni.",
    ],
    stack: en.projects[3].stack,
    mock: en.projects[3].mock,
    note: "Strumento privato: schermata ridisegnata e semplificata. Codice e dati sono inventati.",
    page: en.projects[3].page,
  },
];

export const interpretingPlatform = {
  title: "Una sola piattaforma, dalla richiesta alla fattura",
  ctx: "Piattaforma per servizi di interpretariato · web · nel team dal 2024",
  mock: en.interpretingPlatform.mock,
  summary:
    "Un ospedale, un comune o una scuola ha bisogno di un interprete. La piattaforma riceve la richiesta, trova l'interprete, segue l'incontro e calcola due importi: quanto paga il cliente e quanto guadagna l'interprete.",
  note: NOTE,
  flow: {
    steps: ["Richiesta", "Ricerca", "Accettazione", "Incontro", "Approvazione"],
    results: ["Fattura cliente", "Compenso interprete"],
    text: "La ricerca parte dagli interpreti più adatti e si allarga un passo alla volta, finché qualcuno accetta.",
  },
  part: "Sono la persona del team che ha contribuito di più, tra backend e web app. Ho scritto gran parte della fatturazione, delle prenotazioni su più date, delle notifiche nell'app e della documentazione. I colleghi hanno realizzato le stanze video, la console per le emergenze, l'area formazione e gran parte delle chiamate telefoniche.",
  decisions: [
    {
      title: "Un incontro, due importi",
      problem:
        "Quanto paga il cliente e quanto guadagna l'interprete non dipendono dagli stessi minuti. In un incontro video, per ciascuno vale il tempo che ha passato nella stanza. Cambiano anche arrotondamenti, tempi di viaggio e tariffe.",
      so: "i due importi sono calcolati e salvati separatamente.",
      trade: {
        label: "Lo svantaggio:",
        text: "due insiemi di regole da testare e da spiegare. La guida per lo staff risponde alla domanda più frequente: perché le due durate sono diverse.",
      },
    },
    {
      title: "Anteprima e pagamento, un solo calcolo",
      problem: "Il pagamento di un cliente somma quanto il cliente deve per un periodo. Prima di crearlo, lo staff controlla un'anteprima.",
      so: "anteprima e pagamento usano la stessa funzione. Quando il pagamento viene creato, i suoi incontri e le sue chiamate gli vengono collegati nello stesso passaggio, così i pagamenti successivi li escludono.",
      trade: {
        label: "Lo svantaggio:",
        text: "un pagamento sbagliato non si ricalcola. Lo staff lo elimina, incontri e chiamate tornano liberi, e ne crea uno nuovo.",
      },
      mock: "payment",
    },
    {
      title: "Dieci date, un solo sì",
      problem:
        "Un cliente può chiedere lo stesso interprete per più date. Se l'interprete ne accettasse solo alcune, la richiesta perderebbe senso.",
      so: "quando un interprete accetta, il sistema blocca tutte le date ancora aperte, le controlla una per una e le assegna tutte o nessuna. Se due interpreti premono «accetta» insieme, non possono ottenere entrambi la prenotazione.",
      trade: {
        label: "Cosa ho evitato:",
        text: "un modello «pacchetto» separato. Le date sono incontri normali con un identificativo in comune, quindi fatturazione e documenti non sono dovuti cambiare.",
      },
    },
    {
      title: "Una sola regola per «approvato»",
      problem:
        "Una telefonata si può pagare subito, un incontro va prima approvato, e per le scuole si approva una sessione alla volta.",
      so: "la regola sta in un punto solo, e la usano elenchi, filtri, anteprime e pagamenti.",
    },
  ],
  also: [
    "Notifiche senza WebSocket: la web app controlla se ci sono novità ogni 45 secondi. Qui basta, ed è molto più semplice da gestire.",
    "Circa 300 test automatici su fatturazione e prenotazioni. Quelli sulla fatturazione sono in gran parte miei.",
    "Guide per utenti e sviluppatori, conservate insieme al codice.",
  ],
  stack: en.interpretingPlatform.stack,
  details: en.interpretingPlatform.details,
};

export const monitoringPlatform = {
  title: "Dal sensore al grafico",
  ctx: "Piattaforma di monitoraggio strutturale · web · dal 2026",
  mock: en.monitoringPlatform.mock,
  summary:
    "I sensori su ponti ed edifici registrano come si comporta una struttura nel tempo. La piattaforma raccoglie le letture, le corregge e le trasforma in grafici che gli ingegneri possono controllare.",
  note: NOTE,
  flow: {
    steps: ["Sensore", "Importazione", "Lettura originale", "Correzione", "Controllo limiti"],
    results: ["Grafici", "Allarmi"],
    text: "Salvare una lettura è veloce. La correzione e i controlli avvengono in background.",
  },
  part: "Ho realizzato il nucleo del backend: il modello dei dati, le correzioni, il controllo dei limiti e la prima API dei grafici, oltre alle esportazioni in Excel. I colleghi hanno realizzato l'interfaccia web, gli allarmi, i report, l'importazione delle letture da file e i riepiloghi orari e giornalieri dei grafici.",
  decisions: [
    {
      title: "Tenere l'originale, correggere una copia",
      problem:
        "I valori di un sensore si spostano nel tempo, o il sensore viene azzerato, quindi vanno corretti. Ma un ingegnere deve sempre poter vedere che cosa ha inviato davvero il sensore.",
      so: "ogni lettura è salvata due volte: com'è arrivata e corretta. Grafici e allarmi usano quella corretta, e una correzione non modifica mai l'originale.",
      trade: {
        label: "Lo svantaggio:",
        text: "il doppio delle righe, e una breve attesa prima che una nuova lettura compaia nei grafici.",
      },
    },
    {
      title: "Una sola correzione per lettura",
      problem:
        "Negli anni un sensore può essere corretto molte volte. Se le correzioni si sommassero, per spiegare un valore bisognerebbe ripercorrerle tutte.",
      so: "ogni lettura ne usa al massimo una: l'ultima già in vigore in quel momento.",
      trade: {
        label: "Lo svantaggio:",
        text: "una correzione con una data passata può incontrarne altre successive. Chi la inserisce sceglie: sostituirle, fermarsi alla prossima o aggiungere il nuovo valore a ciascuna.",
      },
      mock: "correction",
    },
    {
      title: "Il grafico lo costruisce il database",
      problem: "Un grafico può coprire più sensori per un lungo periodo, con un valore per ogni lettura.",
      so: "il database prepara i punti di ogni linea, e Python si limita ad arrotondare i valori e a inviarli.",
      trade: {
        label: "Lo svantaggio:",
        text: "l'SQL scritto a mano richiede più attenzione. I nomi dei valori misurati, come media o massimo, entrano nella query, quindi sia l'app sia il database accettano solo nomi semplici.",
      },
    },
    {
      title: "Cinque indici che nessuno usava",
      problem:
        "Un indice velocizza le ricerche, ma va aggiornato a ogni nuova lettura. Sulla tabella più trafficata, le statistiche di produzione ne mostravano cinque che nessuna query usava da circa due mesi.",
      so: "li ho rimossi senza fermare le letture in arrivo. Occupavano più di metà dello spazio degli indici della tabella.",
      trade: {
        label: "Cosa non ho toccato:",
        text: "le colonne su cui erano costruiti, perché l'API le restituisce ancora.",
      },
    },
  ],
  also: [
    "Ho scritto quasi metà dei test automatici su letture, correzioni e grafici.",
    "Ho avviato il registro delle decisioni tecniche del team, che spiega il perché di ogni scelta.",
  ],
  stack: en.monitoringPlatform.stack,
  details: en.monitoringPlatform.details,
};

export const interpreterApp = {
  title: "Il telefono squilla, un interprete risponde",
  ctx: "App di interpretariato telefonico · iOS e Android · 2026",
  mock: en.interpreterApp.mock,
  summary:
    "Gli interpreti ricevono le chiamate ovunque si trovino. L'app dice quale lingua serve, collega la chiamata e conserva lo storico delle chiamate.",
  flow: {
    steps: ["Richiesta", "Squillo", "Accettazione", "Conversazione"],
    results: ["Storico"],
    text: "La richiesta squilla su più telefoni. La prende il primo interprete che accetta.",
  },
  part: "Lavoro in un team mobile. Mi occupo soprattutto dell'interfaccia, dei suoi test e della guida. Ho scritto i primi test con chiamate vere. I colleghi hanno realizzato gran parte del sistema che gestisce le chiamate e portato i test anche sull'app chiusa e sul telefono bloccato.",
  decisions: [
    {
      title: "Una chiamata, due server",
      problem: "L'app è collegata a due server, e la stessa chiamata può arrivare da entrambi nello stesso istante.",
      so: "la prima che arriva fa squillare il telefono, e l'altra viene rifiutata. Quando il secondo server annulla la sua copia, la conversazione continua.",
      trade: {
        label: "Lo svantaggio:",
        text: "l'app deve distinguere due copie che possono avere lo stesso identificativo.",
      },
    },
    {
      title: "Niente sotto il dito dopo «Accetta»",
      problem: "Chi risponde di fretta può toccare due volte, e il secondo tocco potrebbe chiudere la chiamata.",
      so: "dove c'era «Accetta» non resta nessun tasto.",
      trade: {
        label: "Lo svantaggio:",
        text: "una parte dello schermo resta vuota.",
      },
    },
    {
      title: "Provare con chiamate vere, anche a telefono bloccato",
      problem:
        "Un test simulato non dice se le due persone si sentono, né se il telefono squilla quando l'app è chiusa.",
      so: "un server di prova chiama telefoni veri. Patrol prova l'app aperta e controlla l'audio nei due sensi. Appium comanda il telefono dall'esterno e prova l'app chiusa e lo schermo bloccato.",
      trade: {
        label: "Lo svantaggio:",
        text: "servono telefoni e un server dedicati, e i test sono più lenti. Per questo i casi più insoliti si provano prima sul computer.",
      },
    },
    {
      title: "Le immagini del tutorial nascono dall'app",
      problem: "I disegni del tutorial mostravano ancora la vecchia interfaccia.",
      so: "uno script disegna le schermate con i componenti veri e dati finti.",
      trade: {
        label: "Lo svantaggio:",
        text: "va rilanciato a mano quando cambia l'interfaccia.",
      },
    },
  ],
  also: [
    "Dopo «Accetta» si vede subito che la chiamata si sta collegando.",
    "La guida per gli interpreti usa le stesse immagini generate dall'app.",
    "Alla fine i test chiudono le chiamate di prova rimaste aperte, così non disturbano quelle successive.",
  ],
  stack: en.interpreterApp.stack,
  details: en.interpreterApp.details,
};

export const callRecordings = {
  title: "Ha risposto qualcuno?",
  ctx: "Analisi di registrazioni telefoniche · strumento locale · 2026",
  mock: en.callRecordings.mock,
  summary:
    "Una telefonata registrata può durare ore ed essere quasi tutta menu e «resti in attesa». Questo strumento separa i messaggi registrati da quelle che probabilmente sono persone, e mostra una trascrizione da ascoltare riga per riga.",
  note: "Strumento privato: schermata ridisegnata e semplificata. Codice e dati sono inventati.",
  flow: {
    steps: ["Registrazione", "Suoni e pause", "Ripetizioni", "Trascrizione", "Controllo dei testi"],
    results: ["Linea del tempo", "Testo da ascoltare"],
    text: "Un messaggio registrato suona quasi uguale ogni volta. Una persona no.",
  },
  part: "L'ho progettato e realizzato da solo: l'analisi dell'audio, l'API, la pagina web, i test e la guida.",
  decisions: [
    {
      title: "Cercare le ripetizioni, non il significato",
      problem:
        "Spesso le parole da sole non bastano per distinguere una persona da una macchina, e trascrivere ore di audio è lento.",
      so: "lo strumento confronta prima i suoni. Quello che si sente due o più volte è un messaggio registrato.",
      trade: {
        label: "Lo svantaggio:",
        text: "un messaggio sentito una volta sola sembra una persona. Per questo «dal vivo» è sempre indicato come stima, da riascoltare con un clic.",
      },
    },
    {
      title: "Trascrivere ogni messaggio una volta sola",
      problem: "La trascrizione è la parte lenta, e un centralino può ripetere la stessa frase migliaia di volte.",
      so: "si trascrive una sola copia di ogni messaggio, più tutti i suoni unici. Anche in una registrazione di 24 ore, ogni messaggio si trascrive una volta.",
      trade: {
        label: "Lo svantaggio:",
        text: "una chiamata senza ripetizioni non ci guadagna nulla.",
      },
    },
    {
      title: "Nel dubbio, è una persona",
      problem: "Una segreteria si sente una volta sola, ma le sue parole la tradiscono.",
      so: "un piccolo modello linguistico, facoltativo, legge quei testi. Se non è sicuro deve rispondere «persona», perché scambiare una persona per un messaggio registrato è peggio del contrario.",
      trade: {
        label: "Lo svantaggio:",
        text: "qualche messaggio registrato resta segnato come voce dal vivo.",
      },
    },
    {
      title: "Le registrazioni non escono dal computer",
      problem: "Una telefonata può contenere conversazioni private.",
      so: "trascrizione e modello linguistico girano in locale, senza servizi esterni.",
      trade: {
        label: "Lo svantaggio:",
        text: "i modelli vanno scaricati e la velocità dipende dal computer.",
      },
    },
  ],
  also: [
    "I test usano audio sintetico: nel repository non ci sono telefonate vere.",
    "L'audio si legge a pezzi, quindi anche 24 ore non riempiono la memoria.",
    "Se il modello linguistico si ferma, il report arriva lo stesso, con un avviso.",
  ],
  stack: en.callRecordings.stack,
  details: en.callRecordings.details,
};

const [PYPI, GITHUB, DOCS, API] = en.italianPlaces.actions;
const PACKAGE_LINKS = [PYPI, GITHUB, { ...DOCS, label: "Documentazione" }, { ...API, label: "Prova l'API" }];

export const italianPlaces = {
  title: "Tutti i comuni d'Italia, in\u00a0un\u00a0comando",
  ctx: "Open source · pacchetto Django su PyPI · dal 2023",
  mock: en.italianPlaces.mock,
  summary:
    "Regioni, province e comuni servono in quasi ogni gestionale italiano. Questo pacchetto prende i dati ufficiali ISTAT e li porta in un progetto Django, con ricerca e API già pronte.",
  install: en.italianPlaces.install,
  actions: PACKAGE_LINKS,
  search: {
    label: "Cerca un comune",
    placeholder: "Scrivi un nome",
    clear: "Cancella la ricerca",
    tries: en.italianPlaces.search.tries,
    hint: "Molti nomi fanno capire dove si trova il comune: «ate» è soprattutto in Lombardia. Scegli un punto per vederne il nome.",
    all: "{n} comuni, un punto per ognuno",
    many: "{n} comuni.",
    region: "Regione più presente: {region}, {share}%",
    first: "I primi {rows} di {n}",
    loading: "Sto caricando i comuni…",
    none: "Nessun comune con questo nome.",
    failed: "La mappa non si è caricata. Ricarica la pagina per riprovare.",
    map: "Mappa dell'Italia fatta di un punto per ogni comune. Quelli trovati dalla ricerca sono accesi.",
    source: "I nomi sono quelli del pacchetto. Le posizioni sulla mappa vengono dai confini pubblicati dall'ISTAT (CC BY 4.0) e nel pacchetto non ci sono.",
  },
  runs: "Output vero del comando, abbreviato.",
  api: {
    title: "La stessa ricerca, dall'API",
    text: "Il pacchetto aggiunge anche gli indirizzi web per cercare regioni, province e comuni. Questo cerca «roma».",
    note: "Il primo risultato, con i campi principali.",
  },
  flow: {
    steps: ["File ISTAT", "Comando di import", "Database"],
    results: ["Admin", "API"],
    text: "Un comando scarica l'elenco e lo salva. Lo stesso comando lo aggiorna.",
  },
  usedIn: {
    text: "È in produzione in due applicativi aziendali.",
    apps: [
      { name: "Una piattaforma per servizi di interpretariato", use: "Province e comuni di clienti, interpreti e interventi." },
      { name: "Un gestionale di ordini e spedizioni", use: "Province di ordini e magazzini, e sigle per i corrieri." },
    ],
  },
  part: "L'ho ideato, scritto e pubblicato io, e lo mantengo. Un collega ha aggiunto il filtro dei comuni per provincia.",
  decisions: [
    {
      title: "Un import da ripetere senza paura",
      problem: "I comuni cambiano: si fondono, cambiano nome, provincia o perfino codice, come in Sardegna nel 2026.",
      so: "l'import cerca ogni comune con il codice ISTAT e, se è nuovo, con quello precedente. Aggiorna quelli che ci sono e aggiunge i nuovi. Se qualcosa va storto, non cambia nulla.",
      trade: {
        label: "Lo svantaggio:",
        text: "i comuni e le province soppressi restano nel database, da gestire a mano.",
      },
    },
    {
      title: "Un'API di sola lettura",
      problem: "I dati sono dell'ISTAT, non di chi li usa.",
      so: "l'API permette di cercare e filtrare, non di modificare.",
      trade: {
        label: "Lo svantaggio:",
        text: "per le correzioni si passa dall'admin, e l'import successivo le sovrascrive.",
      },
    },
    {
      title: "Tenere anche la riga originale",
      problem: "Il file ISTAT ha più colonne di quelle che servono di solito.",
      so: "ogni comune conserva la sua riga completa, per esempio con il codice catastale.",
      trade: {
        label: "Lo svantaggio:",
        text: "il database occupa più spazio.",
      },
    },
  ],
  also: [
    "I test girano su Python dalla 3.10 alla 3.14 e Django 4.2, 5.2, 6.0 e 6.1.",
    "La ricerca mette prima i nomi più corti: «roma» trova subito Roma.",
    "L'API pubblica è un secondo progetto open source, con Docker e una pagina per provare ogni richiesta.",
  ],
  stack: en.italianPlaces.stack,
  details: en.italianPlaces.details,
};

// Invented data for the recreated screens. Never copy names from a client.
export const mockPayment = {
  alt: "Schermata ridisegnata della piattaforma: l'anteprima del pagamento di un cliente, con tre incontri inclusi, uno escluso e il totale.",
  nav: ["Home", "Incontri", "Interpreti", "Contratti", "Fatturazione"],
  active: "Fatturazione",
  title: "Anteprima pagamento",
  period: "Ospedale Riverside, 1–31 maggio",
  rows: [
    { day: "4 mag", what: "Arabo, in video", time: "1 h", amount: "40,00 €", included: true },
    { day: "11 mag", what: "Ucraino, di persona", time: "2 h", amount: "90,00 €", included: true },
    { day: "19 mag", what: "Francese, in video", time: "1 h 30", amount: "60,00 €", included: true },
    { day: "27 mag", what: "Mandarino, di persona", time: "1 h", amount: "45,00 €", included: false },
  ],
  totalLabel: "Totale, 3 incontri su 4",
  total: "190,00 €",
};

export const mockCorrection = {
  alt: "Schermata ridisegnata della piattaforma: una nuova correzione per un sensore, con valori originali e corretti affiancati e tre modi di gestire le correzioni successive.",
  nav: ["Strutture", "Sensori", "Grafici", "Correzioni"],
  active: "Correzioni",
  title: "Nuova correzione",
  subtitle: "Sensore A, −0,40 mm/m dal 15 maggio",
  columns: ["Lettura", "Originale", "Corretta"],
  rows: [
    { day: "13 mag", original: "0,52", corrected: "0,52" },
    { day: "14 mag", original: "0,49", corrected: "0,49" },
    { day: "15 mag", original: "0,91", corrected: "0,51" },
    { day: "16 mag", original: "0,93", corrected: "0,53" },
  ],
  question: "Correzioni successive",
  options: ["Sostituiscile", "Fermati alla prossima", "Aggiungi il valore a ciascuna"],
  selected: "Fermati alla prossima",
};

export const mockRecording = {
  alt: "Report di una chiamata, ridisegnato: una linea del tempo in cui una voce dal vivo spicca tra i messaggi registrati e, sotto, la trascrizione.",
  title: "Dalle 2:10 solo messaggi registrati",
  file: "chiamata.wav · 8:00",
  legend: ["Messaggio registrato", "Voce dal vivo (stima)"],
  rows: [
    { time: "0:00", kind: "Registrato ×12", text: "Tutte le linee sono occupate. Resti in attesa." },
    { time: "2:04", kind: "Dal vivo", text: "Pronto? C'è qualcuno?", live: true },
    { time: "2:10", kind: "Registrato ×35", text: "Per gli orari prema 1. Per l'indirizzo prema 2." },
  ],
};

export const realScreens = {
  note: "Schermata vera; codice e dati sono inventati. © Spinforward",
  noteStudy: "Schermata vera, con dati inventati. © Spinforward",
  rights: "Le schermate dei prodotti sono di Spinforward o dei suoi clienti. La licenza MIT di questo sito non le comprende.",
  assignments: {
    main: "Gli incontri di oggi: orario, ente, lingua e stato",
    second: "La lista degli incontri, con cliente, lingua e interprete",
  },
  phones: {
    main: "La home dell'app e una chiamata in arrivo per la lingua araba",
    second: "Lo storico delle chiamate e una chiamata in corso",
  },
  chart: {
    main: "L'inclinazione di una pila nel tempo, con un picco l'8 dicembre",
    second: "La tabella con le letture di ogni sensore",
  },
};

export const toolbox = [
  { h: "Backend", items: en.toolbox[0].items },
  { h: "Dati", items: en.toolbox[1].items },
  { h: "Web e mobile", items: en.toolbox[2].items },
  { h: "Test e rilascio", items: en.toolbox[3].items },
];

export const openSource = [
  {
    ...en.openSource[0],
    tagline: "App Django · pubblicata su PyPI · BSD",
    text: "I dati ufficiali ISTAT di regioni, province e comuni italiani, come modelli Django con admin e API. Un comando li importa e li tiene aggiornati. È in produzione in due applicativi aziendali.",
    actions: PACKAGE_LINKS,
  },
];

export const contacts = en.contacts;
