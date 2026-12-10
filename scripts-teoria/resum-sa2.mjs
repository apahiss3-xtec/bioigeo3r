// Contingut del resum de teoria de la SA2, ordenat per TEMES (no per sessions).
// Text: la teoria dels punts de teoria de src/data/sa2/sN.js, reescrita com a resum
// (sense enigmes, sense consignes de fitxa, sense colors). **negreta** = terme clau.
// Figures: només les completes i etiquetades (cap figura muda ni per omplir).
// Interactius: rutes del web; anim: sessions amb animacions a la pàgina de la sessió.

export const resum = {
  saId: 'sa2',
  title: 'El cos humà: nutrició, circulació i control',
  subtitle: 'Resum de tota la teoria de la SA2',
  temes: [
    {
      id: 'energia',
      title: "Els nutrients i l'energia",
      blocks: [
        { h: "La idea que ho lliga tot", formula: 'glucosa + O₂ → CO₂ + H₂O + ATP (energia)', p: "Tots els aparells d'aquesta unitat treballen per una sola cosa: portar la **glucosa** (dels aliments) i l'**oxigen** (de l'aire) fins al **mitocondri** de cada cèl·lula, i treure'n el **CO₂** i l'aigua que sobren. Al mitocondri, la glucosa i l'O₂ produeixen **ATP**, l'energia que fa servir la cèl·lula. És la **respiració cel·lular**." },
        { h: 'Hidrats de carboni: energia ràpida', p: "Els **hidrats de carboni** (pa, pasta, arròs, fruita) es digereixen fins a **glucosa**. La glucosa entra al mitocondri i produeix ATP. Sense hidrats no hi ha glucosa, i sense glucosa no hi ha energia ràpida." },
        { h: "Greixos: energia de reserva", p: "Els **greixos** donen el **doble d'energia** per gram que els hidrats, però l'alliberen més a poc a poc: són la reserva. A més, la **membrana cel·lular** és feta de **fosfolípids**, que són greixos modificats." },
        { h: 'Proteïnes: material de construcció', p: "Les **proteïnes** es digereixen fins a **aminoàcids**, que serveixen per fabricar cèl·lules, **enzims** i **hormones**. No són el combustible principal, però són imprescindibles per créixer i reparar el cos." },
        { fig: '/images/sa2-s1-macronutrients.jpg', cap: 'Els tres macronutrients i la seva funció principal.', w: 150 },
        { h: "Vitamines, aigua i minerals: no donen energia, però ho fan possible", p: "Les **vitamines** regulen el metabolisme i ajuden a defensar-nos (immunitat). L'**aigua** regula la temperatura i transporta els nutrients per la sang. Els **minerals** tenen feines concretes: el **ferro** forma l'**hemoglobina**, que porta l'oxigen a la sang; el **calci** fa els ossos i les dents. Sense ferro es fabrica menys hemoglobina i arriba menys O₂ als músculs." },
        { fig: '/images/sa2-s1-micronutrients.jpg', cap: 'Vitamines, aigua i minerals: què fa cadascun.', w: 150 },
        { h: 'Com es detecta el midó: el lugol', p: "El **lugol** (iode) es torna blau fosc quan troba **midó**, perquè reacciona amb la forma en hèlix d'aquesta molècula (una cadena llarga de glucoses). Els sucres simples, com la **fructosa** de la fruita, no tenen aquesta forma i no canvien de color: és un **fals negatiu**. Tota prova científica té límits, i cal conèixer-los." }
      ],
      links: ['/labs/sa2/lab_s1_nutrients.html'],
      anim: [1]
    },
    {
      id: 'digestiu',
      title: "L'aparell digestiu",
      blocks: [
        { h: 'Les parts', p: "El menjar recorre el **tub digestiu**: boca → faringe → **esòfag** → **estómac** → **intestí prim** (el primer tram és el **duodè**) → **intestí gros** → anus. Al tub hi aboquen els seus sucs les **glàndules annexes**: les glàndules salivals, el **fetge** (fa la bilis, que es guarda a la vesícula biliar) i el **pàncrees**." },
        { fig: '/images/sa2-aparell-digestiu.png', cap: "L'aparell digestiu humà, amb el tub digestiu i les glàndules annexes.", w: 120 },
        { h: "L'estómac i el pàncrees: àcid i bicarbonat", p: "L'estómac fabrica **àcid clorhídric** (HCl): el seu **pH és 2–3**, molt àcid. L'àcid mata bacteris, però **desnaturalitza** molts enzims (els deforma i deixen de funcionar). Per això la pasta que surt de l'estómac (el **quimo**) arriba molt àcida al duodè, i el **pàncrees** hi aboca **bicarbonat**, que la neutralitza fins a **pH 7–8**. Així poden treballar els enzims de l'intestí." },
        { h: "L'absorció: a l'intestí prim", p: "Els nutrients passen a la sang a l'**intestí prim**, no a l'estómac. La paret de l'intestí prim té milions de **vellositats**, plecs petits que multipliquen la **superfície d'absorció** (uns 30–40 m²). Dins de cada vellositat hi ha **capil·lars**, vasos finíssims amb una paret d'una sola cèl·lula: les molècules petites, com la glucosa i els aminoàcids, la travessen i entren a la sang." },
        { fig: '/images/sa2-fotos/s2-t6.jpg', cap: "Vellositats intestinals: cadascuna té capil·lars a dins, per on els nutrients passen a la sang. (Laboratoires Servier · CC BY-SA 3.0)", w: 95 },
        { h: 'El viatge de la glucosa fins a la cèl·lula', p: "La glucosa passa al capil·lar de la vellositat → **vena porta** (du la sang de l'intestí al fetge) → cor → artèries → **múscul** → **mitocondri** de cada cèl·lula, on s'obté ATP." },
        { h: 'La microbiota', p: "L'intestí conté més de 100 bilions de bacteris: la **microbiota**. Fabriquen algunes **vitamines**, ens protegeixen de bacteris perjudicials (**patògens**) i ajuden el sistema immunitari. Els **antibiòtics** maten bacteris i també poden matar els de la microbiota." }
      ],
      links: ['/labs/sa2/lab_s2_digestiu.html'],
      anim: [2]
    },
    {
      id: 'sang',
      title: 'La sang',
      blocks: [
        { h: 'Composició', p: "Si es centrifuga la sang, se separa en capes. Un **55 %** és **plasma** (líquid groguenc): transporta nutrients, hormones i CO₂. Un **44 %** són **glòbuls vermells** (eritròcits): transporten l'O₂. Menys d'un **1 %** són **glòbuls blancs** (leucòcits), que ens defensen, i **plaquetes**, que fan la coagulació." },
        { fig: '/images/sa2-composicio-sang.png', cap: 'Composició de la sang humana, en volum.', w: 105 },
        { h: "L'hemoglobina", p: "L'**hemoglobina** és una proteïna dels glòbuls vermells que conté **ferro**. Als **pulmons**, el ferro s'uneix a l'O₂ (la sang es torna vermell brillant); als **teixits**, el deixa anar. Sense prou ferro no es forma prou hemoglobina, i arriba menys O₂ als músculs." },
        { fig: '/images/sa2-hemoglobina.svg', cap: "L'hemoglobina: com és i com porta l'oxigen dels pulmons als teixits.", w: 165 },
        { h: 'Com es llegeix una analítica', p: "Cada valor d'una **analítica de sang** es compara amb el seu **rang de referència** (els valors normals). Un sol valor fora de rang diu poca cosa: l'important és veure si els valors que surten del rang **apunten a la mateixa causa**. Els que queden dins del rang també informen: descarten altres causes. Exemple: si l'hemoglobina d'un home adult és **9,2 g/dL** (normal: 13,5–17,5 g/dL) i el ferro també és baix, la causa és la falta de ferro: és una **anèmia ferropènica**." }
      ],
      links: ['/labs/sa2/lab_s3_circulatori.html'],
      anim: [3]
    },
    {
      id: 'circulatori',
      title: 'El sistema circulatori i el cor',
      blocks: [
        { h: 'La circulació doble', p: "La sang fa dos circuits i passa **dues vegades pel cor** a cada volta. A la **circulació pulmonar** (petita) va del cor als pulmons i torna: s'hi carrega d'O₂ i deixa el CO₂. A la **circulació general** (gran) va del cor a tot el cos i torna: reparteix l'O₂ i els nutrients. Tenir dos circuits permet **dues pressions**: baixa cap als pulmons, perquè no es trenquin els alvèols, que són delicats, i alta cap al cos, perquè la sang arribi fins als peus." },
        { fig: '/images/sa2-circulacio-doble.png', cap: 'La circulació doble: circuit pulmonar (a dalt) i circuit cap a la resta del cos (a baix).', w: 120 },
        { h: 'Els vasos sanguinis', p: "Les **artèries** porten la sang que **surt del cor**: tenen la paret gruixuda i elàstica, perquè la sang hi va a pressió alta. Les **venes** porten la sang que **torna al cor**: tenen la paret més prima i **vàlvules** que impedeixen que la sang retrocedeixi. Els **capil·lars** són finíssims (paret d'una sola cèl·lula): és on es fa l'intercanvi de substàncies amb les cèl·lules." },
        { fig: '/images/sa2-vasos-sanguinis.png', cap: 'Artèria, vena i capil·lar comparats.', w: 140 },
        { h: 'El cor per dins', p: "El cor té **4 cavitats**: **2 aurícules**, a dalt, que **reben** la sang, i **2 ventricles**, a baix, que la **bomben**. El costat dret envia la sang als pulmons i l'esquerre, a tot el cos: són dues bombes separades pel **septe**, que impedeix que la sang oxigenada i la no oxigenada es barregin. El **ventricle esquerre** té la paret unes **3 vegades més gruixuda** que el dret, perquè ha de bombar amb pressió alta cap a tot el cos. Les **vàlvules** fan que la sang circuli en un sol sentit." },
        { fig: '/images/sa2-cor-etiquetat.png', cap: 'El cor humà, en secció, amb les cavitats, les vàlvules i els grans vasos.', w: 140 },
        { h: 'El cor necessita la seva pròpia sang', p: "Les **artèries coronàries** porten sang oxigenada al múscul del cor, el **miocardi**. Les cèl·lules del miocardi tenen molts **mitocondris**: necessiten molt ATP i, per tant, molt O₂. Un **infart** és l'obstrucció d'una coronària: una part del miocardi es queda sense O₂ i les seves cèl·lules moren. És molt greu perquè el cor no es pot aturar. També per això el cor es ressent tant quan hi ha anèmia." },
        { h: 'Com es va descobrir la circulació', p: "L'any 1628, **William Harvey** va demostrar que la sang circula fent **càlculs**: el cor bomba en una hora molta més sang de la que el cos podria fabricar, de manera que ha de ser sempre la mateixa sang, que torna. Ho va deduir sense microscopi, uns 30 anys abans que es veiessin els capil·lars." }
      ],
      links: ['/apps/app_sistema_circulatori.html', '/labs/sa2/lab_s4_disseccio.html'],
      anim: [3, 4]
    },
    {
      id: 'esforc',
      title: "La respiració i l'esforç",
      blocks: [
        { h: "L'aparell respiratori", p: "L'aire entra pel nas i baixa per la **tràquea** → **bronquis** → **bronquíols** → **alvèols**, unes bossetes petitíssimes envoltades de capil·lars. A l'alvèol la paret és tan prima que l'**O₂ passa de l'aire a la sang** i el **CO₂ fa el camí contrari**: és l'**intercanvi de gasos**." },
        { fig: '/images/sa2-s5-respiratori-alveols.png', cap: "L'aparell respiratori i, a la dreta, un alvèol amb el seu capil·lar.", w: 140 },
        { h: "Per què s'accelera el cor quan fem esforç", p: "El múscul que treballa gasta més ATP → necessita més O₂ → la sang n'ha de portar més → el cor batega **més ràpid i més fort**. La **freqüència cardíaca (FC)** són els batecs per minut. Ningú no ho decideix conscientment: el cervell detecta l'esforç i activa el **sistema nerviós simpàtic**, que accelera el cor per un nervi i fa alliberar **adrenalina** a la sang." },
        { h: 'Les zones de FC', p: "La **FC màxima** s'estima amb la fórmula **220 − edat**. A la **zona aeròbica** (fins al 85 % de la FC màxima) arriba prou O₂ i els músculs cremen glucosa i greixos. A la **zona anaeròbica** (per sobre del 85 %) el múscul crema glucosa sense O₂, es produeix **lactat** i acidesa, i això obliga a baixar el ritme." },
        { h: 'Com es llegeix una gràfica de FC', p: "Una gràfica de FC es llegeix per **trams**: la pujada de l'inici, el **pic** i la **recuperació** després de parar. Per a cada tram, mira quants minuts dura i quants batecs per minut canvia. En parar, la FC no torna de cop al repòs: el cos encara ha de retirar el CO₂ i el lactat dels músculs, i la FC baixa a poc a poc." },
        { fig: '/images/sa2-s5-g1-merce.svg', cap: "FC d'una corredora durant una cursa de 10 km: pujada, zona d'esforç i recuperació.", w: 160 },
        { h: 'El cor entrenat', p: "Entrenar fa el **ventricle esquerre** més gran i més fort. Amb **un sol batec**, un cor entrenat expulsa molta més sang que un cor sedentari. Per això, per moure la mateixa sang, necessita **menys batecs**: una persona entrenada té la FC de repòs més baixa, li puja menys amb el mateix esforç i es recupera abans." },
        { fig: '/images/sa2-s5-g2-elit-sedentari.svg', cap: "Mateix exercici, dues persones de 20 anys: esportista d'elit (línia contínua) i persona sedentària (línia discontínua).", w: 160 },
        { h: "L'anèmia i l'esforç", p: "Si la sang té poca hemoglobina, cada litre porta menys O₂. Per repartir el mateix oxigen durant un esforç, el cor ha de bombar més sang: batega més de pressa, i la persona es cansa abans." }
      ],
      links: ['/labs/sa2/lab_s5_fc.html'],
      anim: [5]
    },
    {
      id: 'nervios',
      title: 'El sistema nerviós',
      blocks: [
        { h: 'Sistema nerviós central i perifèric', p: "El **sistema nerviós central (SNC)** és l'**encèfal** i la **medul·la espinal**: rep la informació i decideix. El **sistema nerviós perifèric (SNP)** són els **nervis**: porten els missatges del cos al SNC i les ordres del SNC als músculs i als òrgans. La medul·la és fora del crani, però és SNC, perquè també decideix (els reflexos)." },
        { h: 'Somàtic i autònom', p: "El SNP té dues parts. El **somàtic** mou els músculs que tu controles (agafar un llapis): és **voluntari**. L'**autònom** treballa sol, sense que hi pensis: controla el cor, la pupil·la, la digestió. Tots dos són nervis; el que els separa és si obeeixen la teva voluntat." },
        { fig: '/images/s6_mapa_sistema_nervios.svg', cap: 'El mapa del sistema nerviós.', w: 160 },
        { h: "El circuit d'una ordre", p: "Tota resposta segueix **5 passos**: **receptor** (nota l'estímul) → **nervi sensitiu** (porta el senyal) → **SNC** (decideix) → **nervi motor** (porta l'ordre) → **múscul** (obeeix). En un **acte voluntari**, el senyal puja fins a l'encèfal. En un **reflex**, fa drecera per la **medul·la**: el camí és més curt i per això és més ràpid. L'encèfal se n'assabenta després: per això notes el dolor quan ja has retirat la mà." },
        { fig: '/images/s6_circuit_ordre.svg', cap: 'Acte voluntari (A) i reflex (B): el reflex no passa per l\'encèfal i és molt més ràpid.', w: 165 },
        { h: 'Simpàtic i parasimpàtic: accelerador i fre', p: "El sistema autònom té dues parts que actuen sobre els **mateixos òrgans en sentit contrari**. El **simpàtic** és l'**accelerador**: prepara el cos per a l'acció. Accelera el cor, dilata la pupil·la i els bronquis, **frena la digestió** i fa que el fetge alliberi glucosa. També fa que les glàndules suprarenals alliberin **adrenalina**, una hormona que viatja per la sang i triga uns minuts a desaparèixer. El **parasimpàtic** és el **fre**: alenteix el cor, tanca la pupil·la, estreny els bronquis i **activa la digestió**. És el sistema del repòs i de la recuperació." },
        { fig: '/images/s6_accelerador_fre_sna.svg', cap: 'Simpàtic (accelerador) i parasimpàtic (fre) sobre els mateixos òrgans.', w: 165 },
        { h: 'Un exemple: la FC abans, durant i després d\'una cursa', p: "**Abans de sortir**, el cervell ja sap que començarà a córrer i el simpàtic accelera el cor. **Durant la cursa** domina el simpàtic. **En arribar**, el parasimpàtic frena, però la FC baixa a poc a poc, perquè l'adrenalina és una hormona i triga minuts a desaparèixer de la sang." },
        { fig: '/images/s6_merce_fases.svg', cap: "FC d'una corredora des de 10 minuts abans de la sortida fins a 20 minuts després d'arribar, en 4 fases.", w: 160 }
      ],
      links: ['/apps/app_sna.html', '/labs/sa2/lab_s6_control.html'],
      anim: [6]
    },
    {
      id: 'excretor',
      title: "El sistema excretor",
      blocks: [
        { h: 'El ronyó neteja la sang', p: "Les cèl·lules produeixen residus que van a parar a la sang, com la **urea**. Els **ronyons** filtren la sang i en treuen aquests residus juntament amb aigua: així fan l'**orina**. L'orina baixa per l'**urèter** fins a la **bufeta**, on es guarda. Tenim dos ronyons, un a cada costat de la columna." },
        { fig: '/images/sa2-s6-ronyo-marcadors.png', cap: '① sang que arriba amb residus (els puntets foscos són la urea) · ② ronyó · ③ sang que surt, ja filtrada · ④ urèter · ⑤ bufeta.', w: 85 },
        { h: 'Filtrar i després recuperar', p: "Cada ronyó té milions de **nefrones**, que són els filtres. Primer, la pressió de la sang empeny molt de líquid fora dels capil·lars (**filtració**); després, la nefrona en **recupera** gairebé tot el que és útil, com l'aigua i la glucosa, i el torna a la sang. Cada dia es filtren uns 180 L de líquid, i se'n recuperen uns 178,5 L: només en surt un litre i mig d'orina." },
        { h: "L'aigua i l'hormona ADH", p: "Quan falta aigua (beus poc o sues molt), el cervell envia l'hormona **ADH**, que fa que el ronyó **guardi aigua**: es fa menys orina i més fosca." },
        { h: 'El ronyó a l\'analítica', p: "La **urea** i la **creatinina** són residus de la sang. Si pugen, vol dir que el ronyó filtra menys (o que falta aigua). Si són **normals**, el ronyó funciona bé i es pot **descartar** com a causa d'un problema." }
      ],
      links: [],
      anim: []
    },
    {
      id: 'informe',
      title: 'Com es fa un informe científic',
      blocks: [
        { h: 'Els 5 passos', list: [
          "**Dades**: llegeixo els números amb les seves unitats i els comparo amb el valor normal.",
          "**Resultats**: descric quin patró veig, sense explicar-lo encara.",
          "**Explicació**: escric una **cadena de causes** que passa per diversos aparells del cos.",
          "**Hipòtesi i prova**: dic quina és la causa principal, com ho comprovaria i quin resultat em diria que m'he equivocat.",
          "**Recomanació**: cada consell va lligat a una baula de la cadena."
        ] },
        { h: 'Una bona explicació també descarta causes', p: "No n'hi ha prou de trobar què està malament: també cal dir què és **normal** i, per tant, **no és la causa**. Per exemple, si el ferro és baix però la urea i la creatinina són normals, el problema és el ferro, no el ronyó." }
      ],
      links: ['/apps/app_entrenament_informe.html'],
      anim: [7]
    }
  ]
}

export const linkNames = {
  '/labs/sa2/lab_s1_nutrients.html': 'Laboratori virtual · el lugol i els nutrients',
  '/labs/sa2/lab_s2_digestiu.html': "Laboratori virtual · digestió i absorció",
  '/labs/sa2/lab_s3_circulatori.html': 'Laboratori virtual · la sang',
  '/labs/sa2/lab_s4_disseccio.html': 'Laboratori virtual · dissecció del cor',
  '/labs/sa2/lab_s5_fc.html': 'Laboratori virtual · la freqüència cardíaca',
  '/labs/sa2/lab_s6_control.html': 'Laboratori virtual · qui controla el cos',
  '/apps/app_sistema_circulatori.html': "App · el viatge d'una molècula d'O₂ pel cos",
  '/apps/app_sna.html': 'App · accelerador i fre (simpàtic i parasimpàtic)',
  '/apps/app_entrenament_informe.html': "Interactiu · Entrenament per a l'informe (A/B · C · urdú i àrab)"
}
