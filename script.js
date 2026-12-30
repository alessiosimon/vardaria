// =======================================
// 1. CONFIGURAZIONE E VARIABILI GLOBALI
// =======================================
const citta = {
// Emilia-Romagna
 bologna: { lat: 44.49, lon: 11.34, regione: "Emilia-Romagna" },
 
 cesena: { lat: 44.14, lon: 12.24, regione: "Emilia-Romagna" },
 
 ferrara: { lat: 44.84, lon: 11.62, regione: "Emilia-Romagna" },
 
 "forlì": { lat: 44.22, lon: 12.04, regione: "Emilia-Romagna" },
 
 modena: { lat: 44.65, lon: 10.92, regione: "Emilia-Romagna" },
 
 parma: { lat: 44.80, lon: 10.33, regione: "Emilia-Romagna" },
 
 piacenza: { lat: 45.05, lon: 9.69, regione: "Emilia-Romagna" },
 
 ravenna: { lat: 44.42, lon: 12.20, regione: "Emilia-Romagna" },
 
 "reggio emilia": { lat: 44.70, lon: 10.63, regione: "Emilia-Romagna" },
 
 rimini: { lat: 44.06, lon: 12.57, regione: "Emilia-Romagna" },
 
 // Friuli-Venezia Giulia
 pordenone: { lat: 45.96, lon: 12.66, regione: "Friuli-Venezia Giulia" },
 udine: { lat: 46.07, lon: 13.24, regione: "Friuli-Venezia Giulia" },

 // Lombardia
 bergamo: { lat: 45.69, lon: 9.67, regione: "Lombardia" },
 
 brescia: { lat: 45.54, lon: 10.21, regione: "Lombardia" },
 
 como: { lat: 45.81, lon: 9.08, regione: "Lombardia" },
 
 cremona: { lat: 45.13, lon: 10.02, regione: "Lombardia" },
 
 lodi: { lat: 45.31, lon: 9.50, regione: "Lombardia" },
 
 mantova: { lat: 45.16, lon: 10.79, regione: "Lombardia" },
 
 milano: { lat: 45.46, lon: 9.19, regione: "Lombardia" },
 
 monza: { lat: 45.58, lon: 9.27, regione: "Lombardia" },
 
 pavia: { lat: 45.18, lon: 9.15, regione: "Lombardia" },
 
 varese: { lat: 45.82, lon: 8.82, regione: "Lombardia" },
 
 // Piemonte
 alessandria: { lat: 44.91, lon: 8.62, regione: "Piemonte" },
 
 asti: { lat: 44.90, lon: 8.21, regione: "Piemonte" },
 
 cuneo: { lat: 44.39, lon: 7.55, regione: "Piemonte" },
 
 novara: { lat: 45.45, lon: 8.62, regione: "Piemonte" },
 
 torino: { lat: 45.07, lon: 7.68, regione: "Piemonte" },
 
 vercelli: { lat: 45.33, lon: 8.42, regione: "Piemonte" },
 
 // Veneto
 padova: { lat: 45.41, lon: 11.88, regione: "Veneto" },
 
 rovigo: { lat: 45.07, lon: 11.79, regione: "Veneto" },
 
 treviso: { lat: 45.67, lon: 12.24, regione: "Veneto" },
 
 venezia: { lat: 45.44, lon: 12.32, regione: "Veneto" },
 
 verona: { lat: 45.44, lon: 10.99, regione: "Veneto" },
 
 vicenza: { lat: 45.55, lon: 11.55, regione: "Veneto" }
}


const inquinanti = {
 pm2_5: {
  nome: "PM2.5",
  soglie: [10, 25, 50]
 },
 
 pm10: {
 nome: "PM10",
 soglie: [20, 40, 50]
 },
 
 ozone: {
 nome: "Ozono",
 soglie: [50, 100, 130]
 },
 
 nitrogen_dioxide: {
 nome: "NO₂",
 soglie: [40, 90, 120]
 }
}

let inquinanteCorrente = "pm2_5";
let boxSceltaInq = document.getElementById("scelta-inquinante");
let boxLegenda = document.getElementById("legenda");

let giornoScelto = 0; // 0 Oggi, 1 Domani
let cittaCorrente = "venezia";
let datiScaricati = null;

