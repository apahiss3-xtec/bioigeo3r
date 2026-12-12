// Material d'autoavaluació de SA2 (El cos humà): assaig de prova escrita,
// checklist d'estudi, test de transferència i versió fàcil (nivell C).
//
// Revisió 2026-12-11 (format visual, el mateix de la SA2 de 4t).
//  · La prova de SA2 ja no és la del 29/09 sinó la prova visual de S7
//    (11/12/2026, «Club de Futbol del Temple»), en 4 blocs: nutrients i
//    digestió · sang (amb l'analítica i el ronyó que la filtra) · circulació
//    i respiració · sistema nerviós. Ja no hi ha bloc d'aparell excretor:
//    només es demana que el ronyó filtra la sang i treu els residus amb
//    l'orina, i surt dins del bloc de la sang. L'assaig escrit (abans l'Aina en bicicleta, que entrenava els
//    blocs de la prova antiga) s'ha refet sencer: UNA pregunta per bloc,
//    ~7 min cadascuna, amb un cas NOU —l'Ona, una castellera de 14 anys, el
//    dia d'una diada— que no és el de la prova, ni el de l'informe del
//    corredor (1a hora de S7), ni el del test.
//  · Cada pregunta té escena, figura / taula / gràfic, apartats a-b-c amb
//    pistes graduades, model AS i AE línia a línia, per què l'AE és AE i
//    llista del que hi ha de sortir (mateix format que 4t).
//  · Test: de 4 preguntes sobre un sol cas a 10 preguntes en 3 casos, amb
//    gràfics, figura i pistes; algunes figures només surten després de
//    respondre (`figuraFeedback`), perquè no regalin la resposta. Els valors
//    dels gràfics són inventats per a l'exercici, i ho diuen.
//  · Versió C: de 3 a 9 preguntes (p8: simpàtic/parasimpàtic; p9: un consell de salut concret), «Per llegir» en línies curtes, pistes
//    «Vull una pista», un gràfic i cap emoji de part del cos (abans hi havia
//    ❤️ i 💓; regla del curs: imatges reals, mai emojis, per als òrgans).
// Revisió 2 (2026-12-11, canvis de la prova): analítica amb interval de
// referència i resposta baix/normal/alt; el ronyó barrejat al bloc de la
// sang (fora la pregunta w5 d'excretor); simpàtic/parasimpàtic per òrgans
// (què fa la pupil·la, els bronquis… i quin sistema ho fa); circuit de
// lletres redibuixat amb pulmons, cor i múscul de veritat (Servier).
// Revisió 3 (2026-12-12): nova w5 «Consells per a la propera diada», que
// entrena el criteri 5.3 (hàbits saludables) tal com l'avalua el pas 5 de la
// rúbrica de l'informe de la 1a hora (consells concrets, lligats a la
// cadena i comprovables); checklist c11 i, a la C, p9 i c7.
// Auditoria: web/scripts-avaluacio/audita_autoavaluacio.py sa2 (compara amb
// prova_sa2_s7_{B,C,solucionari}.html, contingut.mjs i l'informe de S7).

// Treu les marques ==paraula== (el PDF i l'auditoria volen text net).
const net = (s) => s.replace(/==(.+?)(\|[apogrb])?==/g, '$1')

// Enunciat sencer en una sola cadena, derivat de l'escena i dels apartats.
const escrit = (q) => ({
  ...q,
  text: [
    q.textDades ?? q.escena,
    ...q.parts.map((p) => `${p.id}) ${p.cita ? `${p.cita.qui}: «${p.cita.text}» ` : ''}${p.text}`)
  ]
    .filter(Boolean)
    .map(net)
    .join(' ')
})

