// 10/12/2026: S7 replantejada. NO és una sessió ordinària: no hi ha fitxa ni
// exit tiquet. 1a HORA (60') = INFORME INDIVIDUAL d'un cas sorpresa (en Roger),
// redactat a la plantilla pas a pas (Google Doc, còpia per alumne a Classroom).
// 2a HORA (55' + 5' marge) = PROVA ESCRITA, que avalua el que l'informe no pot
// veure: nutrients i digestió, sang, respiració, cor i circulació, sistema
// nerviós i SNA, aparell excretor.
// El cas sorpresa, la plantilla, el solucionari i la prova són NOMÉS a
// SA2-cos-huma/ (S7-informe-corredor/_docent/ i prova_sa2_s7_*.docx): cap
// d'aquests materials no s'ha de publicar al web abans de la sessió.
export const sa2s7 = {
  id: "s7", saId: "sa2",
  title: "L'informe: un cas que no has vist mai",
  sessionNumber: 7, biome: "sa2", duration: "2h",
  engageImage: "/images/sa2-s7-corredor-meta.jpg",
  isFinalSession: true,
  guiaPerApartats: true,
  noFitxa: true,
  noExitTicket: true,

  engageQuestion: "Avui no treballes cap cas que ja coneixes. A la primera hora escriuràs, tu sol o sola, l'informe científic d'un cas nou seguint els 5 passos que has entrenat al dossier. A la segona hora faràs la prova escrita. Quin pas de l'informe et costa més? Tingues-lo present quan hi arribis.",

  levelObjectives: {
    A: [
      "Escric un informe complet d'un cas nou, amb una cadena de causes que integra diversos aparells i descarta causes amb dades.",
      "Explico com els nutrients i l'oxigen arriben a les cèl·lules: digestió, absorció, sang, respiració i circulació doble (prova escrita).",
      "Explico com el sistema nerviós coordina el cos (reflex, simpàtic i parasimpàtic) i com el ronyó neteja la sang (prova escrita)."
    ],
    B: [
      "Escric un informe d'un cas nou seguint els 5 passos i fent servir dades de la gràfica i de l'analítica.",
      "Identifico les parts dels aparells digestiu, respiratori, circulatori i excretor i explico què hi passa (prova escrita).",
      "Explico el camí d'un reflex i predic com responen els òrgans al simpàtic i al parasimpàtic (prova escrita)."
    ],
    C: [
      "Escric un informe d'un cas nou seguint els 5 passos amb ajuda de les pistes de la plantilla.",
      "Sé posar nom a les parts dels aparells digestiu, circulatori i excretor i dir què fa la sang (prova escrita).",
      "Sé dir si mana el simpàtic o el parasimpàtic i què fa el ronyó (prova escrita)."
    ]
  },

  theoryPoints: [
    { id: "t1", apartat: "1", heading: "Els ==5 passos== de l'informe", text: "==1 · Dades|b==: llegeixo números amb unitats i els comparo amb el normal. ==2 · Resultats|b==: quin patró veig (encara no explico res). ==3 · Explicació|o==: una ==cadena de causes== que passa per diversos aparells. ==4 · Hipòtesi i prova|p==: la causa principal, com ho comprovaria i quin resultat em diria que m'he equivocat. ==5 · Recomanació|g==: cada consell lligat a una baula de la cadena.", type: "synthesis" },
    { id: "t2", apartat: "1", heading: "Una bona cadena ==descarta== causes", text: "No n'hi ha prou de trobar què està malament: també cal dir què és ==normal== i, per tant, ==no és la causa|g==. En Marc té el ferro baix però la urea i la creatinina normals: el problema és el ferro, ==no el ronyó==.", type: "concept" }
  ],

  graphicResources: [
    { id: "G2", apartat: "1", title: "Mateix esforç, dues persones de 20 anys", src: "/images/sa2-g2-elit-sedentari.svg", caption: "La gràfica de comparació del dossier (pràctica 3): repòs, pic i recuperació.", note: "Base de comparació per al pas 1 (Dades) quan el cas porta una gràfica de FC." },
    { id: "G3", apartat: "1", title: "En Nil, 14 anys", src: "/images/sa2-g3-cas-nou.svg", caption: "El cas de la pràctica 2 del dossier. Revisa amb la teva parella quins números hi vau llegir.", note: "Cas d'entrenament, ja treballat a casa." }
  ],

  teoriaPdfUrl: "/teoria/sa2-s7-teoria.pdf",

  sessionMaterials: [
    { id: "dossierA", title: "Dossier «Entrenament per a l'informe» · A", url: "/fitxes/sa2-s7-dossier-A.html", who: "el pots consultar mentre fas l'informe" },
    { id: "dossierB", title: "Dossier «Entrenament per a l'informe» · B", url: "/fitxes/sa2-s7-dossier-B.html", who: "el pots consultar mentre fas l'informe" },
    { id: "dossierC", title: "Dossier «Entrenament per a l'informe» · C", url: "/fitxes/sa2-s7-dossier-C.html", who: "el pots consultar mentre fas l'informe" },
    { id: "dossierAcollidaUR", title: "Dossier «Entrenament per a l'informe» · acollida (urdú)", url: "/fitxes/sa2-s7-dossier-acollida-UR.html", who: "el pots consultar mentre fas l'informe" },
    { id: "dossierAcollidaAR", title: "Dossier «Entrenament per a l'informe» · acollida (àrab)", url: "/fitxes/sa2-s7-dossier-acollida-AR.html", who: "el pots consultar mentre fas l'informe" },
    { id: "entrenamentApp", title: "Interactiu «Entrenament per a l'informe» (A/B · C · ajuda en urdú i àrab)", url: "/apps/app_entrenament_informe.html", who: "a casa, al costat del dossier de paper: explicacions i preguntes que es corregeixen soles" },
    { id: "rubrica", title: "Rúbrica de l'informe individual", url: "/fitxes/sa2-s7-rubrica-informe.html", who: "llegeix-la abans de la sessió: és la que farem servir per avaluar l'informe" }
  ],

  fitxaGuide: {
    fitxaName: "Sessió 7 — Informe individual (1a hora) i prova escrita (2a hora)",
    steps: [
      { apartat: "1", title: "1a hora · L'informe d'un cas nou", time: "60 min", phase: "elabora", instruction: "Individual. Obre a Classroom la teva còpia de la plantilla de l'informe: hi trobaràs el cas i el pas a pas. Llegeix-ho tot abans d'escriure (5 min). Després redacta els 5 passos a les caselles grises, seguint el rellotge que hi ha a dalt: dades, resultats, explicació, hipòtesi i prova, recomanació. Acaba amb la conclusió i repassa la llista de comprovació. Pots consultar el dossier i les fitxes de la SA2, però no pots parlar amb ningú. Es lliura a Classroom i s'avalua amb la rúbrica.", hints: [
        "Cada afirmació ha de portar una dada amb unitats.",
        "Digues també quins valors són normals: et serveixen per descartar causes.",
        "Pot haver-hi més d'una causa: la cadena pot tenir dues branques."
      ] },
      { apartat: "2", title: "2a hora · Prova escrita", time: "55 min", phase: "elabora", instruction: "Individual, en paper i sense material. Comprova el que l'informe no pot veure: els nutrients i la digestió, la sang, la respiració, el cor i la circulació, el sistema nerviós (reflex, simpàtic i parasimpàtic) i l'aparell excretor. Cada bloc té una rúbrica de quatre nivells (NA · AS · AN · AE).", hints: [
        "Llegeix primer tota la prova (3 min) i comença pel bloc que domines més.",
        "Al final de cada bloc hi ha una pregunta per arribar a l'AE: explica el perquè."
      ] }
    ]
  },

  deliverables: [
    { name: "Informe individual del cas sorpresa", note: "1a hora (60 min), a la plantilla de Classroom. Rúbrica: /fitxes/sa2-s7-rubrica-informe.html" },
    { name: "Prova escrita (55 min)", note: "2a hora, en paper. Avaluació per nivells (OA1–OA4)." }
  ],

  reserveDataset: {
    title: "Joc de dades de reserva — la Berta (14 anys)",
    when: "Fes-lo servir NOMÉS si vas faltar o no tens les teves dades de FC en repòs. Així pots fer la pràctica 3 del dossier.",
    subject: "Berta, 14 anys. Sense problemes de salut (patró NORMAL, per contrast amb el Marc).",
    method: "FC en repòs mesurada 3 matins en despertar-se (30 s × 2). Després, prova d'esforç: 3 min de repòs, 2 min de cursa A FONS, 7 min de recuperació asseguda.",
    restingMornings: [
      { day: "Matí 1", fc: 70 },
      { day: "Matí 2", fc: 74 },
      { day: "Matí 3", fc: 72 }
    ],
    restingMean: 72,
    fcMaxTeorica: 206,          // 220 − 14
    llindarAnaerobic: 175,      // ~0,85 × FCmàx
    exerciseSeries: [
      { t: 0, fc: 73 }, { t: 1, fc: 72 }, { t: 2, fc: 74 }, { t: 3, fc: 72 },
      { t: 4, fc: 132 }, { t: 5, fc: 178 }, { t: 6, fc: 141 }, { t: 7, fc: 118 },
      { t: 8, fc: 104 }, { t: 9, fc: 96 }, { t: 10, fc: 90 }, { t: 11, fc: 87 }, { t: 12, fc: 85 }
    ],
    graphic: { id: "GR", title: "Gràfica FC de la Berta (dades de reserva)", src: "/images/sa2-s7-dades-reserva.svg" },
    note: "Pic ~178 bat/min (just per sobre del llindar anaeròbic 175) i recuperació RÀPIDA: en 5 min ja torna a prop del repòs."
  },

  homework: { description: "Cap. És l'última sessió de la SA2." },

  recoveryInstructions: [
    "Si vas faltar a la S7, parla amb el teu professor o professora: l'informe individual (1a hora) i la prova escrita (2a hora) es fan a classe i se't donarà un altre dia per fer-los.",
    "Mentrestant, acaba el dossier i revisa'l amb la rúbrica de l'informe."
  ],
  oaLinks: ["OA1", "OA2", "OA3", "OA4"], competencies: ["CE1", "CE3", "CE4", "CE5"]
}