// Riferimenti schermata lista
let vistaLista = document.getElementById("vista-lista");
let barraRicerca = document.getElementById("barra-ricerca");
let btnPulisciRicerca = document.getElementById("btn-pulisci-ricerca");
let boxListaCitta = document.getElementById("lista-citta");
let boxFiltri = document.getElementById("filtri-citta");
let filtroAttivo = "alfabetico";
let btnPreferita = document.getElementById("btn-preferita");
let cittaPreferite = JSON.parse(localStorage.getItem("cittaPreferite")) || [];

// Riferimenti schermata dettaglio
let vistaDettaglio = document.getElementById("vista-dettaglio");
let btnIndietro = document.getElementById("btn-indietro");
let headerCitta = document.getElementById("header-citta");
let titoloCitta = document.getElementById("titolo-citta");
let boxData = document.getElementById("data-giorno");
let titoloAria = document.getElementById("titolo-aria");
let boxNumeroPrincipale = document.getElementById("numero-principale");
let boxLabelPrincipale = document.getElementById("label-principale");
let risultato = document.getElementById("risultato");
let boxSport = document.getElementById("box-sport");
let boxGrafico = document.getElementById("grafico");
let boxDettaglio = document.getElementById("dettaglio-ora");
let btnOggi = document.getElementById("btn-oggi");
let btnDomani = document.getElementById("btn-domani");

let boxCaricamento = document.getElementById("caricamento");


// =======================================
// 2. FUNZIONE PRINCIPALE: SCARICA E MOSTRA DATI
// =======================================


// Funzione che disegna lista
function mostraListaCitta(filtroTesto) {
 let testoPulito = filtroTesto.toLowerCase().trim();
 let elencoNomi = Object.keys(citta).sort(); // Sempre in ordine alfabetico
 
 let htmlPreferite = "";
 let htmlAltre = "";
 let htmlTotale = "";
 let contatore = 0;
 
 if (filtroAttivo === "regione") {
  // Ragruppiamo le città per regione in un oggetto temporaneo
  let gruppi = {};
  
  for (let chiave of elencoNomi) {
   let reg = citta[chiave].regione;
   let corrispondeRicerca = chiave.includes(testoPulito) || reg.toLowerCase().includes(testoPulito);
   
   if (corrispondeRicerca) {
    if (!gruppi[reg]) {
     gruppi[reg] = [];
    }
    gruppi[reg].push(chiave);
   }
  }
  
  // Ordiniamo nomi delle regioni in ordine alfabetico
  let regioniOrdinate = Object.keys(gruppi).sort();
  for (let reg of regioniOrdinate) {
   htmlTotale += `<h4 class="titolo-regione">${reg}</h4>`;
   for (let chiave of gruppi[reg]) {
	contatore++;
    let isPreferita = cittaPreferite.includes(chiave);
    let stellina = isPreferita ? `<span class="badge-preferita"><i class="fa-solid fa-star"></i></span>` : "";
    
    htmlTotale += `
   <div class="card-citta" data-citta="${chiave}">
   <div>
   <div class="nome-citta">${chiave}</div>
   <div class="regione-citta">${reg}</div>
   </div>
   <div class="azioni-card">
   ${stellina}
   <span><i class="fa-solid fa-chevron-right"></i></span>
   </div>
   </div>
   `;
   }
  }
 } else {
  for (let chiave of elencoNomi) {
 let corrispondeRicerca = chiave.includes(testoPulito) || citta[chiave].regione.toLowerCase().includes(testoPulito);
 let isPreferita = cittaPreferite.includes(chiave);
 
 if (filtroAttivo === "preferite" && !isPreferita) {
  continue;
 }
 
 if (corrispondeRicerca) {
   contatore++;
   let stellina = isPreferita ? `<span class="badge-preferita"><i class="fa-solid fa-star"></i></span>` : "";
   
   
   let cardHtml = `
   <div class="card-citta" data-citta="${chiave}">
   <div>
   <div class="nome-citta">${chiave}</div>
   <div class="regione-citta">${citta[chiave].regione}</div>
   </div>
   <div class="azioni-card">
   ${stellina}
   <span><i class="fa-solid fa-chevron-right"></i></span>
   </div>
   </div>
   `;
   
   if (isPreferita) {
    htmlPreferite += cardHtml;
   } else {
    htmlAltre += cardHtml;
   }
 }
}

htmlTotale = htmlPreferite + htmlAltre;
}

 // Messaggi personalizzati se la lista risulta vuota
 if (htmlTotale  === "") {
  if (filtroAttivo === "preferite" && testoPulito === "") {
  htmlTotale = `<p class="regione-citta">Non hai ancora salvato città preferite. Tocca la stellina dentro una città per aggiungerla!</p>`;
  } else {
   htmlTotale = `<p class="regione-citta">Nessuna città trovata.</p>`;
  }
 }
 
 boxListaCitta.innerHTML = htmlTotale;
 
 const boxContatore = document.getElementById("contatore-citta");
 if (boxContatore) {
	boxContatore.textContent = contatore === 1 ? "1 città" : `${contatore} città`;
 }
}