export const sa2Avaluacio = {
  // Assaig de prova escrita. El test d'opcions comprova si es transfereix una
  // idea, però la prova es respon ESCRIVINT: aquí les preguntes són del tipus
  // de les de la prova i s'han de respondre a mà, en un full, abans d'obrir el
  // model. Els models AS i AE usen els descriptors de les rúbriques del curs.
  escrita: {
    intro:
      "Assaig de la prova amb un cas NOU, que no és el de la prova: l'Ona, una castellera de 14 anys, el dia d'una diada. Hi ha una pregunta per a cada un dels 4 blocs de la prova i una última de consells de salut, com el pas 5 de l'informe. Escriu a mà i sense apunts, i no obris el model fins que hagis acabat.",
    cas: "L'Ona té 14 anys i fa castells: a la seva colla fa de baix, és a dir, aguanta el pes del castell amb les cames. Diumenge hi ha diada a la plaça. Seguirem el seu cos durant tot el dia. Cada pregunta entrena un bloc de la prova amb la mateixa exigència, però el cas no és el de la prova.",
    passos: [
      'Escriu a mà, en un full i sense apunts.',
      "Si t'encalles, obre una pista: et guia, no et dona la resposta.",
      "Obre el model només quan hagis acabat i compara'l amb el teu."
    ],
    minutes: 35,
    questions: [
      escrit({
        id: 'w1',
        oa: 'OA2',
        source: 'Entrena el bloc 1 de la prova · nutrients, absorció i vellositats',
        minutes: 7,
        titol: "L'esmorzar abans de la diada",
        escena:
          "A les 8 h, l'Ona esmorza: pa amb oli, un ou dur, un plàtan i un got de llet. Cada aliment de la taula li aporta sobretot un tipus de nutrient.",
        dades: {
          caption: "L'esmorzar de l'Ona",
          headers: ['Aliment', 'Nutrient principal', 'Per a què li serveix avui'],
          rows: [
            ['Pa', 'Glúcids (midó)', '?'],
            ["Oli d'oliva", '?', "Reserva d'energia per a moltes hores"],
            ['Ou dur', '?', '?'],
            ['Plàtan', 'Glúcids, vitamines i minerals', '?']
          ]
        },
        parts: [
          {
            id: 'a',
            text: 'Completa les caselles amb «?» de la taula.',
            hints: [
              "Hi ha tres grans famílies que donen energia o construeixen: glúcids, lípids i proteïnes. Quina és l'oli? I l'ou?",
              "Per a la columna de la dreta, pensa en el castell: qui necessita combustible ràpid, i qui ha de reparar-se després de l'esforç?"
            ]
          },
          {
            id: 'b',
            text: "Mira el gràfic. On passa a la sang gairebé tota la glucosa del pa, i què té aquell òrgan que el fa tan bo per fer-ho?",
            chart: {
              tipus: 'barres',
              titol: 'On passen a la sang els nutrients digerits',
              serie: 'Nutrients absorbits',
              unitat: '%',
              yMax: 100,
              nota: "Valors aproximats, arrodonits per a l'exercici.",
              data: [
                { name: 'Estómac', value: 5 },
                { name: 'Intestí prim', value: 90, destacat: true },
                { name: 'Intestí gros', value: 5 }
              ]
            },
            hints: [
              'Busca la barra més alta. Quin òrgan és?',
              "Recorda com és la paret d'aquest òrgan per dins: és llisa o plena de plecs? I què hi ha dins de cada plec?"
            ]
          },
          {
            id: 'c',
            cita: {
              qui: "La metgessa d'una companya de la colla",
              text: "La teva amiga té les vellositats de l'intestí aplanades i gastades."
            },
            text: "Prediu què li passarà a l'absorció dels nutrients, encara que mengi el mateix que l'Ona, i per què es cansarà abans durant la diada.",
            hints: [
              "Si les vellositats són planes, la superfície de contacte amb l'aliment es fa més gran o més petita?",
              'Segueix la glucosa fins al final: on es crema per fer energia?'
            ]
          }
        ],
        model: {
          as: "a) Pa: energia per aguantar el castell. Oli: lípids. Ou: proteïnes, per construir i reparar el múscul. Plàtan: energia i vitamines perquè el cos funcioni bé.\nb) A l'intestí prim, perquè té vellositats que fan la superfície molt gran.\nc) Absorbirà menys nutrients i tindrà menys energia.",
          ae: "a) Pa → glúcids (midó): és el combustible ràpid; es digereix fins a glucosa, que els músculs cremen mentre aguanten el castell. Oli → lípids: reserva d'energia de llarga durada (i formen part de les membranes). Ou → proteïnes: serveixen per construir i reparar teixits, com les fibres musculars que avui treballaran aguantant pes. Plàtan → glúcids, vitamines i minerals: energia i, sobretot, regulació perquè les reaccions del cos funcionin bé.\nb) A l'intestí prim: segons el gràfic, hi passa gairebé tot (un 90 %). La seva paret està plegada i coberta de vellositats, i cada vellositat té a dins capil·lars de sang: molta superfície de contacte i molt poca distància fins a la sang. L'estómac digereix però gairebé no absorbeix, i a l'intestí gros hi arriba sobretot aigua.\nc) Amb les vellositats aplanades, la superfície de contacte es redueix molt: passaran menys glucosa (i menys proteïnes, ferro i vitamines) a la sang, encara que mengi el mateix. Arribarà menys glucosa a les cèl·lules musculars, els mitocondris faran menys energia i es cansarà abans. El problema no és què menja, sinó quant n'absorbeix."
        },
        aeWhy: "L'AE no es queda en el nom del nutrient: diu per a què serveix EN AQUEST CAS, fa servir la dada del gràfic, explica la vellositat com una estructura (molta superfície + capil·lars a tocar) i porta la predicció fins al mitocondri. Tanca el parany «si menja bé, no li pot faltar energia»: el que compta és el que arriba a la sang.",
        must: [
          'Has completat la taula: oli → lípids, ou → proteïnes, i una funció per a cada aliment.',
          "Has dit que s'absorbeix a l'intestí prim i has fet servir la dada del gràfic.",
          'Has explicat les vellositats: superfície gran i capil·lars de sang a dins.',
          "Has predit menys absorció i l'has lligada amb menys energia a les cèl·lules (mitocondri)."
        ]
      }),
      escrit({
        id: 'w2',
        oa: 'OA1',
        source: 'Entrena el bloc 2 de la prova · components de la sang, llegir una analítica i el ronyó',
        minutes: 7,
        titol: 'La rascada al genoll',
        escena:
          "En desfer un castell, l'Ona cau i es fa una rascada al genoll. Sagna una mica i, al cap de pocs minuts, la sang deixa de sortir. Tres dies després, el genoll és vermell, calent i fa pus, i té febre. La metgessa li demana una analítica.",
        dades: {
          caption: "Analítica de l'Ona, tres dies després de la caiguda",
          headers: ['Paràmetre', 'Resultat', 'Interval de referència', 'Baix, normal o alt?'],
          rows: [
            ['Glòbuls vermells (milions/mm³)', '4,6', '4,2 – 5,4', '?'],
            ['Hemoglobina (g/dL)', '13,8', '12 – 16', '?'],
            ['Glòbuls blancs (per mm³)', '15.200', '4.500 – 11.000', '?'],
            ['Plaquetes (per mm³)', '260.000', '150.000 – 400.000', '?'],
            ['Urea (mg/dL)', '32', '15 – 45', '?']
          ]
        },
        parts: [
          {
            id: 'a',
            text: "Omple l'última columna: baix, normal o alt. Quin valor surt de l'interval? Digues quin component de la sang és, quina feina fa i per què ha canviat ara.",
            hints: [
              "L'interval són els valors normals. Si el resultat és més petit que el primer número, és baix; si és més gran que el segon, és alt; si queda entre tots dos, és normal.",
              "Llegeix l'escena: el pus i la febre són senyals de què? Quin component de la sang s'hi enfronta?"
            ]
          },
          {
            id: 'b',
            text: "Quin component de la sang va aturar la sagnada el primer dia? Després explica quines capes es veuen si deixes reposar sang en un tub, quina part n'ocupa cadascuna i què transporta la més abundant. La urea és un residu que va pel plasma: quin òrgan la treu de la sang, i per on surt del cos?",
            hints: [
              'Un dels quatre components no és una cèl·lula sencera sinó trossets de cèl·lula que tapen les ferides.',
              'En un tub de sang reposada: a dalt queda un líquid groguenc i a baix una capa vermella. Quina és més gran?',
              "Hi ha un òrgan que filtra la sang com un colador: s'hi queden els residus, que surten del cos amb l'aigua de l'orina."
            ]
          },
          {
            id: 'c',
            cita: {
              qui: 'Un company de la colla',
              text: 'Menja llenties, que el ferro et curarà la infecció.'
            },
            text: "Té raó? Explica per a què serveix el ferro i quina dada de l'analítica et dona la resposta.",
            hints: [
              "El ferro és una peça d'una proteïna dels glòbuls vermells. Quina, i què hi porta enganxat?",
              "Busca a la taula el paràmetre que depèn del ferro: com el té l'Ona?"
            ]
          }
        ],
        model: {
          as: "a) Normal · normal · alt · normal · normal. El valor alt és el dels glòbuls blancs: 15.200, per sobre de 11.000. Han pujat perquè hi ha una infecció a la ferida i ells defensen el cos.\nb) Les plaquetes, que tapen la ferida. Al tub: plasma a dalt (més de la meitat) i glòbuls vermells a baix. El plasma porta nutrients i residus. La urea la treu el ronyó, que filtra la sang, i surt del cos amb l'orina.\nc) No. El ferro serveix per fer hemoglobina, que porta l'oxigen. L'hemoglobina de l'Ona és normal.",
          ae: "a) Glòbuls vermells normal, hemoglobina normal, glòbuls blancs ALT, plaquetes normal, urea normal. Només un valor surt de l'interval: els glòbuls blancs, 15.200/mm³, quan el màxim és 11.000. Són les cèl·lules de defensa: per la rascada hi han entrat microbis i el cos en fabrica més per combatre'ls. El genoll vermell i calent, el pus (glòbuls blancs i microbis morts) i la febre ho confirmen. Els altres quatre valors queden entre els dos números de l'interval.\nb) Ho van fer les plaquetes: fragments de cèl·lula que s'enganxen a la vora de la ferida i formen el coàgul que la tapa. En un tub de sang reposada es veuen tres capes: el plasma, líquid i groguenc, a dalt, una mica més de la meitat (≈ 55 %); una capa blanquinosa molt fina de glòbuls blancs i plaquetes (menys de l'1 %); i els glòbuls vermells a baix (≈ 45 %), que porten l'oxigen. El plasma, que és sobretot aigua, transporta nutrients com la glucosa, sals, hormones i residus com la urea i el CO₂. La urea la treu el ronyó: la sang hi passa i el ronyó la filtra, s'hi queden els residus i surten del cos amb l'aigua de l'orina. Per això la sang torna neta, i la urea de l'Ona és normal (32, entre 15 i 45).\nc) No té raó. El ferro és la peça central de l'hemoglobina, la proteïna dels glòbuls vermells que s'enganxa a l'oxigen: ferro → hemoglobina → oxigen a les cèl·lules → energia als mitocondris. No serveix per combatre microbis. I l'analítica ho diu: l'hemoglobina de l'Ona (13,8 g/dL) és normal, no li falta ferro. La infecció la combaten els glòbuls blancs."
        },
        aeWhy: "L'AE compara cada valor amb la referència abans de concloure, fa servir les proves de l'escena (pus, febre) per confirmar-ho i separa bé la feina de cada component. A la c), refuta el company amb la cadena ferro → hemoglobina → oxigen → energia i amb una DADA de la taula, no amb una opinió.",
        must: [
          'Has escrit baix, normal o alt a cada fila i has trobat que només els glòbuls blancs surten de l\'interval (15.200 > 11.000): alt.',
          'Has lligat els glòbuls blancs alts amb la infecció i la defensa.',
          'Has dit que les plaquetes tapen la ferida (coàgul).',
          'Has descrit les capes del tub (plasma ≈ 55 %, glòbuls vermells ≈ 45 %) i què porta el plasma.',
          "Has dit que el ronyó filtra la sang i treu la urea amb l'orina.",
          "Has explicat ferro → hemoglobina → oxigen i has fet servir l'hemoglobina normal per dir que el company s'equivoca."
        ]
      }),
      escrit({
        id: 'w3',
        oa: 'OA2',
        source: 'Entrena el bloc 3 de la prova · camí de la sang pel cor, alvèols i respiració cel·lular',
        minutes: 7,
        titol: 'Un glòbul vermell de volta pel cos',
        escena:
          "Mentre fa de baix, els músculs de les cames de l'Ona gasten molt d'oxigen. L'esquema mostra el seu circuit de sang: cada lletra és un lloc per on passa un glòbul vermell.",
        textDades:
          "Mentre fa de baix, els músculs de les cames de l'Ona gasten molt d'oxigen. Un esquema del circuit de la sang marca deu llocs amb lletres: A (artèries pulmonars), B (ventricle esquerre), C (aurícula dreta), D (venes pulmonars), E (artèria aorta), F (venes caves), G (aurícula esquerra), H (ventricle dret), I (múscul de la cama) i J (pulmons).",
        figure: {
          src: '/images/sa2-auto-circuit-lletres.svg',
          alt: "Esquema del circuit de la sang: pulmons a dalt (J), múscul de la cama a baix (I) i el cor al mig amb quatre cavitats (C, H a l'esquerra del dibuix; G, B a la dreta). Vasos blaus A i F, vasos vermells D i E. La cavitat B té la paret més gruixuda."
        },
        parts: [
          {
            id: 'a',
            text: 'Escriu, en ordre, les lletres per on passa un glòbul vermell que surt del múscul de la cama (I) fins que hi torna, i anomena cada lletra.',
            hints: [
              'Comença per la sang pobra en oxigen (blava): per quin vas torna al cor, i a quina cavitat entra?',
              "Dins del cor, la sang va sempre d'aurícula a ventricle del mateix costat. Del ventricle dret, cap on surt?"
            ]
          },
          {
            id: 'b',
            text: "A la J, la sang passa de blava a vermella. Explica quins gasos s'hi intercanvien, en quin sentit va cadascun i per què.",
            hints: [
              "Dins dels pulmons hi ha els alvèols, envoltats de capil·lars. Què hi ha a l'aire que la sang no té?",
              "Cada gas va d'on n'hi ha més a on n'hi ha menys. On hi ha més CO₂: a la sang que arriba o a l'aire?"
            ]
          },
          {
            id: 'c',
            text: "Al múscul (I), l'oxigen s'utilitza dins de les cèl·lules. Escriu l'equació d'aquest procés, digues en quin orgànul es fa i explica per què la paret de la B és la més gruixuda del cor.",
            hints: [
              "L'equació té dos ingredients (un ve de la digestió i l'altre, dels pulmons) i tres productes.",
              "Cap on envia la sang la B, i cap on l'envia la H? Quin dels dos viatges és més llarg?"
            ]
          }
        ],
        model: {
          as: 'a) I → F (venes caves) → C (aurícula dreta) → H (ventricle dret) → A (artèries pulmonars) → J (pulmons) → D (venes pulmonars) → G (aurícula esquerra) → B (ventricle esquerre) → E (aorta) → I.\nb) A la J entra oxigen a la sang i en surt CO₂.\nc) Glucosa + oxigen → CO₂ + aigua + energia. Es fa al mitocondri. La B és el ventricle esquerre: té la paret gruixuda perquè envia la sang a tot el cos.',
          ae: "a) I → F (venes caves) → C (aurícula dreta) → H (ventricle dret) → A (artèries pulmonars) → J (capil·lars dels pulmons) → D (venes pulmonars) → G (aurícula esquerra) → B (ventricle esquerre) → E (artèria aorta) → I. Són dos circuits: el pulmonar (H → A → J → D → G) i el general (B → E → I → F → C). Per això la circulació és doble: a cada volta, el glòbul vermell passa DUES vegades pel cor, i els dos costats no es barregen mai.\nb) A la J hi ha els capil·lars que envolten els alvèols. L'oxigen de l'aire passa a la sang, on n'hi ha poc, i s'enganxa a l'hemoglobina; el CO₂ que han fet les cèl·lules passa de la sang, on n'hi ha molt, a l'alvèol i surt en expirar. Cada gas va d'on n'hi ha més a on n'hi ha menys, a través d'una paret molt fina. Per això la sang surt de la J rica en oxigen (vermella).\nc) Glucosa + oxigen → diòxid de carboni + aigua + energia (ATP). Es fa als mitocondris de les cèl·lules musculars: és la respiració cel·lular, que no és el mateix que respirar amb els pulmons. La B (ventricle esquerre) ha d'empènyer la sang per tot el circuit general, fins a la punta dels peus; la H només l'envia als pulmons, que són al costat. Més recorregut demana més força, i més força vol dir més múscul: una paret més gruixuda."
        },
        aeWhy: "L'AE no només encerta l'ordre: anomena els dos circuits i diu per què la circulació és doble, explica l'intercanvi de l'alvèol en els DOS sentits i justifica la paret del ventricle esquerre per la distància que ha de cobrir. Tanca el parany «l'oxigen es crema als pulmons»: es fa servir al mitocondri.",
        must: [
          "Has posat les deu lletres en l'ordre correcte i les has anomenades.",
          'Has dit que la circulació és doble: el glòbul vermell passa dues vegades pel cor.',
          "Has explicat que a l'alvèol entra O₂ a la sang i en surt CO₂, cada gas d'on n'hi ha més a on n'hi ha menys.",
          "Has escrit l'equació de la respiració cel·lular i has dit que es fa al mitocondri.",
          'Has justificat la paret gruixuda de la B: envia la sang a tot el cos.'
        ]
      }),
      escrit({
        id: 'w4',
        oa: 'OA4',
        source: 'Entrena el bloc 4 de la prova · SNC i SNP, arc reflex i sistema autònom',
        minutes: 7,
        titol: 'Nervis abans de pujar',
        escena:
          "Mentre espera el seu torn, l'avi li allarga un got de te acabat de fer. L'Ona l'agafa i el deixa anar de seguida, abans d'adonar-se que crema. Uns minuts després, quan sona la gralla, té el cor a mil, la boca seca i les mans suades.",
        parts: [
          {
            id: 'a',
            text: "Ordena el camí que va fer el missatge quan va deixar anar el got, i digues de cada element si és del sistema nerviós central (SNC) o perifèric (SNP). El receptor i el múscul no són sistema nerviós: marca'ls amb una ratlla.",
            dades: {
              headers: ['Element (desordenat)', 'Ordre', 'SNC o SNP?'],
              rows: [
                ['Múscul del braç', '?', '—'],
                ['Nervi sensitiu', '?', '?'],
                ['Receptors de calor de la pell dels dits', '?', '—'],
                ['Medul·la espinal', '?', '?'],
                ['Nervi motor', '?', '?']
              ]
            },
            hints: [
              'El missatge comença allà on es detecta la calor i acaba a la part del cos que es mou.',
              'El SNC és el que queda protegit dins dels ossos (crani i columna). Els nervis que surten cap al cos són el SNP.'
            ]
          },
          {
            id: 'b',
            text: 'Mira el gràfic. Per què el reflex és unes cinc vegades més ràpid que una reacció pensada, i per què això li va bé al cos?',
            chart: {
              tipus: 'barres',
              horitzontal: true,
              titol: 'Temps que es triga a reaccionar',
              serie: 'Temps de reacció',
              unitat: 'ms',
              nota: 'Valors aproximats. 1 ms és una mil·lèsima de segon.',
              data: [
                { name: 'Reflex', value: 50, destacat: true },
                { name: 'Reacció pensada', value: 250 }
              ]
            },
            hints: [
              "En el reflex, qui dona l'ordre: l'encèfal o la medul·la? Quin camí és més curt?",
              "L'Ona nota que cremava DESPRÉS d'haver deixat anar el got. Què et diu això sobre quan arriba el missatge a l'encèfal?"
            ]
          },
          {
            id: 'c',
            text: "Escriu què li passa a cada òrgan en els dos moments: abans de pujar, amb nervis, i després de la diada, dinant tranquil·la (batega més ràpid o més lent, es dilata o es contrau, s'eixamplen o s'estrenyen, s'activa o s'atura). Després digues quin sistema s'encarrega de cada moment.",
            dades: {
              headers: ['Òrgan', 'A) Abans de pujar, amb nervis', 'B) Dinant tranquil·la'],
              rows: [
                ['Cor', '?', '?'],
                ['Pupil·la', '?', '?'],
                ['Bronquis', '?', '?'],
                ['Digestió i saliva', '?', '?']
              ]
            },
            hints: [
              "Pensa per a què es prepara el cos en cada moment: abans de pujar ha de fer força i estar alerta; dinant, ha de pair. Què li convé a cada òrgan?",
              "Abans de pujar entra més llum a l'ull i més aire als pulmons. El sistema que prepara per a l'acció és el simpàtic (l'accelerador); el del repòs, el parasimpàtic (el fre)."
            ]
          }
        ],
        model: {
          as: "a) Receptors de la pell (—) → nervi sensitiu (SNP) → medul·la espinal (SNC) → nervi motor (SNP) → múscul del braç (—).\nb) Perquè l'ordre la dona la medul·la i no ha de passar pel cervell: és més ràpid i així es crema menys.\nc) Abans de pujar: cor accelerat, pupil·les dilatades, bronquis eixamplats, digestió i saliva aturades → simpàtic. Dinant: cor més pausat, pupil·les contretes, bronquis estrets, digestió i saliva en marxa → parasimpàtic.",
          ae: "a) Els receptors de calor de la pell dels dits detecten l'estímul → el nervi sensitiu (SNP) porta l'impuls fins a → la medul·la espinal (SNC), que respon sola → el nervi motor (SNP) porta l'ordre fins a → el múscul del braç (efector), que es contrau i obre la mà. Receptor i múscul no són sistema nerviós: són el principi i el final de l'arc reflex.\nb) En el reflex el camí és curt: la medul·la dona l'ordre directament i no espera que l'encèfal ho pensi. Per això l'Ona nota que cremava DESPRÉS d'haver deixat el got: el missatge arriba a l'encèfal més tard. En una reacció pensada, l'impuls ha de pujar fins a l'encèfal, decidir i baixar: un camí més llarg, amb més neurones connectades. El gràfic ho confirma: 50 ms davant de 250 ms, cinc vegades més ràpid. En un perill, cada mil·lisegon de menys és menys mal.\nc) A) Abans de pujar, el cos es prepara per fer força: el cor s'accelera (arriba més sang i oxigen als músculs de les cames), les pupil·les es dilaten (hi entra més llum i l'Ona està més alerta), els bronquis s'eixamplen (hi passa més aire) i la digestió i la saliva s'aturen, i per això té la boca seca. Ho fa el sistema simpàtic, que prepara el cos per a l'acció. B) Dinant passa tot al revés: el cor torna a anar a poc a poc, les pupil·les es contrauen, els bronquis s'estrenyen i la digestió i la saliva tornen a funcionar. Ho fa el parasimpàtic, el sistema del repòs. Són les dues branques del sistema autònom, fan efectes oposats i actuen sense que ella ho decideixi."
        },
        aeWhy: "L'AE diu de cada baula què fa (detectar, portar, decidir, executar), separa SNC i SNP, explica la velocitat del reflex per la LONGITUD del camí fent servir la dada del gràfic i la prova de l'escena, i diu de CADA òrgan què li passa (dilata o contrau, eixampla o estreny) i per què li convé, abans de dir quin sistema ho fa.",
        must: [
          'Has ordenat receptor → nervi sensitiu → medul·la espinal → nervi motor → múscul.',
          'Has classificat la medul·la com a SNC i els dos nervis com a SNP.',
          "Has explicat que el reflex és més ràpid perquè la medul·la respon sense passar per l'encèfal, i has fet servir el gràfic.",
          "Has omplert la taula: abans de pujar, cor més ràpid, pupil·la dilatada, bronquis eixamplats i digestió aturada; dinant, tot al revés.",
          'Has dit simpàtic per a la A i parasimpàtic per a la B.'
        ]
      }),
      escrit({
        id: 'w5',
        oa: 'OA4',
        source: "Entrena el bloc de recomanació de l'informe (pas 5, 1a hora) · hàbits saludables (criteri 5.3)",
        minutes: 7,
        titol: 'Consells per a la propera diada',
        escena:
          "La diada surt bé, però al vespre l'Ona està esgotada. La infermera de la colla repassa amb ella com ha anat el dia i ho apunta en una taula. D'aquí a dues setmanes hi ha una altra diada, també al sol.",
        dades: {
          caption: "El dia de l'Ona, segons la infermera de la colla",
          headers: ['Què ha passat', "L'Ona", 'El que es recomana'],
          rows: [
            ['Hores de son la nit abans', '5 h', '8 – 10 h'],
            ['Aigua que ha begut a la diada (5 h al sol)', '0,5 L', 'uns 2 L'],
            ["Color de l'orina al vespre", 'fosc', 'groc clar'],
            ['Escalfament abans de pujar al castell', '0 min', '10 min']
          ]
        },
        parts: [
          {
            id: 'a',
            text: "Quines dades de l'Ona no són les recomanades? Per a cadascuna, digues quina part del cos en pateix i per què.",
            hints: [
              'Compara les dues últimes columnes fila per fila. En totes quatre hi ha diferència?',
              "L'orina fosca és un senyal: el ronyó treu els residus de la sang, però si al cos li falta aigua, en fa servir molt poca. Quina altra fila ho explica?"
            ]
          },
          {
            id: 'b',
            cita: {
              qui: 'Un amic de la colla',
              text: 'El que has de fer és cuidar-te més.'
            },
            text: "És un bon consell? Escriu-ne dos de millors per a la propera diada. Cada consell ha d'estar lligat a una part del cos (quin òrgan o procés ajuda) i ha de ser concret: què ha de fer, quant i quan.",
            hints: [
              '«Cuidar-se» no diu QUÈ ha de fer. Tria dues files de la taula i pensa què canviaries.',
              'Un consell concret porta un número i un moment: «… cada hora», «… la nit abans», «… minuts abans de pujar». Després digues a quin òrgan ajuda.'
            ]
          },
          {
            id: 'c',
            text: "D'aquí a dues setmanes, com sabrà l'Ona si els teus consells han funcionat? Digues quina dada miraria i quin resultat esperaria.",
            hints: [
              'Torna a mirar la taula: hi ha alguna dada que ella mateixa pugui mirar sense anar al metge?',
              "Pensa en el color de l'orina o en com es troba al vespre: què hauria de canviar si el consell funciona?"
            ]
          }
        ],
        model: {
          as: "a) Ha dormit poc, ha begut poca aigua i no ha escalfat. L'orina fosca vol dir que li falta aigua.\nb) No, és massa general. Que begui més aigua durant la diada i que dormi més la nit abans.\nc) Mirant el color de l'orina: si és clara, ha begut prou.",
          ae: "a) Cap de les quatre dades és la recomanada. Ha begut 0,5 L en lloc d'uns 2 L: amb 5 h al sol perd molta aigua suant, i com que la sang en porta poca, el ronyó, que neteja la sang de residus, els ha d'expulsar amb molt poca aigua i l'orina surt fosca. Ha dormit 5 h en lloc de 8 – 10: el cos i el sistema nerviós no s'han recuperat, i es cansa abans. No ha escalfat: els músculs de les cames han passat de cop del repòs a aguantar pes, sense que el cor i la respiració hagin tingut temps d'augmentar l'oxigen que hi arriba.\nb) No és un bon consell: no diu què ha de fer. Consell 1: beure un got d'aigua (uns 250 mL) cada mitja hora de la diada, també sense set, fins a arribar a uns 2 L. Així la sang porta prou aigua, el ronyó pot fer orina clara i el cos es refreda suant sense deshidratar-se. Consell 2: escalfar 10 minuts abans de pujar (caminar ràpid i fer esquats suaus). El cor i la respiració s'acceleren a poc a poc i arriba més oxigen als músculs de les cames, que podran fer la respiració cel·lular i fer força sense cansar-se tan aviat.\nc) Ho pot comprovar ella mateixa: al vespre de la propera diada l'orina hauria de ser groc clar, no fosca, i hauria d'haver begut uns 2 L (pot comptar les ampolles). Si tot i així l'orina surt fosca, vol dir que encara beu poc i ha d'ajustar el consell."
        },
        aeWhy: "L'AE no es queda en «cuidar-se»: cada consell diu QUÈ, QUANT i QUAN, i el lliga a una part del cos (ronyó i sang; cor, pulmons i músculs). A més, diu amb quina dada es comprova si ha funcionat i què faria si no funciona. És el que demana el pas 5 de l'informe (criteri 5.3).",
        must: [
          "Has trobat les quatre dades que no són les recomanades i has lligat la poca aigua amb l'orina fosca.",
          'Has dit que «cuidar-se» no és un bon consell perquè no diu què fer.',
          'Has escrit dos consells concrets (què, quant i quan).',
          'Has lligat cada consell a un òrgan o procés del cos (ronyó, cor, músculs…).',
          "Has dit quina dada miraria l'Ona per saber si ha funcionat."
        ]
      })
    ]
  },

  checklist: [
    { id: 'c1', oa: 'OA2', text: 'Sé relacionar cada nutrient (glúcids, lípids, proteïnes, vitamines i minerals) amb la seva funció al cos.' },
    { id: 'c2', oa: 'OA2', text: "Sé l'ordre del tub digestiu i explico per què l'absorció passa a l'intestí prim (vellositats: molta superfície i capil·lars a tocar)." },
    { id: 'c3', oa: 'OA1', text: "Sé els components de la sang (plasma, glòbuls vermells, glòbuls blancs, plaquetes), quina part n'ocupa cadascun i quina feina fa." },
    { id: 'c4', oa: 'OA1', text: "Sé llegir una analítica: comparo cada valor amb l'interval de referència i dic si és baix, normal o alt; i puc explicar la cadena ferro → hemoglobina → oxigen → energia." },
    { id: 'c5', oa: 'OA2', text: "Puc seguir el camí d'un glòbul vermell pel cor i pels dos circuits, i explicar per què la circulació és doble i el ventricle esquerre té la paret més gruixuda." },
    { id: 'c6', oa: 'OA2', text: "Explico l'intercanvi de gasos a l'alvèol i escric l'equació de la respiració cel·lular, que es fa al mitocondri." },
    { id: 'c7', oa: 'OA3', text: 'Sé interpretar una gràfica de FC (pujada, pic, recuperació) i explicar-la amb la cadena esforç → ATP → O₂ → FC.' },
    { id: 'c8', oa: 'OA4', text: "Distingeixo SNC i SNP i sé ordenar un arc reflex, des del receptor de la pell fins al múscul, i per què és tan ràpid." },
    { id: 'c9', oa: 'OA4', text: "Sé què li passa a cada òrgan (cor, pupil·la, bronquis, digestió) amb el simpàtic i amb el parasimpàtic, i sé dir quin dels dos actua en cada situació." },
    { id: 'c10', oa: 'OA1', text: "Sé que el ronyó filtra la sang i treu els residus, com la urea, que surten del cos amb l'orina." },
    { id: 'c11', oa: 'OA4', text: "Sé fer una recomanació d'hàbits saludables: dos consells concrets (què, quant i quan), cadascun lligat a una part del cos, i com es comprova si han funcionat." }
  ],

  // Tres casos NOUS (alta muntanya, banc de sang, prova de resistència), cap
  // dels quals és el de la prova, el de l'informe del corredor ni el de
  // l'assaig escrit. Toquen els 4 OA i els 4 blocs de la prova.
  test: {
    context:
      "Tres casos nous, que no són els de la prova. Llegeix cada cas, mira el gràfic o la figura i, si t'encalles, obre una pista abans de triar.",
    casos: [
      {
        id: 'A',
        titol: 'Dues setmanes a 3.800 m',
        text: "La Júlia és alpinista i passa dues setmanes en un campament a 3.800 m d'altitud. Allà dalt, cada glop d'aire porta força menys oxigen que a la platja. L'equip mèdic de l'expedició li pren la freqüència cardíaca (FC) cada matí i li fa una analítica abans de pujar i el dia 14."
      },
      {
        id: 'B',
        titol: 'Un matí al banc de sang',
        text: "En Pol, de 19 anys, va per primera vegada a donar sang. Abans, li miren una gota al microscopi; després, li omplen una bossa de sang del braç i li donen uns consells per a la resta del dia."
      },
      {
        id: 'C',
        titol: 'La prova de resistència',
        text: "A educació física, la classe fa una prova de resistència de 6 minuts. Dos alumnes, l'Arnau i la Mireia, porten un rellotge que mesura la FC durant la prova i després."
      }
    ],
    questions: [
      {
        id: 't1',
        oa: 'OA3',
        cas: 'A',
        text: 'El gràfic mostra la FC en repòs de la Júlia. Per què el primer dia a 3.800 m el cor li batega més de pressa, tot i estar asseguda?',
        chart: {
          tipus: 'linia',
          titol: 'FC en repòs de la Júlia',
          serie: 'FC',
          unitat: 'bat/min',
          yMax: 100,
          nota: "Valors inventats per a l'exercici.",
          data: [
            { name: 'Platja', value: 60 },
            { name: '2.000 m', value: 68 },
            { name: '3.800 m, dia 1', value: 84, destacat: true },
            { name: '3.800 m, dia 14', value: 72 }
          ]
        },
        options: [
          "Perquè el fred de la muntanya obliga el cor a escalfar l'aire que entra als pulmons",
          'Perquè cada litre de sang porta menys oxigen i el cor ha de bombar-ne més per minut',
          'Perquè a dalt l\'aire pesa menys i el cor pot bategar més ràpid sense cansar-se',
          'Perquè els músculs fan més ATP a l\'altitud i han de cremar més glucosa de la sang'
        ],
        correct: 1,
        hints: [
          "Què hi ha de diferent a l'aire de dalt? No pensis en la temperatura: pensa en el gas que necessiten els mitocondris.",
          'Si cada litre de sang carrega menys oxigen, com pot el cos fer-ne arribar la mateixa quantitat als músculs?'
        ],
        feedback: {
          correct: "Exacte. Amb menys oxigen a cada glop d'aire, la sang en carrega menys; per fer-ne arribar el mateix als mitocondris, el cor bomba més vegades per minut. És la cadena O₂ → FC, però aquí el que canvia és l'oxigen disponible, no l'esforç.",
          wrong: "Pensa en la cadena esforç → ATP → O₂ → FC: la Júlia no fa més esforç, però què li falta a l'aire de dalt? Com ho compensa el cor?"
        }
      },
      {
        id: 't2',
        oa: 'OA1',
        cas: 'A',
        text: "El dia 14, l'analítica de la Júlia mostra més glòbuls vermells que abans de pujar (de 4,4 a 5,1 milions/mm³) i més hemoglobina. Per què li va bé, allà dalt?",
        options: [
          'Amb més glòbuls vermells es defensa millor dels microbis que hi ha a la muntanya',
          'Amb més glòbuls vermells la sang es fa més líquida i circula més de pressa',
          'Amb més glòbuls vermells les ferides es tanquen abans i no sagna amb el fred',
          'Amb més hemoglobina, cada litre de sang pot carregar més oxigen dels pulmons'
        ],
        correct: 3,
        hints: [
          'De les quatre feines (portar oxigen, defensar, tapar ferides, transportar nutrients), quina és la dels glòbuls vermells?',
          'Torna al gràfic de la pregunta anterior: què li passa a la FC el dia 14? Per què creus que ha baixat?'
        ],
        figuraFeedback: {
          src: '/images/sa2-hemoglobina.svg',
          alt: "L'hemoglobina dels glòbuls vermells, amb el ferro al centre, on s'enganxa l'oxigen."
        },
        feedback: {
          correct: 'Molt bé. Més glòbuls vermells vol dir més hemoglobina, i cada litre de sang carrega més oxigen. Per això el dia 14 la FC ja ha baixat a 72: el cor no ha de bombar tant per portar el mateix oxigen. Defensar és feina dels glòbuls blancs, i tapar ferides, de les plaquetes.',
          wrong: 'Cada component de la sang té una feina: glòbuls blancs → defensa, plaquetes → ferides, glòbuls vermells → oxigen, gràcies a l\'hemoglobina. Quina d\'aquestes necessita més la Júlia, allà dalt?'
        }
      },
      {
        id: 't3',
        oa: 'OA4',
        cas: 'A',
        text: "A dalt del cim, la Júlia s'acosta a la vora del precipici i s'espanta. Sense que ella ho decideixi, el cor li batega més ràpid i les pupil·les se li dilaten. Què més li passa i quin sistema ho fa?",
        options: [
          "Els bronquis s'eixamplen i la digestió s'atura: és el sistema simpàtic",
          "Els bronquis s'estrenyen i la digestió s'activa: és el sistema parasimpàtic",
          "Els bronquis s'eixamplen i la digestió s'activa: és el sistema parasimpàtic",
          "No li passa res més: ho fa la medul·la espinal, com en un reflex"
        ],
        correct: 0,
        hints: [
          "Per a què es prepara el cos quan hi ha un perill: per actuar o per reposar i pair?",
          "Si s'ha de preparar per actuar, li convé que entri més aire o menys? I gastar energia a pair?"
        ],
        feedback: {
          correct: "Exacte. Amb el perill s'encén el simpàtic, l'accelerador: cor més ràpid, pupil·la dilatada, bronquis eixamplats, digestió aturada i més glucosa a la sang. Quan torni a seure tranquil·la, el parasimpàtic (el fre) farà tot el contrari.",
          wrong: "Recorda les dues branques del sistema autònom: el simpàtic prepara per a l'acció (cor ràpid, pupil·la dilatada, bronquis eixamplats, digestió aturada) i el parasimpàtic, per al repòs (tot al revés). Un reflex és una altra cosa: apartar la mà d'una cosa que crema."
        }
      },
      {
        id: 't4',
        oa: 'OA2',
        cas: 'A',
        text: 'Per a les excursions llargues, el guia li recomana portar pa. Quin camí fa la glucosa del pa fins a donar energia a un múscul de la cama?',
        options: [
          'Estómac → intestí gros → ronyó → sang → múscul → mitocondri',
          'Boca → tràquea → pulmons (alvèols) → sang → cor → múscul → nucli de la cèl·lula',
          'Estómac → intestí prim (vellositats) → sang → cor → múscul → mitocondri',
          'Intestí prim → fetge → bufeta → sang → múscul → mitocondri'
        ],
        correct: 2,
        hints: [
          'On passen a la sang els nutrients digerits?',
          'On es crema la glucosa, dins de la cèl·lula, per fer energia?'
        ],
        feedback: {
          correct: "Molt bé. El midó del pa es digereix fins a glucosa, que passa a la sang a les vellositats de l'intestí prim; la sang la porta, passant pel cor, fins als capil·lars del múscul, i dins de la cèl·lula el mitocondri la crema amb oxigen per fer energia.",
          wrong: "Dues pistes: els nutrients passen a la sang a l'intestí prim (no a l'intestí gros ni als pulmons), i l'energia es fa al mitocondri, no al nucli."
        }
      },
      {
        id: 't5',
        oa: 'OA1',
        cas: 'B',
        text: "L'infermera mira que en Pol no tingui pocs glòbuls vermells abans de deixar-lo donar. A la figura, quin número són i per què són importants?",
        figure: {
          src: '/images/sa2-frotis-sang.png',
          alt: "Frotis de sang al microscopi amb tres tipus d'elements numerats: 1, cèl·lules vermelles en forma de disc, sense nucli; 2, cèl·lules grans amb un nucli lobulat; 3, trossets petits de cèl·lula.",
          maxW: 560
        },
        options: [
          "El 2: tenen un nucli gran i porten l'oxigen enganxat dins del nucli",
          "El 3: són trossets de cèl·lula que porten l'oxigen i tapen les ferides",
          'El 1: tenen forma de disc perquè hi guarden el ferro que hem menjat',
          "El 1: no tenen nucli i van plens d'hemoglobina, que porta l'oxigen"
        ],
        correct: 3,
        hints: [
          'Busca les cèl·lules més abundants i vermelles. Tenen nucli?',
          "Què hi ha dins dels glòbuls vermells que els fa vermells i porta l'oxigen?"
        ],
        feedback: {
          correct: "Exacte. Els glòbuls vermells (1) són els més abundants, no tenen nucli i van plens d'hemoglobina. Els del 2 són glòbuls blancs (defensa) i el 3, plaquetes (coàgul).",
          wrong: "A la figura: 1 = glòbuls vermells, sense nucli, plens d'hemoglobina (oxigen); 2 = glòbuls blancs, amb nucli (defensa); 3 = plaquetes, trossets de cèl·lula (ferides)."
        }
      },
      {
        id: 't6',
        oa: 'OA2',
        cas: 'B',
        text: 'Per omplir la bossa, li punxen una vena del braç i no una artèria. Per quin motiu?',
        options: [
          'A la vena la sang va més a poc a poc i amb menys pressió, de tornada cap al cor',
          'A la vena hi ha més oxigen, i aquesta és la sang que necessiten els hospitals',
          "A la vena la sang surt del cor amb força, i així la bossa s'omple més de pressa",
          'A la vena no hi ha glòbuls vermells, només plasma, i és més fàcil de guardar'
        ],
        correct: 0,
        hints: [
          'Les artèries surten del cor i les venes hi tornen. On deu anar la sang amb més empenta?',
          "La sang de les venes del braç ja ha deixat l'oxigen als músculs: en porta més o menys?"
        ],
        figuraFeedback: {
          src: '/images/sa2-vasos-sanguinis.png',
          alt: "Artèria, capil·lar i vena: l'artèria té la paret gruixuda i porta la sang que surt del cor; la vena té la paret més prima i la torna al cor."
        },
        feedback: {
          correct: 'Molt bé. Les artèries porten la sang que surt del cor, amb molta pressió: una punxada sagnaria molt. Les venes la tornen al cor més a poc a poc i amb menys pressió, i són més superficials. Per això les analítiques i les donacions es fan de les venes.',
          wrong: 'Recorda: artèria = surt del cor, amb molta pressió i paret gruixuda; vena = torna al cor, amb poca pressió. I la sang de les venes del braç porta MENYS oxigen, perquè ja l\'ha deixat als músculs.'
        }
      },
      {
        id: 't7',
        oa: 'OA4',
        cas: 'B',
        text: 'Després de donar, li diuen que begui molta aigua aquell dia. Per què li va bé beure?',
        options: [
          'Perquè l\'aigua porta ferro i així fa glòbuls vermells nous aquell mateix dia',
          'Perquè el ronyó ha de fer molta orina per treure la sang que ha quedat a la bufeta',
          'Perquè ha perdut plasma, que és sobretot aigua, i així el volum de sang es refà',
          "Perquè l'aigua fa bategar el cor més a poc a poc i així no es mareja tant"
        ],
        correct: 2,
        hints: [
          'Quina part de la sang és la més abundant, i de què està feta sobretot?',
          'Els glòbuls vermells nous es fan en un dia o en setmanes?'
        ],
        feedback: {
          correct: 'Exacte. Més de la meitat de la sang és plasma, i el plasma és sobretot aigua: bevent, el volum es refà en poques hores. Els glòbuls vermells triguen setmanes, i per això cal esperar uns mesos per tornar a donar.',
          wrong: "Pensa en les capes de la sang: el plasma n'és més de la meitat i és sobretot aigua. Què recupera en Pol bevent? L'aigua no porta ferro, i la bufeta guarda orina, no sang."
        }
      },
      {
        id: 't8',
        oa: 'OA3',
        cas: 'C',
        text: "El gràfic és la FC de l'Arnau. La prova va del minut 0 al 6. Què passa en acabar (minuts 6 a 10) i per què?",
        chart: {
          tipus: 'linia',
          titol: "FC de l'Arnau durant la prova i després",
          serie: 'FC',
          unitat: 'bat/min',
          yMax: 200,
          nota: "Valors inventats per a l'exercici.",
          data: [
            { name: 'min 0', value: 74 },
            { name: 'min 2', value: 140 },
            { name: 'min 4', value: 166 },
            { name: 'min 6', value: 174, destacat: true },
            { name: 'min 8', value: 128 },
            { name: 'min 10', value: 96 }
          ]
        },
        options: [
          "Baixa de cop fins al repòs, perquè els músculs paren i ja no gasten gens d'oxigen",
          "Continua pujant, perquè el cor ha de recuperar l'energia que ha gastat",
          'Es manté a 174, perquè el cor no baixa fins que no ha menjat res',
          'Baixa a poc a poc: els músculs encara reben oxigen i treuen el CO₂ que han fet'
        ],
        correct: 3,
        hints: [
          'Mira els punts del minut 8 i del minut 10: ha tornat ja als 74 del principi?',
          'Quan pares de córrer, respires fort uns minuts. Per què el cos encara necessita oxigen?'
        ],
        feedback: {
          correct: 'Molt bé. És la fase de recuperació: la FC baixa però no de cop (174 → 128 → 96), perquè els músculs encara han de rebre oxigen i treure el CO₂ que han fabricat. Com més entrenat estàs, més ràpid baixa.',
          wrong: 'Mira els números: 174 al minut 6, 128 al 8 i 96 al 10. Baixa, però no de cop fins a 74. Els músculs encara necessiten oxigen un temps després de l\'esforç.'
        }
      },
      {
        id: 't9',
        oa: 'OA3',
        cas: 'C',
        text: "La Mireia entrena atletisme tres dies per setmana i l'Arnau no fa esport. Dos minuts després d'acabar, la FC de la Mireia ja és molt més baixa. Què indica?",
        chart: {
          tipus: 'barres',
          titol: "FC dos minuts després d'acabar la prova",
          serie: 'FC',
          unitat: 'bat/min',
          yMax: 160,
          nota: "Valors inventats per a l'exercici.",
          data: [
            { name: 'Arnau', value: 128 },
            { name: 'Mireia', value: 98, destacat: true }
          ]
        },
        options: [
          'Que el seu cor bomba més sang a cada batec i es recupera abans',
          "Que ha fet menys esforç que l'Arnau i per això no s'ha cansat gens",
          'Que el seu cor és més petit i per això batega menys vegades',
          'Que té menys glòbuls vermells i necessita menys oxigen'
        ],
        correct: 0,
        hints: [
          'Tots dos han fet la mateixa prova. Què té diferent la Mireia?',
          "Si a cada batec el cor envia més sang, quants batecs necessita per portar el mateix oxigen?"
        ],
        feedback: {
          correct: "Exacte. L'entrenament fa el cor més fort: a cada batec envia més sang, i per portar el mateix oxigen necessita menys batecs. Per això es recupera abans i té la FC de repòs més baixa.",
          wrong: "Tots dos han fet el mateix esforç. La diferència és l'entrenament: un cor entrenat és més fort (no més petit) i envia més sang a cada batec. Quantes vegades ha de bategar, doncs?"
        }
      },
      {
        id: 't10',
        oa: 'OA2',
        cas: 'C',
        text: 'Durant la prova, tots dos respiren molt més de pressa. Què aconsegueixen respirant més vegades per minut?',
        options: [
          "Refredar el cor i els músculs, que s'escalfen en treballar tan de pressa durant l'esforç",
          'Fer entrar més oxigen i treure més CO₂, el que fan els músculs en fer energia',
          'Fer entrar més glucosa pels pulmons per tenir més energia als músculs',
          "Treure per l'aire la urea que fan els músculs, abans que arribi al ronyó"
        ],
        correct: 1,
        hints: [
          'Què entra i què surt als alvèols?',
          "Recorda l'equació de la respiració cel·lular: quin gas necessiten els mitocondris, i quin fabriquen?"
        ],
        figuraFeedback: {
          src: '/images/sa2-circulacio-doble.png',
          alt: 'Circulació doble: als alvèols la sang agafa O₂ i deixa CO₂; a les cèl·lules musculars deixa O₂ i recull CO₂.'
        },
        feedback: {
          correct: 'Molt bé. Els mitocondris dels músculs gasten més oxigen i fan més CO₂ quan treballen. Respirant més de pressa entra més O₂ als alvèols i en surt més CO₂; el cor, bategant més, fa la resta del camí. La glucosa arriba per la digestió i la urea surt per l\'orina.',
          wrong: 'Glucosa + oxigen → CO₂ + aigua + energia. Si els músculs fan més energia, què necessiten més i què fabriquen més? Pels pulmons només entren i surten gasos.'
        }
      }
    ]
  },

  // Versió fàcil de l'autoavaluació (nivell C): frases curtes, imatge o
  // gràfic + «Per llegir» en línies curtes, 2-3 opcions, pistes, cap
  // escriptura llarga i cap emoji de part del cos.
  c: {
    checklist: [
      { id: 'c1', oa: 'OA2', icon: '🍞', text: "Sé que l'aliment passa a la sang a l'intestí prim." },
      { id: 'c2', oa: 'OA1', icon: '🔴', text: "Sé que els glòbuls vermells porten l'oxigen i que les plaquetes tapen les ferides." },
      { id: 'c3', oa: 'OA3', icon: '📈', text: 'Sé que quan faig esport el cor batega més de pressa, per portar més oxigen.' },
      { id: 'c4', oa: 'OA4', icon: '⚡', text: "Sé que en un reflex l'ordre la dona la medul·la espinal, sense pensar." },
      { id: 'c5', oa: 'OA4', icon: '⏩', text: "Sé que amb nervis el cor batega més ràpid (simpàtic, l'accelerador) i en repòs, més lent (parasimpàtic, el fre)." },
      { id: 'c6', oa: 'OA1', icon: '💧', text: "Sé que el ronyó neteja la sang i fa l'orina." },
      { id: 'c7', oa: 'OA4', icon: '✅', text: 'Sé donar un consell de salut concret: què he de fer, quant i quan.' }
    ],
    preguntes: [
      {
        id: 'p1', oa: 'OA2',
        img: '/images/sa2-vellositats.png',
        alt: "Paret de l'intestí prim amb molts plecs petits (vellositats) plens de vasos de sang.",
        llegir: ["L'intestí prim té molts plecs petits: les vellositats.", 'Dins de cada plec hi ha vasos de sang.', "Per aquí l'aliment passa a la sang."],
        text: "On passa l'aliment a la sang?",
        options: ["A l'intestí gros", "A l'intestí prim"],
        correct: 1,
        hints: ['Mira la imatge: quin òrgan té els plecs plens de vasos de sang?']
      },
      {
        id: 'p2', oa: 'OA2',
        llegir: ['Glúcids (pa, pasta, arròs): donen energia ràpida.', 'Proteïnes (ou, carn, llegums): construeixen i reparen el cos.'],
        text: "Abans d'un partit vull energia ràpida. Què menjo?",
        options: ['Un entrepà de pa', 'Un ou dur, sense res més'],
        correct: 0,
        hints: ["Llegeix el «Per llegir»: quin grup dona energia ràpida? El pa és d'aquest grup?"]
      },
      {
        id: 'p3', oa: 'OA1',
        img: '/images/sa2-frotis-sang.png',
        alt: 'Sang al microscopi. 1: glòbuls vermells. 2: glòbuls blancs. 3: plaquetes.',
        llegir: ["1 = glòbuls vermells: porten l'oxigen.", '2 = glòbuls blancs: defensen dels microbis.', '3 = plaquetes: tapen les ferides.'],
        text: "Quin número porta l'oxigen?",
        options: ['El número 3', 'El número 2', 'El número 1'],
        correct: 2,
        hints: ["Busca al «Per llegir» la paraula «oxigen». Quin número té al davant?"]
      },
      {
        id: 'p4', oa: 'OA1',
        llegir: ['Plaquetes: tapen les ferides.', 'Glòbuls blancs: defensen dels microbis.'],
        text: "M'he tallat el dit. Al cap d'una estona, la sang para sola. Qui ho fa?",
        options: ['Els glòbuls blancs', 'Les plaquetes'],
        correct: 1,
        hints: ['Tallar-se és fer-se una ferida. Qui tapa les ferides?']
      },
      {
        id: 'p5', oa: 'OA2',
        img: '/images/sa2-circulacio-doble.png',
        alt: 'La sang va del cor als pulmons, on agafa oxigen, i torna al cor per anar a tot el cos.',
        llegir: ['La sang va als pulmons.', "Allà agafa l'oxigen de l'aire i deixa el CO₂.", "Després porta l'oxigen a tot el cos."],
        text: 'La sang va als pulmons a buscar…',
        options: ['Oxigen', 'Aliment', 'Orina'],
        correct: 0,
        hints: ["Als pulmons hi entra l'aire. Què agafa la sang de l'aire?"]
      },
      {
        id: 'p6', oa: 'OA3',
        chart: {
          tipus: 'barres',
          titol: 'Batecs del cor en un minut',
          serie: 'Freqüència cardíaca',
          unitat: 'bat/min',
          yMax: 180,
          data: [
            { name: 'Assegut', value: 70 },
            { name: 'Corrent', value: 150, destacat: true }
          ]
        },
        llegir: ['Freqüència cardíaca (FC) = batecs del cor en un minut.', 'Quan corres, els músculs demanen més oxigen.'],
        text: 'Mira el gràfic. Quan corro, el cor…',
        options: ['Batega més a poc a poc', 'Batega igual', 'Batega més de pressa'],
        correct: 2,
        hints: ['Compara les dues barres. Quina és més alta: assegut o corrent?']
      },
      {
        id: 'p7', oa: 'OA4',
        img: '/images/sa2-arc-reflex.png',
        alt: 'Arc reflex: el dit toca una flama, el missatge va per un nervi fins a la medul·la espinal i torna pel nervi motor fins al múscul, que aparta la mà.',
        llegir: ['Un reflex és una resposta molt ràpida, sense pensar.', "L'ordre la dona la medul·la espinal.", 'El cervell ho sap després.'],
        text: "Toco una cosa que crema i aparto la mà sense pensar. Qui dona l'ordre?",
        options: ['El cervell, després de pensar-ho', 'La medul·la espinal'],
        correct: 1,
        hints: ['Llegeix la segona línia del «Per llegir».']
      },
      {
        id: 'p8', oa: 'OA4',
        llegir: [
          'El sistema autònom té un accelerador i un fre.',
          "Simpàtic = accelerador: prepara el cos per actuar.",
          'Parasimpàtic = fre: repòs i digestió.'
        ],
        text: "Abans d'un partit estic molt nerviós. El cor batega més ràpid i les pupil·les es fan grans. Quin sistema ho fa?",
        options: ['El simpàtic: accelera', 'El parasimpàtic: frena'],
        correct: 0,
        hints: ['Amb nervis, el cos es prepara per actuar. Quina línia del «Per llegir» ho diu?']
      },
      {
        id: 'p9', oa: 'OA4',
        llegir: [
          "Si bec poca aigua, l'orina surt fosca.",
          'Un bon consell diu QUÈ fer, QUANT i QUAN.',
          "«Cuida't» no és un consell: no diu què fer."
        ],
        text: "L'Ona passa 5 hores al sol, beu poca aigua i al vespre té l'orina fosca. Quin és el millor consell?",
        options: ['Que es cuidi més, en general', "Un got d'aigua cada hora", 'Que mengi més sal i sucre'],
        correct: 1,
        hints: ['Busca el consell que diu QUÈ ha de fer i QUAN. Llegeix la segona línia.']
      }
    ],
    completar: {
      id: 'k1', oa: 'OA4',
      llegir: ['La sang porta residus, com la urea.', 'Un òrgan neteja la sang.', "Els residus surten del cos amb aigua: és l'orina."],
      frase: "El {0} neteja la sang i fa l'{1}.",
      respostes: ['ronyó', 'orina'],
      banc: ['cor', 'ronyó', 'saliva', 'orina'],
      hints: [
        'La primera paraula és un òrgan. No és el cor: el cor bomba la sang.',
        "Llegeix l'última línia del «Per llegir»."
      ]
    }
  }
}
