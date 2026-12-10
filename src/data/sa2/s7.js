// 30/11/2026: S7 redissenyada. Ja no és una fitxa de síntesi + informe en
// parelles. Ara: 10' revisió del dossier en parelles · 55' INFORME INDIVIDUAL
// d'un cas sorpresa (en Roger) · 40' prova escrita · 5' marge.
// El cas sorpresa, la seva plantilla i el solucionari són NOMÉS a
// SA2-cos-huma/S7-informe-corredor/_docent/ i la prova és en .docx: cap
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

  engageQuestion: "Avui no treballes cap cas que ja coneixes. Tens el dossier: hi has entrenat els 5 passos amb la Mercè, el Marc, en Nil i les teves dades. Quin pas et va costar més? Aquest és el que has de revisar ara amb la teva parella.",

  levelObjectives: {
    A: [
      "Escric un informe complet d'un cas nou, amb una cadena de causes que integra diversos aparells i descarta causes amb dades.",
      "Identifico les parts del cor i del sistema nerviós i explico el camí de la sang, d'una ordre i d'un reflex (prova escrita).",
      "Predic com responen els òrgans al simpàtic i al parasimpàtic i explico com el ronyó neteja la sang (prova escrita)."
    ],
    B: [
      "Escric un informe d'un cas nou seguint els 5 passos i fent servir dades de la gràfica i de l'analítica.",
      "Identifico les parts del cor i del sistema nerviós i explico el camí de la sang, d'una ordre i d'un reflex (prova escrita).",
      "Predic com responen els òrgans al simpàtic i al parasimpàtic i explico com el ronyó neteja la sang (prova escrita)."
    ],
    C: [
      "Escric un informe d'un cas nou seguint els 5 passos amb ajuda de les pistes.",
      "Sé posar nom a les parts del cor, del sistema nerviós i de l'aparell excretor (prova escrita).",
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
    { id: "rubrica", title: "Rúbrica de l'informe individual", url: "/fitxes/sa2-s7-rubrica-informe.html", who: "llegeix-la abans de començar l'informe: és la que farem servir per avaluar-lo" }
  ],

  fitxaGuide: {
    fitxaName: "Sessió 7 — Informe individual i prova escrita",
    steps: [
      { apartat: "1", title: "Revisem el dossier en parelles", time: "10 min", phase: "engage", instruction: "Amb la teva parella, compareu el dossier que heu fet a casa: un cas cadascú. Comproveu que la cadena de causes no se salta cap baula i que la hipòtesi diu quin resultat la refutaria. Corregiu-ho en un altre color. Si no tens les teves FC, fes servir les dades de reserva (la Berta).", hints: [
        "Mireu sobretot el pas 3 (Explicació): passa per 3 aparells o més?",
        "Al pas 4, una hipòtesi ha de dir com es comprova i què en provaria que és falsa."
      ] },
      { apartat: "2", title: "L'informe d'un cas nou", time: "55 min", phase: "elabora", instruction: "Individual. El docent et dona un cas que no has vist mai: llegeix-ho tot abans d'escriure. Escriu l'informe amb els 5 passos que has entrenat. Pots consultar el dossier i les fitxes de la SA2, però no pots parlar amb ningú. Es recull i s'avalua amb la rúbrica.", hints: [
        "Cada afirmació ha de portar una dada amb unitats.",
        "Digues també quins valors són normals: et serveixen per descartar causes."
      ] },
      { apartat: "3", title: "Prova escrita", time: "40 min", phase: "elabora", instruction: "Individual i sense material. 4 blocs curts: el cor i la sang, el sistema nerviós, accelerador i fre, i el filtre de la sang. Comprova el que l'informe no pot veure: els noms de les parts i els circuits.", hints: [] }
    ]
  },

  deliverables: [
    { name: "Informe individual del cas sorpresa", note: "Es fa i s'entrega a classe (55 min). Rúbrica: /fitxes/sa2-s7-rubrica-informe.html" },
    { name: "Prova escrita (40 min)", note: "En paper, a classe. Avaluació per nivells (OA1–OA4)." }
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
    "Si vas faltar a la S7, parla amb el teu professor o professora: l'informe individual i la prova escrita es fan a classe i se't donarà un altre dia per fer-los.",
    "Mentrestant, acaba el dossier i revisa'l amb la rúbrica de l'informe."
  ],
  oaLinks: ["OA1", "OA2", "OA3", "OA4"], competencies: ["CE1", "CE3", "CE4", "CE5"]
}