async function caricaDati(lat, lon) {
 // 1. Prepara lo stato di caricamento prima della chiamata
 datiScaricati = null;
 boxCaricamento.classList.remove("nascosto");
 vistaDettaglio.classList.remove("errore-attivo");
 headerCitta.className = "header-citta";
 
 boxData.textContent = "Caricamento...";
 boxNumeroPrincipale.textContent = "--";
 boxLabelPrincipale.textContent = "Caricamento...";
 
 risultato.innerHTML = "";
 boxSport.innerHTML = "";
 boxGrafico.innerHTML = "";
 boxDettaglio.innerHTML = "";
 
 try {
 // 2. Scarica i dati da Internet
 let indirizzo = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&hourly=pm2_5,pm10,ozone,nitrogen_dioxide&forecast_days=2`;
 let risposta = await fetch(indirizzo);
 
 if (!risposta.ok)  {
  throw new Error("Errore server: " + risposta.status);
 }
 
 datiScaricati = await risposta.json();
 // 3. Nasconde lo spinner e disegna i nuovi dati
 boxCaricamento.classList.add("nascosto");
 mostraDettagli();
 } catch(errore) {
  boxCaricamento.classList.add("nascosto");
  vistaDettaglio.classList.add("errore-attivo");
  boxLabelPrincipale.textContent = !navigator.onLine ? "Offline" : "Non disponibile";
  
  if (!navigator.onLine) {
  risultato.innerHTML = `
  <div class="avviso-stato">
  <i class="fa-solid fa-wifi"></i>
  <strong>Nessuna connessione</strong>
  <p>Controlla la tua rete internet e riprova.</p>
  </div>
  `;
  } else {
   risultato.innerHTML = `
  <div class="avviso-stato">
  <i class="fa-solid fa-cloud-arrow-down"></i>
  <strong>Servizio non disponibile</strong>
  <p>Non riusciamo a recuperare i dati di Open Meteo in questo momento. Riprova tra poco.</p>
  </div>
  `;
  }
 }
}


function calcolaMediaGiorno(valori, inizio, fine) {
 let somma = 0;
 let oreValide = 0;
 for (let i = inizio; i < fine; i++) {
  if (valori[i] !== null && valori[i] !== undefined) {
   somma += valori[i];
   oreValide++;
  }
 }
 
 return oreValide > 0 ? somma / oreValide : 0;
}


function animaNumero(elemento, valoreFinale) {
 let durata = 600; // ms
 let inizio = null;
 
 function passo(tempoAttuale) {
  if (!inizio) inizio = tempoAttuale;
  let progresso = Math.min((tempoAttuale - inizio) / durata, 1);
  
  // Effetto ease-out
  let progressoMorbido = 1 - Math.pow(1 - progresso, 3);
  let numeroCorrente = valoreFinale * progressoMorbido;
  
  elemento.textContent = numeroCorrente.toFixed(1);
  
  if (progresso < 1) {
   requestAnimationFrame(passo);
  }
 }
 
 requestAnimationFrame(passo);
}

function mostraDettagli(deveAnimare = true) {
 
 
 if(!datiScaricati) return;
 
 let ore = datiScaricati.hourly.time;
 
 let valoriGrafico = datiScaricati.hourly[inquinanteCorrente];
 let soglieAttuali = inquinanti[inquinanteCorrente].soglie;
 
 // Calcola l'intervallo di indici
  let inizio = giornoScelto * 24;
  let fine = inizio + 24;
  
  let oraAttuale = new Date().getHours();
  let oraPartenza = 6;
  if (giornoScelto === 0 && oraAttuale > 6) {
   oraPartenza = oraAttuale;
  }
  
  
  
   // --- E. Costruzione del grafico a barre orario ---
 let piccoGrafico = 0;
 for (let i = inizio; i < fine; i++) {
  if (valoriGrafico[i] > piccoGrafico) {
   piccoGrafico = valoriGrafico[i];
  }
 }
 
 if (piccoGrafico === 0) {
  vistaDettaglio.classList.add("errore-attivo");
  headerCitta.className = "header-citta";
  boxData.textContent = "";
  boxNumeroPrincipale.textContent = "--";
  boxLabelPrincipale.textContent = "Dati in aggiornamento";
  risultato.innerHTML = `
  <div class="avviso-stato">
  <i class="fa-solid fa-clock"></i>
  <strong>Dati in aggiornamento</strong>
  <p>Le previsioni per questa città non sono momentaneamente disponibili. Riprova più tardi.</p>
  </div>`;
  boxGrafico.innerHTML = "";
  boxSport.innerHTML = "";
  return;
 }
 
 // --- A. Calcolo medie giornaliere per tutti e quattro gli inquinanti ---
 let medieInquinanti = [
  {
   nome: "PM2.5",
   media: calcolaMediaGiorno(datiScaricati.hourly.pm2_5, inizio, fine),
   soglie: inquinanti.pm2_5.soglie
  },
  {
   nome: "PM10",
   media: calcolaMediaGiorno(datiScaricati.hourly.pm10, inizio, fine),
   soglie: inquinanti.pm10.soglie
  },
  {
   nome: "Ozono",
   media: calcolaMediaGiorno(datiScaricati.hourly.ozone, inizio, fine),
   soglie: inquinanti.ozone.soglie
  },
  {
   nome: "NO₂",
   media: calcolaMediaGiorno(datiScaricati.hourly.nitrogen_dioxide, inizio, fine),
   soglie: inquinanti.nitrogen_dioxide.soglie
  }
 ];
 
 // --- C. Troviamo il livello peggiore ---
 let livelli = [
  {
   giudizio: "Buona",
   classe: "buona",
   icona: "fa-leaf"
  },
  {
   giudizio: "Discreta",
   classe: "discreta",
   icona: "fa-cloud-sun"
  },
  {
   giudizio: "Scarsa",
   classe: "scarsa",
   icona: "fa-triangle-exclamation"
  },
  {
   giudizio: "Pessima",
   classe: "pessima",
   icona: "fa-mask-face"
  },
 ];
 
 let livelloPeggiore = 0;
 let rapportoPeggiore = 0;
 let inquinanteResponsabile = medieInquinanti[0];
 
 for (let item of medieInquinanti) {
  let liv = 0;
  if (item.media >= item.soglie[2]) liv = 3;
  else if (item.media >= item.soglie[1]) liv = 2;
  else if (item.media >= item.soglie[0]) liv = 1;
  
  // Calcola quanto è "alto" rispetto alla propria soglia Pessima
  let rapporto = item.media / item.soglie[2];
  
  if (liv > livelloPeggiore || (liv === livelloPeggiore && rapporto > rapportoPeggiore)) {
   livelloPeggiore = liv;
   rapportoPeggiore = rapporto;
   inquinanteResponsabile = item;
  }
 }
 
 let statoFinale = livelli[livelloPeggiore];
 headerCitta.className = "header-citta " + statoFinale.classe;
 let dataVisualizzata = new Date();
 dataVisualizzata.setDate(dataVisualizzata.getDate() + giornoScelto);
 boxData.textContent = dataVisualizzata.toLocaleDateString("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric"
 });
 titoloAria.textContent = (giornoScelto === 0) ? "Com'è l'aria oggi?" : "Come sarà l'aria domani?";
 if (deveAnimare) {
  animaNumero(boxNumeroPrincipale, inquinanteResponsabile.media);
 } else {
  boxNumeroPrincipale.textContent = inquinanteResponsabile.media.toFixed(1);
 }
 boxLabelPrincipale.textContent = `${statoFinale.giudizio} • ${inquinanteResponsabile.nome} µg/m³`;
 
 
 // --- D. Stampa del box riepilogativo ---
 
 let htmlCardMedie = `
 <div class="griglia-medie">
 `;
 
 for (let item of medieInquinanti) {
  let classeItem = "buona";
  if (item.media >= item.soglie[2]) classeItem = "pessima";
  else if (item.media >= item.soglie[1]) classeItem = "scarsa";
  else if (item.media >= item.soglie[0]) classeItem = "discreta";
  
  htmlCardMedie += `
  <div class="card-media">
  <div class="card-media-top">
  <span class="pallino ${classeItem}"></span>
  <span class="card-media-nome">${item.nome}</span>
  </div>
  <div class="card-media-valore">${item.media.toFixed(1)} <span>µg/m³</span></div>
  </div>
  `;
 }
 
 htmlCardMedie += `</div>`;
 risultato.innerHTML = htmlCardMedie;
 
 let htmlGrafico = "";
 
 for (let i = inizio; i < fine; i++) {
 
 // Altezza proporzionale al valore massimo della giornata (tetto fisso a 160px)
 let altezza = piccoGrafico > 0 ? (valoriGrafico[i] / piccoGrafico) * 160 : 0;
 
 // Evidenzia solo l'ora corrente se stiamo guardando Oggi
 let classeAttuale = (giornoScelto === 0 && i === oraAttuale) ? "attuale" : "";
 
 // Colore della singola barra in base alle soglie
 let coloreBarra = "";
 if (valoriGrafico[i] < soglieAttuali[0]) {
 coloreBarra = "buona";
 } else if (valoriGrafico[i] < soglieAttuali[1]) {
 coloreBarra = "discreta";
 } else if (valoriGrafico[i] < soglieAttuali[2]) {
 coloreBarra = "scarsa";
 } else {
 coloreBarra = "pessima";
 }
 
 let oraSingola = ore[i].split("T")[1];
 let valoreSingolo = valoriGrafico[i];
 
 htmlGrafico += `
  <div class="barra ${coloreBarra} ${classeAttuale}" style="height: ${altezza}px;"
  data-ora="${oraSingola}"
  data-valore="${valoreSingolo}"
  ></div>
  `;
}

boxGrafico.innerHTML = htmlGrafico;

let nomeInqAttuale = inquinanti[inquinanteCorrente].nome;
if (giornoScelto === 0) {
 let oraFormattata = ore[oraAttuale].split("T")[1];
 let valoreAttuale = valoriGrafico[oraAttuale];
 boxDettaglio.innerHTML = `Adesso <strong>${oraFormattata}</strong>: ${nomeInqAttuale} a <strong>${valoreAttuale} µg/m³</strong>`;
} else {
 boxDettaglio.innerHTML = `Tocca una barra per vedere l'ora e il valore ${nomeInqAttuale}`;
}

// Aggiorna i numeri della legenda in base all'inquinante scelto
boxLegenda.innerHTML = `
<div class="voce-legenda"><span class="pallino buona"></span> Buona (&lt; ${soglieAttuali[0]})</div>
<div class="voce-legenda"><span class="pallino discreta"></span> Discreta (${soglieAttuali[0]} - ${soglieAttuali[1]})</div>
<div class="voce-legenda"><span class="pallino scarsa"></span> Scarsa (${soglieAttuali[1]} - ${soglieAttuali[2]})</div>
<div class="voce-legenda"><span class="pallino pessima"></span> Pessima (${soglieAttuali[2]}+)</div>
`;


// --- F. Costruzione della Card ---
let oraMiglioreSport = "";
// Partiamo da un numero alto così il primo valore reale lo batte
let livelloMiglioreSport = 99;
// Serve per scegliere l'ora più pulita a parità di livello
let valorePeggioreSport = 9999;
let valoriOraMigliore = null;

for (let i = inizio + oraPartenza; i <= inizio + 22; i++) {
 let pm25Ora = datiScaricati.hourly.pm2_5[i];
 let pm10Ora = datiScaricati.hourly.pm10[i];
 let ozonoOra = datiScaricati.hourly.ozone[i];
 let no2Ora = datiScaricati.hourly.nitrogen_dioxide[i];
 
 // Se manca anche solo un dato in quest'ora, la saltiamo
 if (pm25Ora === null || pm10Ora === null || ozonoOra === null || no2Ora === null) {
  continue;
 }
 
 // Calcoliamo il livello di rischio (0 - 3) di quest'ora guardando tutti e 4 gli inquinanti
 let listaOra = [
  {
   val: pm25Ora,
   soglie: inquinanti.pm2_5.soglie
  },
  {
   val: pm10Ora,
   soglie: inquinanti.pm10.soglie
  },
  {
   val: ozonoOra,
   soglie: inquinanti.ozone.soglie
  },
  {
   val: no2Ora,
   soglie: inquinanti.nitrogen_dioxide.soglie
  }
 ];
 
 let livelloOra = 0;
 for (let elemento of listaOra) {
  let liv = 0;
  if (elemento.val >= elemento.soglie[2]) liv = 3;
  else if (elemento.val >= elemento.soglie[1]) liv = 2;
  else if (elemento.val >= elemento.soglie[0]) liv = 1;
  
  if (liv > livelloOra) livelloOra = liv;
 }
 
 // È l'ora migliore trovata finora?
 // Vince se ha un livello di rischio più basso, oppure (a partità di livello) un PM2.5 più basso
 if (livelloOra < livelloMiglioreSport || (livelloOra === livelloMiglioreSport && pm25Ora < valorePeggioreSport)) {
  livelloMiglioreSport = livelloOra;
  valorePeggioreSport = pm25Ora;
  oraMiglioreSport = ore[i];
  valoriOraMigliore = {
   pm25: pm25Ora,
   pm10: pm10Ora,
   ozono: ozonoOra,
   no2: no2Ora
  };
 }
}

// Helper rapido per il pallino di ogni singolo inquinante all'ora migliore
function classePallino(valore, soglie) {
 if (valore >= soglie[2]) return "pessima";
 if (valore >= soglie[1]) return "scarsa";
 if (valore >= soglie[0]) return "discreta";
return "buona";
}


if (oraMiglioreSport === "") {
 boxSport.innerHTML = `
<div class="sport-header">
<div class="sport-titolo">
<i class="fa-solid fa-clock"></i> Fascia terminata
</div>
</div>
<p class="sport-consiglio">Per oggi la fascia consigliata (06:00 - 22:00) è conclusa. Dai un'occhiata alle previsioni di domani!</p>
 `;
} else {
 let oraPulita = oraMiglioreSport.split("T")[1];
 let statoOutdoor = "";
 let classeOutdoor = "";
 let statoIndoor = "";
 let classeIndoor = "";
 let consiglioGenerale = "";
 
 if (livelloMiglioreSport === 0) {
  statoOutdoor = "Consigliato";
  classeOutdoor = "buona";
  statoIndoor = "Indifferente";
  classeIndoor = "neutro";
  consiglioGenerale = "Ottima per qualsiasi attività all'aperto, anche ad alta intensità.";
 } else if (livelloMiglioreSport === 1) {
  statoOutdoor = "Con moderazione";
classeOutdoor = "discreta";
statoIndoor = "Alternativa ok";
classeIndoor = "neutro";
consiglioGenerale = "Ok per attività moderate; se puoi, evita sforzi massimali vicino al traffico.";
 } else if (livelloMiglioreSport === 2) {
  statoOutdoor = "Sconsigliato";
classeOutdoor = "scarsa";
statoIndoor = "Consigliato";
classeIndoor = "buona";
consiglioGenerale = "Con lo sforzo si inala molta più aria: meglio ridurre durata e intensità.";
 } else {
  statoOutdoor = "Evitare";
classeOutdoor = "pessima";
statoIndoor = "Consigliato";
classeIndoor = "buona";
consiglioGenerale = "Elevato carico respiratorio: rimanda l'attività intensa all'aperto.";
 }
 
 boxSport.innerHTML = `
<div class="sport-header">
<div>
<div class="sport-label">Ora migliore</div>
<div class="sport-ora">${oraPulita}</div>
</div>
<span class="sport-badge-info">4 inquinanti</span>
</div>

<div class="sport-valori">
<div class="valore-mini">
<span class="pallino ${classePallino(valoriOraMigliore.pm25, inquinanti.pm2_5.soglie)}"></span>
<span class="valore-nome">PM2.5</span>
<strong>${valoriOraMigliore.pm25}</strong>
</div>

<div class="valore-mini">
<span class="pallino ${classePallino(valoriOraMigliore.pm10, inquinanti.pm10.soglie)}"></span>
<span class="valore-nome">PM10</span>
<strong>${valoriOraMigliore.pm10}</strong>
</div>

<div class="valore-mini">
<span class="pallino ${classePallino(valoriOraMigliore.ozono, inquinanti.ozone.soglie)}"></span>
<span class="valore-nome">Ozono</span>
<strong>${valoriOraMigliore.ozono}</strong>
</div>

<div class="valore-mini">
<span class="pallino ${classePallino(valoriOraMigliore.no2, inquinanti.nitrogen_dioxide.soglie)}"></span>
<span class="valore-nome">NO₂</span>
<strong>${valoriOraMigliore.no2}</strong>
</div>
</div>

<div class="sport-griglia">
<div class="sport-box">
<div class="sport-box-top">
<i class="fa-solid fa-person-running"></i>
<span>All'aperto</span>
</div>
<div class="sport-stato ${classeOutdoor}">${statoOutdoor}</div>
</div>

<div class="sport-box">
<div class="sport-box-top">
<i class="fa-solid fa-dumbbell"></i>
<span>Al chiuso</span>
</div>
<div class="sport-stato ${classeIndoor}">${statoIndoor}</div>
</div>
</div>

<p class="sport-consiglio">${consiglioGenerale}</p>
 `;
}





}

