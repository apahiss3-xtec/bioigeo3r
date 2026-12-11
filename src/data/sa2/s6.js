// 30/11/2026: S6 redissenyada. Abans eren 4 apartats (estacions, nervi/hormona,
// excretor, homeòstasi) i no hi cabia. Ara només 3, centrats en el sistema
// nerviós i pensats per a l'informe de la S7: (1) el mapa SNC/SNP, (2) el
// circuit d'una ordre (3 estacions; E1 sense docent) i (3) accelerador i fre
// (simpàtic/parasimpàtic, app_sna). L'excretor passa a la lectura del dossier
// de deures (dossier_informe_s7, apartat 5).
export const sa2s6 = {
  id: "s6", saId: "sa2",
  title: "Qui dona les ordres?",
  sessionNumber: 6, biome: "sa2", duration: "2h",
  guiaPerApartats: true,
  engageImage: "/images/sa2-s6-neuronal.jpg",
  flippedReading: "Les dues vies de control del cos: els nervis (elèctrics, mil·lisegons) i les hormones (per la sang, minuts). Idea clau: una via és ràpida i breu; l'altra, lenta i duradora.",

  engageChallenge: "Un minut abans de la sortida, la Mercè encara no corre i la seva FC ja és de 90 bat/min (en repòs en té 65). Ningú li ha dit conscientment al cor que bategui més ràpid. Qui ha donat l'ordre? (És una pregunta oberta: la resoldràs a l'apartat 3.)",
  engageQuestion: "Toques una olla calenta i retires la mà. Primer retires la mà o primer notes que crema? Qui ha donat l'ordre de retirar-la?",

  // Han de coincidir amb els OA impresos a la fitxa (SA2-cos-huma/S6-neuronal-excretor/build_fitxes_s6_v3.py → OA).
  // 30/11/2026: fitxes refetes amb l'estructura de les fitxes SA2 (com la S5); la v2 és a SA2-cos-huma/_arxiu/.
  levelObjectives: {
    A: [
      "Classifico estructures i accions en SNC/SNP i somàtic/autònom, i argumento per quina raó la medul·la és SNC.",
      "Explico el circuit d'una ordre i justifico amb les meves dades per quina raó el reflex és més ràpid.",
      "Explico les 4 fases de la FC de la Mercè amb el simpàtic, el parasimpàtic i l'adrenalina.",
      "Prediu efectes d'un simpàtic sempre actiu (estrès crònic) sobre diversos òrgans."
    ],
    B: [
      "Distingeixo el SNC (decideix) del SNP (porta els missatges) i el somàtic (voluntari) de l'autònom (sol).",
      "Ordeno els 5 passos d'una ordre i explico per quina raó el reflex és més ràpid.",
      "Comparo el simpàtic (accelerador) i el parasimpàtic (fre) en 5 òrgans.",
      "Explico per quina raó la FC de la Mercè puja abans de sortir i baixa a poc a poc."
    ],
    C: [
      "Sé que l'encèfal i la medul·la són el SNC i que els nervis són el SNP.",
      "Sé ordenar el camí d'un reflex: receptor → nervi → medul·la → nervi → múscul.",
      "Sé que el simpàtic accelera i el parasimpàtic frena.",
      "Sé dir qui mana quan la Mercè corre i quan descansa."
    ]
  },

  apartatExtras: {
    "2": {
      scaffold: "E1 (regle): passa la mitjana de cm a ms amb la taula de la targeta (5 cm → 101 ms · 10 → 143 · 15 → 175 · 20 → 202 · 25 → 226 · 30 → 247).",
      challenge: "El temps de l'E1 inclou 5 passos. Quin creus que en consumeix més? Per quina raó la 5a prova sol sortir més ràpida que la 1a: és el nervi o és el cervell?"
    },
    "3": {
      challenge: "Una persona viu amb estrès cada dia i el simpàtic està sempre una mica encès. Prediu què passaria amb la seva digestió, la seva FC en repòs i el seu son."
    }
  },

  exploreActivity: {
    what: "3 estacions de 10 min (apartat 2): E1 temps de reacció amb un regle (sense docent, amb targeta), E2 cadena humana voluntària contra reflex, E3 reflexos reals (genoll i pupil·la)",
    who: { mode: "grups", label: "3 grups que roten cada 10 min (E1 en parelles dins del grup)" },
    time: 30,
    note: "E1 no té docent: la targeta ho explica tot. Els dos docents porten l'E2 i l'E3."
  },
  exploreInstructions: [
    "E1 · Temps de reacció (sense docent): seguiu la targeta. Un deixa caure el regle sense avisar i l'altre l'agafa. 5 proves amb cada mà; passeu la mitjana a ms.",
    "E2 · Cadena humana: ronda 1 passant el missatge per l'«encèfal» (via voluntària); ronda 2 només per la «medul·la» (reflex). Cronometreu les dues.",
    "E3 · Reflexos reals: reflex del genoll i de la pupil·la. Proveu d'aturar-los. Ho podeu fer?",
    "Posada en comú (5 min): el circuit d'una ordre i per quina raó el reflex és més ràpid."
  ],
  exploreDuration: "35 min",
  exploreMaterials: ["Regle de 30 cm (un per parella, E1)", "Cronòmetre (E2)", "Martell de reflexos o vora de la mà i llanterna (E3)", "Targetes d'estació impreses"],

  theoryPoints: [
    { id: "t1", apartat: "1", heading: "==SNC== decideix, ==SNP== porta els missatges", text: "El ==SNC|p== és l'==encèfal== i la ==medul·la espinal==: rep la informació i decideix. El ==SNP|b== són els ==nervis==: porten els missatges del cos al SNC i les ordres del SNC als músculs i òrgans. La medul·la és fora del crani però és SNC, perquè també ==decideix|g== (els reflexos).", type: "concept" },
    { id: "t2", apartat: "1", heading: "==Somàtic== (voluntari) i ==autònom== (sol)", text: "Dins del SNP hi ha dues parts. El ==somàtic|o== mou els músculs que tu controles (agafar el llapis). L'==autònom|g== treballa sol, sense que hi pensis: el cor, la pupil·la, la digestió. Tots dos són nervis: el que els separa és ==si obeeixen la teva voluntat==.", type: "synthesis" },
    { id: "t3", images: [{"src":"images/sa2-fotos/s6-t5.jpg","caption":"La neurona: el missatge nerviós hi viatja en mil·lisegons.","credit":"Sanu N · CC BY-SA 4.0 · Wikimedia Commons"}], apartat: "2", heading: "El circuit d'una ordre en ==5 passos==", text: "==Receptor|b== (nota) → ==nervi sensitiu|b== (porta el senyal) → ==SNC|p== (decideix) → ==nervi motor|o== (porta l'ordre) → ==múscul|r== (obeeix). En un ==acte voluntari== el senyal puja fins a l'==encèfal==. En un ==reflex|g== fa drecera per la ==medul·la==: el camí és més curt i per això és més ràpid. L'encèfal se n'assabenta ==després==: per això notes el dolor quan ja has retirat la mà.", type: "concept" },
    { id: "t4", apartat: "3", heading: "==Simpàtic==: l'accelerador", text: "Prepara el cos per a l'acció: ==accelera el cor|r==, dilata la pupil·la i els bronquis, ==frena la digestió== i fa que el fetge alliberi ==glucosa|o==. A més, ordena a la glàndula suprarenal alliberar ==adrenalina|o==, una hormona que va per la sang i ==tarda a marxar==.", type: "concept" },
    { id: "t5", apartat: "3", heading: "==Parasimpàtic==: el fre", text: "Treballa sobre els ==mateixos òrgans|g== en sentit contrari: alenteix el cor, tanca la pupil·la, estreny els bronquis i ==activa la digestió==. És el sistema de la recuperació i l'estalvi (la migdiada després de dinar).", type: "concept" },
    { id: "t6", images: [{"src":"images/sa2-fotos/s7-t2.jpg","caption":"Línia d'arribada: el cor s'adapta a l'esforç i després es recupera.","credit":"John Marino · CC0 · Wikimedia Commons"}], apartat: "3", heading: "L'enigma de la Mercè, resolt", text: "==Abans de sortir|r==, el cervell sap que començarà a córrer i el ==simpàtic== ja accelera el cor. Durant la ==cursa== domina el simpàtic. En ==arribar|g==, el parasimpàtic frena, però la FC baixa a ==poc a poc==: l'==adrenalina|o== és una hormona i triga minuts a desaparèixer de la sang.", type: "keyequation", badge: "🔗 Enigma 1 — peça clau per a l'informe" }
  ],

  graphicResources: [
    { id: "Fig.1", apartat: "1", before: true, title: "El mapa del sistema nerviós", src: "/images/s6_mapa_sistema_nervios_buit.svg", caption: "És el dibuix de la teva fitxa: escriu el nom dins de cada casella (1 a 7) i al costat de cada número del cos (8 a 10).", note: "Sistema nerviós → SNC (encèfal i medul·la) i SNP (nervis) → somàtic (voluntari) i autònom (involuntari)." },
    { id: "Fig.2", apartat: "1", title: "El mapa, complet", src: "/images/s6_mapa_sistema_nervios.svg", caption: "Comprova-hi el teu mapa. Compte: la medul·la és SNC encara que sigui fora del crani.", note: "Va després de la teoria perquè dona les respostes de la pregunta 1." },
    { id: "Fig.3", apartat: "2", title: "El circuit d'una ordre", src: "/images/s6_circuit_ordre.svg", caption: "A: via voluntària (passa per l'encèfal, com al regle de l'E1). B: reflex (fa drecera per la medul·la, com al foc). Compta quants passos té cada camí.", note: "Es projecta a la posada en comú, després de les estacions." },
    { id: "Fig.4", apartat: "3", title: "Accelerador i fre", src: "/images/s6_accelerador_fre_sna.svg", caption: "Esquerra: el simpàtic (accelerador). Dreta: el parasimpàtic (fre). Mateix número = mateix òrgan. Busca què fa cada costat al cor, a la pupil·la i a l'estómac.", note: "És el dibuix de la fitxa C. Les versions A i B fan la taula amb l'app «Accelerador i fre»." },
    { id: "Fig.5", apartat: "3", before: true, title: "La FC de la Mercè en 4 fases", src: "/images/s6_merce_fases.svg", caption: "De 10 minuts abans de la sortida fins a 20 minuts després d'arribar. Escriu damunt de cada fase S si domina el simpàtic o P si domina el parasimpàtic.", note: "La mateixa cursa de la gràfica G1, retallada en 4 fases." }
  ],

  appSrc: "/apps/app_sna.html",
  appApartat: "3",
  appNote: "Accelerador i fre: mou el control entre simpàtic i parasimpàtic i mira què passa al cor, la pupil·la, els bronquis, la digestió i el fetge. Fes-la servir per omplir la taula de la pregunta 9.",

  fitxaUrl: { A: "/fitxes/sa2-s6-fitxa-A.html", B: "/fitxes/sa2-s6-fitxa-B.html", C: "/fitxes/sa2-s6-fitxa-C.html" }, teoriaPdfUrl: "/teoria/sa2-s6-teoria.pdf",

  // Repàs interactiu (11/12/2026): la S6 no es va poder fer amb la docent. Esforç, FC, zones
  // aeròbica/anaeròbica i, sobretot, com es llegeix i s'analitza una gràfica de FC (per a l'informe i la prova de la S7).
  repasApp: {
    src: "/apps/app_repas_esforc_fc.html",
    icon: "📈",
    kicker: "Repàs abans de la S7 · comença per aquí",
    text: "Esforç, freqüència cardíaca, zona aeròbica i anaeròbica, i com es llegeix una gràfica de FC pas a pas (repòs, escalfament, pic, zones, recuperació, comparar dues persones). Petits experiments i gràfiques que es corregeixen soles. Versió A/B i versió C.",
    button: "Obre el repàs interactiu"
  },
  sessionMaterials: [
    { id: "repasFC", title: "Repàs interactiu: esforç, FC i com llegir una gràfica (A/B · C)", url: "/apps/app_repas_esforc_fc.html", who: "tothom abans de l'informe i la prova de la S7" },
    { id: "targetesEstacions", title: "Targetes de les 3 estacions (i full de rotació per al docent)", url: "/fitxes/sa2-s6-targetes-estacions.html", who: "docents: imprimir i plastificar; l'E1 funciona sense docent" },
    { id: "dossierA", title: "Dossier «Entrenament per a l'informe» · A", url: "/fitxes/sa2-s7-dossier-A.html", who: "deures per a la S7 (versió A)" },
    { id: "dossierB", title: "Dossier «Entrenament per a l'informe» · B", url: "/fitxes/sa2-s7-dossier-B.html", who: "deures per a la S7 (versió B)" },
    { id: "dossierC", title: "Dossier «Entrenament per a l'informe» · C", url: "/fitxes/sa2-s7-dossier-C.html", who: "deures per a la S7 (versió C)" },
    { id: "fitxaAcollidaUR", title: "Fitxa de la sessió · acollida (urdú)", url: "/fitxes/sa2-s6-fitxa-acollida-UR.html", who: "alumnat d'acollida: mateixos apartats que la classe" },
    { id: "fitxaAcollidaAR", title: "Fitxa de la sessió · acollida (àrab)", url: "/fitxes/sa2-s6-fitxa-acollida-AR.html", who: "alumnat d'acollida: mateixos apartats que la classe" },
    { id: "dossierAcollidaUR", title: "Dossier «Entrenament per a l'informe» · acollida (urdú)", url: "/fitxes/sa2-s7-dossier-acollida-UR.html", who: "deures per a la S7 (alumnat d'acollida)" },
    { id: "dossierAcollidaAR", title: "Dossier «Entrenament per a l'informe» · acollida (àrab)", url: "/fitxes/sa2-s7-dossier-acollida-AR.html", who: "deures per a la S7 (alumnat d'acollida)" },
    { id: "entrenamentApp", title: "Interactiu «Entrenament per a l'informe» (A/B · C · ajuda en urdú i àrab)", url: "/apps/app_entrenament_informe.html", who: "acompanya el dossier de deures: explicacions i preguntes que es corregeixen soles" },
    { id: "sortida", title: "Full de sortida (versions A i B)", url: "/fitxes/sa2-s6-exit-ticket.html", who: "per al final de la sessió" },
    { id: "sortidaC", title: "Full de sortida (versió C)", url: "/fitxes/sa2-s6-exit-ticket-C.html", who: "per al final de la sessió" },
    { id: "labVirtual", title: "Laboratori virtual (si has faltat a la pràctica)", url: "/labs/sa2/lab_s6_control.html", who: "per fer a casa si no vas poder fer les estacions" }
  ],

  fitxaGuide: {
    fitxaName: "Fitxa Sessió 6 — Qui dona les ordres?",
    steps: [
      { apartat: "—", title: "Formulari de comprensió de la lectura", time: "5 min", phase: "engage", instruction: "Abans de començar la fitxa, fes el formulari de comprensió (Google Forms) de la lectura de la sessió 6 que havies de llegir a casa.", hints: [] },
      { apartat: "↺", title: "Recollim els deures: les teves 3 FC en repòs", time: "5 min", phase: "engage", instruction: "Copia a la fitxa les teves 3 FC en repòs i calcula'n la mitjana. Les necessitaràs al dossier de l'informe. Si no les tens, faràs servir les dades de reserva (la Berta).", hints: [] },
      { apartat: "1", title: "El mapa del sistema nerviós", time: "20 min", phase: "explica", instruction: "Completa el mapa (7 caselles i 3 parts del cos), classifica els 5 casos (SNC o SNP? ho controlo jo?) i resol el cas de l'esquiador.", hints: [
        "SNC = qui decideix. SNP = els cables que porten els missatges.",
        "L'esquiador: si el nervi és trencat, l'ordre surt del cervell però no arriba a la mà."
      ] },
      { apartat: "2", title: "El circuit d'una ordre", time: "35 min", phase: "explore", explora: true, instruction: "3 estacions de 10 min, seguint la targeta de cada una: E1 regle (sense docent), E2 cadena humana, E3 reflexos reals. Anota les dades a la fitxa. Després, a la posada en comú, ordena el circuit del foc i explica per quina raó el reflex és més ràpid.", hints: [
        "E1: anota TOTES les distàncies, sense arrodonir.",
        "Compara les dues rondes de l'E2: per on passava el missatge en cadascuna?"
      ] },
      { apartat: "3", title: "Accelerador i fre", time: "30 min", phase: "elabora", instruction: "Omple la taula simpàtic/parasimpàtic (A i B amb l'app de sota; C amb el dibuix de la fitxa). Després marca amb S o P les 4 fases de la FC de la Mercè, resol el seu enigma i digues qui mana en 4 situacions.", hints: [
        "Simpàtic = prepara per fugir o competir. Parasimpàtic = recuperar i fer la digestió.",
        "Per quina raó la FC baixa a poc a poc? L'adrenalina és un nervi o una hormona?"
      ] },
      { apartat: "—", title: "Torna als objectius i full de sortida", time: "10 min", phase: "elabora", instruction: "Marca a la fitxa els objectius que ja saps fer. Després fes el full de sortida en paper, individual. Abans de marxar, recull el dossier dels deures.", hints: [] }
    ]
  },
  exitTicketType: "paper",
  exitTicketQuestions: [
    { id: "q1", type: "open", text: "Toques una olla calenta: la mà es retira i després notes el dolor. Escriu els 5 passos del circuit. Per quina raó la mà es mou abans del dolor?", hint: "receptor → nervi sensitiu → medul·la → nervi motor → múscul. L'encèfal se n'assabenta…" },
    { id: "q2", type: "open", text: "En Pol diu: «Els nervis que acceleren el cor són voluntaris, perquè són nervis.» Corregeix-lo amb SNP, somàtic i autònom.", hint: "Tots els nervis són SNP. Però n'hi ha que obeeixen la voluntat i n'hi ha que…" },
    { id: "q3", type: "open", text: "1 min abans de la sortida, la Mercè ja té 90 bat/min (repòs: 65). Qui ho fa i per quina raó? Per quina raó en arribar no torna a 65 de cop?", hint: "El cervell sap que començarà a córrer. L'adrenalina és una hormona: va per la sang i…" }
  ],
  homework: {
    description: "Dossier «Entrenament per a l'informe» (el reps avui, unes 1 h 30 min a casa, repartida en uns quants dies). Hi practiques els 5 passos de l'informe amb casos de tota la unitat (el Marc, en Nil, les teves dades) i hi ha la lectura del sistema excretor. A la S7, a la primera hora, faràs sol o sola l'informe d'un cas nou i el podràs consultar. A la segona hora hi ha la prova escrita.",
    note: "Porta a la S7 el dossier fet, les teves 3 FC en repòs i totes les fitxes de la SA2."
  },
  recoveryInstructions: [
    "Apartat 1: llegeix la teoria d'aquest apartat i completa el mapa i els casos de la fitxa",
    "Apartat 2: fes el test del regle a casa (que algú te'l deixi caure sense avisar, 5 vegades amb cada mà) o fes la pràctica al laboratori virtual (botó de sota)",
    "Apartat 2: mira el dibuix del circuit i ordena els 5 passos del reflex del foc",
    "Apartat 3: fes servir l'app «Accelerador i fre» per omplir la taula i marca amb S o P les 4 fases de la gràfica de la Mercè",
    "Recull el dossier dels deures: el necessites per a la S7"
  ],
  recoveryLinks: [{ label: "Repàs interactiu: esforç, FC i gràfiques", url: "/apps/app_repas_esforc_fc.html", icon: "📈" }, { label: "Laboratori virtual de la pràctica", url: "/labs/sa2/lab_s6_control.html", icon: "🧪" }],
  oaLinks: ["OA3", "OA4"], competencies: ["CE1", "CE2", "CE3", "CE4"]
}
