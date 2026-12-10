// Contingut del resum de teoria de la SA1, ordenat per TEMES (no per sessions).
// Text: la teoria dels punts de teoria de src/data/sa1/sN.js, reescrita com a resum
// (sense consignes de fitxa ni d'activitat, sense colors). **negreta** = terme clau.
// Figures: només les completes i etiquetades (la cèl·lula per etiquetar no hi va).

export const resum = {
  saId: 'sa1',
  title: 'La cèl·lula viva',
  subtitle: 'Resum de tota la teoria de la SA1',
  temes: [
    {
      id: 'cellula',
      title: 'La cèl·lula, unitat de vida',
      blocks: [
        { h: "Els nivells d'organització", p: "La matèria dels éssers vius s'organitza en nivells, del més senzill al més complex: **àtoms** → **molècules** → **orgànuls** → **cèl·lules** → **teixits** → **òrgans** → **aparells i sistemes** → **organisme**. La cèl·lula és el primer nivell que considerem viu." },
        { fig: '/images/sa1-nivells-organitzacio.png', cap: "Els nivells d'organització de la vida, de l'àtom a l'organisme.", w: 140 },
        { h: 'Què vol dir estar viu', p: "La **cèl·lula** és la **unitat viva mínima**. Per estar viva ha d'incorporar **matèria i energia** per fabricar-se, mantenir-se i reparar-se. Un orgànul sol, o una molècula sola, no estan vius per si mateixos." },
        { h: 'Les tres parts clau', p: "La **membrana** és la frontera de la cèl·lula: deixa entrar el que necessita (glucosa, O₂) i treure el que sobra (CO₂). No és una paret rígida: és dinàmica i **selectiva**. El **nucli** conté l'**ADN**, les instruccions per fabricar totes les proteïnes i per reproduir-se: sense nucli, la cèl·lula no es pot reparar ni dividir. El **mitocondri** és on la cèl·lula obté l'energia." },
        { fig: '/images/sa1-cel-3-parts.png', cap: '① membrana · ② nucli · ③ mitocondri.', w: 65 },
        { h: 'Els models científics es poden revisar', p: "La biòloga **Lynn Margulis** va proposar que el mitocondri havia estat un bacteri lliure que una altra cèl·lula va engolir i que s'hi va quedar a viure (**endosimbiosi**). Durant anys la seva idea va ser rebutjada; avui és una teoria acceptada. La ciència canvia els seus models quan hi ha proves noves." }
      ],
      links: ['/apps/app_celula.html'],
      anim: [1]
    },
    {
      id: 'energia',
      title: "L'energia de la cèl·lula",
      blocks: [
        { h: 'La respiració cel·lular, al mitocondri', formula: 'glucosa + O₂ → CO₂ + H₂O + ATP (energia)', p: "Al **mitocondri**, la **glucosa** (que ve del menjar) reacciona amb l'**oxigen** (que ve de l'aire) i produeix energia en forma d'**ATP**. Per això ens morim si no mengem ni respirem: sense menjar no hi ha glucosa, sense respirar no hi ha O₂, i sense cap dels dos no hi ha energia i la cèl·lula mor." },
        { h: 'Autòtrofs i heteròtrofs', p: "Les plantes són **autòtrofes**: fabriquen el seu propi aliment amb la llum del sol, per **fotosíntesi**. Per això no «mengen». Els animals som **heteròtrofs**: hem d'obtenir la glucosa menjant altres éssers vius." },
        { formula: 'CO₂ + H₂O + llum → glucosa + O₂   (fotosíntesi)' }
      ],
      links: [],
      anim: [1]
    },
    {
      id: 'osmosi',
      title: "La membrana i l'osmosi",
      blocks: [
        { h: 'La membrana semipermeable', p: "La membrana cel·lular deixa passar l'**aigua** fàcilment, però no les molècules grans (sucre, proteïnes) i la sal només amb dificultat. Diem que és **semipermeable**." },
        { h: "L'osmosi", p: "L'**osmosi** és el moviment de l'**aigua** a través d'una membrana semipermeable, des d'on hi ha **menys** concentració de solut (sal, sucre) cap a on n'hi ha **més**. Regla per recordar-ho: **l'aigua va cap on hi ha més sal**. L'aigua es mou fins que les dues bandes queden igual de concentrades." },
        { fig: '/images/sa1-osmosi-semipermeable.png', cap: "L'aigua travessa la membrana cap on hi ha més sal, fins a igualar les concentracions. La sal no la pot travessar.", w: 130 },
        { h: 'Què li passa a una cèl·lula segons el medi', list: [
          "**Medi hipotònic** (menys sal que la cèl·lula, per exemple aigua destil·lada): l'aigua **entra** i la cèl·lula **s'infla**.",
          "**Medi isotònic** (la mateixa concentració): entra tanta aigua com en surt; la cèl·lula **no canvia**.",
          "**Medi hipertònic** (més sal que la cèl·lula): l'aigua **surt** i la cèl·lula **s'encongeix**."
        ] },
        { fig: '/images/sa1-osmosi-tres-estats.png', cap: "Una cèl·lula vegetal en un medi hipotònic, isotònic i hipertònic.", w: 160 },
        { h: "L'osmosi a la vida real", p: "El **sèrum fisiològic** (0,9 % de sal) és **isotònic**: té la mateixa concentració que les nostres cèl·lules i no les fa inflar ni encongir. Una **planta regada amb massa adob** es marceix: el sòl és hipertònic i l'aigua surt de les arrels. A la **diàlisi**, una membrana semipermeable neteja la sang de les persones amb els ronyons malalts. El mateix intercanvi a través de membranes passa als **pulmons** (l'O₂ entra a la sang i el CO₂ en surt) i als **ronyons** (filtren la sang)." },
        { fig: '/images/sa1-planta-marcida-sal.png', cap: "Sòl massa salat (hipertònic): l'aigua surt de les arrels i la planta es marceix.", w: 140 },
        { fig: '/images/sa1-dialisi-renal.png', cap: 'Diàlisi renal: la membrana semipermeable deixa passar la urea fora de la sang.', w: 140 }
      ],
      links: ['/apps/app_osmosi.html'],
      anim: [2]
    },
    {
      id: 'experiment',
      title: 'Com es fa un experiment',
      blocks: [
        { h: 'Les variables i el control', p: "En un experiment volem saber si una cosa n'afecta una altra. La **variable independent** és la que fem canviar nosaltres (per exemple, la quantitat de sal de l'aigua); la **variable dependent** és la que mesurem (per exemple, la massa d'un ou sense closca). El **control** és la prova on no canviem res: serveix per comparar." },
        { h: 'Calcular la diferència', formula: 'diferència = massa final − massa inicial', p: "Sempre en aquest ordre. Si la diferència és **positiva (+)**, l'ou ha guanyat aigua; si és **negativa (−)**, n'ha perdut. Cada resultat es compara amb el del control." },
        { h: 'Un sol resultat no n\'hi ha prou', p: "Un sol ou pot donar un resultat estrany (una membrana trencada, una balança mal posada). Per això es fan **rèpliques** i es calcula la **mitjana** de totes: com més rèpliques, més ens podem refiar del resultat." },
        { h: 'Els límits del model', p: "Un **model** simplifica la realitat. La membrana de l'ou és real, però és molt més gruixuda i menys selectiva que la d'una cèl·lula. Tot i així, ens deixa veure l'osmosi a ull nu." }
      ],
      links: ['/apps/app_lab_ou.html'],
      anim: [2]
    },
    {
      id: 'divisio',
      title: 'La divisió cel·lular',
      blocks: [
        { h: 'Per què es divideixen les cèl·lules', p: "El cos necessita **cèl·lules noves** constantment: per **créixer**, per **curar ferides** i per **substituir** les cèl·lules que moren (un glòbul vermell viu uns 120 dies). Sense divisió cel·lular, el cos no es podria reparar." },
        { h: 'Mitosi: còpies idèntiques', p: "La **mitosi** fa, a partir d'una cèl·lula mare, **2 cèl·lules filles idèntiques**, amb el mateix ADN. És la divisió que fem servir per créixer, curar ferides i renovar els teixits." },
        { h: 'Meiosi: la meitat, per reproduir-se', p: "La **meiosi** fabrica les **cèl·lules sexuals** (espermatozoides i òvuls), que tenen la **meitat** del material genètic. Quan un espermatozoide i un òvul s'uneixen a la fecundació, es recupera la quantitat completa. Sense meiosi, el material genètic es duplicaria a cada generació." },
        { fig: '/images/sa1-resum-mitosi-meiosi.svg', cap: 'Mitosi i meiosi comparades: quantes cèl·lules en surten i amb quants cromosomes.', w: 160 },
        { h: 'Mateix ADN, cèl·lules diferents', p: "Totes les cèl·lules del cos tenen el **mateix ADN**, però no totes fan servir els mateixos **gens**. Una neurona té actius els gens de les connexions nervioses; una cèl·lula de la pell, els de la queratina. Aquesta especialització s'anomena **diferenciació**: no depèn de quin ADN es té, sinó de **quins gens s'expressen**." },
        { h: 'El càncer: una mitosi descontrolada', p: "El **càncer** apareix quan la mitosi es desregula: les cèl·lules es divideixen sense control. No substitueixen cèl·lules mortes, sinó que s'acumulen i formen **tumors**, que impedeixen que els teixits funcionin bé." }
      ],
      links: ['/apps/app_mitosi_meiosi.html'],
      anim: [3]
    }
  ]
}

export const linkNames = {
  '/apps/app_celula.html': 'App · la cèl·lula animal interactiva',
  '/apps/app_osmosi.html': "App · laboratori de l'osmosi",
  '/apps/app_lab_ou.html': "Laboratori virtual · l'ou sense closca",
  '/apps/app_mitosi_meiosi.html': 'App · divisió cel·lular: mitosi i meiosi'
}