// =======================================
// 3. EVENTI INTERATTIVI (MENU, PULSANTI, GRAFICO)
// =======================================

 // Filtro in tempo reale barra di ricerca
 barraRicerca.addEventListener("input", function() {
  mostraListaCitta(barraRicerca.value);
  
  if (btnPulisciRicerca)
  
  btnPulisciRicerca.classList.toggle("nascosto", barraRicerca.value.trim() === "");
 });
 
 // Click sylla X per svuotare la ricerca
 if (btnPulisciRicerca) {
	btnPulisciRicerca.addEventListener("click", function() {
		barraRicerca.value = "";
		btnPulisciRicerca.classList.add("nascosto");
		mostraListaCitta("");
		// Riporta subito il cursore nella barra
		barraRicerca.focus();
	});
 }
 
 // Click sui pulsanti di filtro
 boxFiltri.addEventListener("click", function(evento) {
  let bottone = evento.target.closest(".btn-filtro");
  
  if (bottone) {
   let precedente = boxFiltri.querySelector(".btn-filtro.attivo");
   
   if (precedente) {
    precedente.classList.remove("attivo");
   }
   bottone.classList.add("attivo");
   
   filtroAttivo = bottone.dataset.filtro;
   mostraListaCitta(barraRicerca.value);
  }
 });
 
 // Click su una città nella lista
 boxListaCitta.addEventListener("click", function(evento){
  let card = evento.target.closest(".card-citta");
  if (card) {
   cittaCorrente = card.dataset.citta;
   titoloCitta.textContent = cittaCorrente.charAt(0).toUpperCase() + cittaCorrente.slice(1);
   btnPreferita.innerHTML = cittaPreferite.includes(cittaCorrente)
   ? `<i class="fa-solid fa-star"></i>`
   : `<i class="fa-regular fa-star"></i>`;
   
   // Resetta su Oggi quando apri una nuova città
   giornoScelto = 0;
   btnOggi.classList.add("attivo");
   btnDomani.classList.remove("attivo");
   
   vistaLista.classList.add("nascosto");
   vistaDettaglio.classList.remove("nascosto");
   
   // La pagina salta istantaneamente in cima
   window.scrollTo(0, 0);
   
   let datiCitta = citta[cittaCorrente];
   caricaDati(datiCitta.lat, datiCitta.lon);
  }
 });
 
 // Click sulla stellina
 btnPreferita.addEventListener("click", function() {
  if (cittaPreferite.includes(cittaCorrente)) {
   // La toglie dalla lista delle preferite
   cittaPreferite = cittaPreferite.filter(function(nome) {
    return nome !== cittaCorrente;
   });
   btnPreferita.innerHTML = `<i class="fa-regular fa-star"></i>`;
  } else {
   // La aggiunge alla lista delle preferite
   cittaPreferite.push(cittaCorrente);
   btnPreferita.innerHTML = `<i class="fa-solid fa-star"></i>`;
  }
  
  localStorage.setItem("cittaPreferite", JSON.stringify(cittaPreferite));
 });
 
 // Click su "← Tutte le città"
 btnIndietro.addEventListener("click", function() {
  vistaDettaglio.classList.add("nascosto");
  vistaLista.classList.remove("nascosto");
  mostraListaCitta(barraRicerca.value);
 });
 
 // Pulsanti Oggi / Domani
 btnOggi.addEventListener("click", function() {
 giornoScelto = 0;
 btnOggi.classList.add("attivo");
 btnDomani.classList.remove("attivo");

 mostraDettagli();
});

 btnDomani.addEventListener("click", function() {
 giornoScelto = 1;
 btnDomani.classList.add("attivo");
 btnOggi.classList.remove("attivo");
  
 mostraDettagli();
});

// Cambio inquinante nel grafico
boxSceltaInq.addEventListener("click", function(evento) {
 let bottone = evento.target.closest(".btn-inq");
 
 if (bottone) {
  // Sposta la classe "attivo" sul bottone cliccato
  let precedente = boxSceltaInq.querySelector(".btn-inq.attivo");
  if (precedente) {
   precedente.classList.remove("attivo");
  }
  bottone.classList.add("attivo");
  
  inquinanteCorrente = bottone.dataset.tipo;
  
  mostraDettagli(false);
 }
});
 
 // Tocco su una singola barra del grafico (Tooltip)
 boxGrafico.addEventListener("click", function(evento) {
 if (evento.target.classList.contains("barra")) {
  let barraPrecedente = boxGrafico.querySelector(".barra.selezionata");
if (barraPrecedente) {
 barraPrecedente.classList.remove("selezionata");
}
evento.target.classList.add("selezionata");

  let oraToccata = evento.target.dataset.ora;
  let valoreToccato = evento.target.dataset.valore;
  
  let nomeInq = inquinanti[inquinanteCorrente].nome;
  boxDettaglio.innerHTML = `Ore <strong>${oraToccata}</strong>: ${nomeInq} a <strong>${valoreToccato} µg/m³</strong>`;
 }
});

// =======================================
// GESTIONE DARK MODE
// =======================================
const btnTema = document.getElementById("btn-tema");
const metaThemeColor = document.getElementById("meta-theme-color");
const temaSalvato = localStorage.getItem("tema");

function applicaTema(isDark) {
 document.body.classList.toggle("dark", isDark);
 btnTema.innerHTML = isDark ? `<i class="fa-solid fa-sun"></i>` : `<i class="fa-solid fa-moon"></i>`;
 
 if (metaThemeColor) {
	 metaThemeColor.setAttribute("content", isDark ? "#0f1115" : "#f8fafc");
 }
}

const preferisceDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
applicaTema(temaSalvato ? temaSalvato === "dark" : preferisceDark);

btnTema.addEventListener("click", function() {
 const isDarkOra = !document.body.classList.contains("dark");
 applicaTema(isDarkOra);
 localStorage.setItem("tema", isDarkOra ? "dark" : "light");
});


// =======================================
// CONDIVISIONE PWA
// =======================================
const btnCondividi = document.getElementById("btn-condividi");

if (btnCondividi) {
	btnCondividi.addEventListener("click", async function() {
		const datiCondivisione = {
			title: "Vardaria - Qualità dell'aria",
			text: "Hey, ti andrebbe di monitorare la qualità dell'aria in Pianura Padana assieme a me?",
			url: window.location.origin + window.location.pathname
		};
		
		const urlValido = window.location.protocol === "https:";
		
		if (navigator.share && urlValido) {
			try {
				await navigator.share(datiCondivisione);
			} catch (errore) {
				// L'utente ha semplicemente chiuso il menu di condivisione
			}
		} else if (navigator.clipboard) {
			await navigator.clipboard.writeText(`${datiCondivisione.text} ${datiCondivisione.url}`);
			
			const iconaOriginale = btnCondividi.innerHTML;
			btnCondividi.innerHTML = `<i class="fa-solid fa-check"></i>`;
			const toast = document.getElementById("toast-notifica");
			if (toast) toast.classList.remove("nascosto");
			
			setTimeout(() => {
				btnCondividi.innerHTML = iconaOriginale;
				if (toast) toast.classList.add("nascosto");
			}, 2000);
			
		}
		});
	}

// =======================================
// 4. AVVIO INIZIALE DELL'APP
// =======================================
 mostraListaCitta("");