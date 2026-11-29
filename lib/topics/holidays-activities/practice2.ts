import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER P3: Destinations, Preterite Activities & Weather
  // =========================================================================
  {
    id: "holidays-activities-p3",
    title: "Written Paper 3 — Destinations, Preterite Activities & Weather",
    questions: [
      {
        id: "holidays-activities-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Follow the 4-slot present holiday blueprint",
        marks: 3,
        question:
          "Translate into accurate Spanish:\n\n*Every year in August I go to the mountains by coach with my best friend.*",
        modelAnswer:
          "Todos los años en agosto voy a la montaña en autocar con mi mejor amigo.",
        markScheme: [
          {
            point:
              "Time marker, lowercase month & present verb (*Todos los años en agosto voy*).",
            keywords: ["todos los anos", "agosto", "voy"],
          },
          {
            point:
              "Destination (*a la montaña*) and bare coach transport (*en autocar*).",
            keywords: ["montana", "en autocar"],
          },
          {
            point:
              "Companion with singular possessive (*con mi mejor amigo / amiga*).",
            keywords: ["mejor amigo", "mejor amiga"],
          },
        ],
        hints: [
          "Keep Spanish months lowercase (*en agosto*) and use **en autocar** for long-distance coach.",
          "Check singular possessive agreement: *con mi mejor amigo / amiga*.",
        ],
        commonError:
          "Capitalising *Agosto*, adding an article (*en el autocar*), or using *autobús* (city bus) instead of *autocar* (long-distance coach).",
      },
      {
        id: "holidays-activities-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Contrast two seasons using al, en + vehicle and a pie",
        marks: 3,
        question:
          "Write **two sentences** in Spanish describing where you usually go in **winter** versus in **spring**. Include:\n- both seasons in lowercase\n- one masculine destination contraction (**a + el**)\n- one vehicle with the correct preposition plus walking (*on foot*).",
        modelAnswer:
          "En invierno voy al campo con mi familia en coche. En primavera prefiero ir a la ciudad en tren y explorar los monumentos a pie.",
        markScheme: [
          {
            point:
              "Mentions winter and/or spring routine (*en invierno / en primavera*).",
            keywords: ["en invierno", "en primavera"],
          },
          {
            point:
              "Accurate masculine contraction (*al campo / al norte / al sur / al extranjero / al pueblo / al lago*).",
            keywords: [
              "al campo",
              "al norte",
              "al sur",
              "al extranjero",
              "al pueblo",
              "al lago",
            ],
          },
          {
            point:
              "Includes *on foot* accurately (**a pie**) alongside a vehicle.",
            keywords: ["a pie"],
          },
        ],
        hints: [
          "Contract *a + el* before masculine places (*al campo, al norte, al pueblo*).",
          "Remember that vehicles take **en** (*en coche, en tren*), whereas *on foot* takes **a pie**.",
        ],
        commonError:
          "Writing *a el campo* without contracting to *al*, or writing *en pie* instead of *a pie*.",
      },
      {
        id: "holidays-activities-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Apply -car, -gar and -zar shields across four yo preterites",
        marks: 4,
        question:
          "Translate into accurate Spanish using the **preterite**:\n\n*Yesterday I arrived at the airport early, I looked for my suitcase, I paid by card and I crossed the border by bus.*",
        modelAnswer:
          "Ayer llegué temprano al aeropuerto, busqué mi maleta, pagué con tarjeta y crucé la frontera en autobús.",
        markScheme: [
          {
            point:
              "Accurate *-gar → -gué* for *llegar* (*Ayer llegué temprano al aeropuerto*).",
            keywords: ["llegue"],
          },
          {
            point:
              "Accurate *-car → -qué* for *buscar* (*busqué mi maleta*).",
            keywords: ["busque"],
          },
          {
            point:
              "Accurate *-gar → -gué* for *pagar* (*pagué con tarjeta*).",
            keywords: ["pague"],
          },
          {
            point:
              "Accurate *-zar → -cé* for *cruzar* (*crucé la frontera en autobús*).",
            keywords: ["cruce"],
          },
        ],
        hints: [
          "All four verbs (*llegar, buscar, pagar, cruzar*) require a *yo* preterite spelling shield before **-é**.",
          "Apply **-gar → -gué**, **-car → -qué**, and **-zar → -cé**, keeping the written accent on every final **-é**.",
        ],
        commonError:
          "Forgetting the spelling shield (*llegé, buscé, pagé, cruzé*) or omitting the accent on final *-é*.",
      },
      {
        id: "holidays-activities-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Shift a full nosotros routine from present to preterite",
        marks: 4,
        question:
          "Rewrite this present-tense diary entry completely in the **preterite**, replacing *Normalmente* with *El mes pasado* and keeping the same subject:\n\n*Normalmente mi hermana y yo vamos a Sevilla en tren, visitamos monumentos, comemos tapas y vemos un espectáculo.*",
        modelAnswer:
          "El mes pasado mi hermana y yo fuimos a Sevilla en tren, visitamos monumentos, comimos tapas y vimos un espectáculo.",
        markScheme: [
          {
            point: "Replaced *Normalmente* with *El mes pasado*.",
            keywords: ["el mes pasado"],
          },
          {
            point: "Shifted *vamos* to *nosotros* preterite **fuimos**.",
            keywords: ["fuimos"],
          },
          {
            point:
              "Shifted -ER *comemos* to preterite **comimos** (while keeping regular -AR *visitamos* unchanged).",
            keywords: ["comimos"],
          },
          {
            point: "Shifted *vemos* to *nosotros* preterite **vimos**.",
            keywords: ["vimos"],
          },
        ],
        hints: [
          "Remember that *nosotros* of regular **-AR** verbs (*visitamos*) stays identical in present and preterite, whereas **-ER** verbs switch from *-emos* to **-imos**!",
          "Use the irregular *nosotros* preterite forms of *ir* (**fuimos**) and *ver* (**vimos**).",
        ],
        commonError:
          "Leaving *comemos* or *vemos* in the present tense because *visitamos* did not change spelling.",
      },
      {
        id: "holidays-activities-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Conjugate third-person plural (-aron) preterite verbs",
        marks: 4,
        question:
          "Translate into accurate Spanish:\n\n*Last Saturday my parents travelled to Mallorca by ferry, swam in the sea, bought souvenirs and had a great time.*",
        modelAnswer:
          "El sábado pasado mis padres viajaron a Mallorca en ferri, nadaron en el mar, compraron recuerdos y lo pasaron genial.",
        markScheme: [
          {
            point:
              "Past time marker & *ellos* preterite of *viajar* + transport (*El sábado pasado mis padres viajaron a Mallorca en ferri*).",
            keywords: ["viajaron"],
          },
          {
            point: "*Ellos* preterite of *nadar* (*nadaron en el mar*).",
            keywords: ["nadaron"],
          },
          {
            point:
              "*Ellos* preterite of *comprar* + souvenirs (*compraron recuerdos*).",
            keywords: ["compraron"],
          },
          {
            point:
              "*Ellos* preterite reaction idiom (*lo pasaron genial / fenomenal / bomba / bien*).",
            keywords: ["pasaron"],
          },
        ],
        hints: [
          "*Mis padres* = **ellos**, so regular -AR preterite verbs take **-aron** with NO written accent.",
          "Remember to conjugate *pasarlo* for *ellos* too (**lo pasaron genial / fenomenal**).",
        ],
        commonError:
          "Using singular *-ó* (*viajó, nadó*) or *yo* (*lo pasé*) instead of plural *-aron* (*viajaron, lo pasaron*).",
      },
      {
        id: "holidays-activities-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Switch weather verbs cleanly across past, present and future",
        marks: 4,
        question:
          "Translate this three-day weather report into accurate Spanish:\n\n*Yesterday it was cloudy and there was a storm, today it is very windy, and tomorrow it is going to be good weather.*",
        modelAnswer:
          "Ayer estuvo nublado y hubo tormenta, hoy hace mucho viento y mañana va a hacer buen tiempo.",
        markScheme: [
          {
            point: "Past cloudy weather using *estar* (*Ayer estuvo nublado*).",
            keywords: ["estuvo nublado"],
          },
          {
            point:
              "Past storm using *haber* (*hubo tormenta / hubo una tormenta*).",
            keywords: ["hubo tormenta", "hubo una tormenta"],
          },
          {
            point:
              "Present windy weather with *mucho* (*hoy hace mucho viento*).",
            keywords: ["hace mucho viento"],
          },
          {
            point:
              "Future good weather (*mañana va a hacer buen tiempo* or *hará buen tiempo*).",
            keywords: ["va a hacer buen tiempo", "hara buen tiempo"],
          },
        ],
        hints: [
          "Match each weather phrase to its exact verb family: *estar* (*nublado*), *haber* (*tormenta*), and *hacer* (*viento, buen tiempo*).",
          "Use **mucho** (never *muy*) before the noun *viento*, and keep **a** in *va a hacer*.",
        ],
        commonError:
          "Writing *hizo nublado*, *hace muy viento*, or dropping *a* in *va a hacer buen tiempo*.",
      },
      {
        id: "holidays-activities-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Write a cohesive negative review with accurate agreement",
        marks: 4,
        question:
          "Write 2–3 sentences in Spanish describing a **disastrous** past holiday. You must include:\n- a travel problem (a delay, missed flight, or lost suitcase)\n- a negative past weather detail\n- a past opinion sentence agreeing accurately with **las vacaciones** or **el viaje**\n- a strong negative reaction idiom (*I had an awful time* or *it was a disaster*).",
        modelAnswer:
          "El año pasado nuestro vuelo tuvo un retraso de tres horas y perdí mi maleta en el aeropuerto. Además, llovió todos los días e hizo mucho frío. Por eso, las vacaciones fueron aburridas y lo pasé fatal; fue un desastre.",
        markScheme: [
          {
            point:
              "Past travel problem (*tuvo un retraso / perdí el vuelo / perdimos el ferri / perdí mi maleta*).",
            keywords: ["retraso", "perdi", "perdimos", "maleta"],
          },
          {
            point:
              "Negative past weather (*llovió / nevó / hizo mal tiempo / hizo frío / hubo tormenta / estuvo nublado*).",
            keywords: [
              "llovio",
              "nevo",
              "mal tiempo",
              "frio",
              "tormenta",
              "nublado",
            ],
          },
          {
            point:
              "Accurate verb and adjective agreement (*las vacaciones fueron…* or *el viaje fue…*).",
            keywords: [
              "fueron",
              "fue largo",
              "fue aburrido",
              "fue caro",
              "fue horrible",
              "fue malo",
            ],
          },
          {
            point:
              "Strong negative past reaction (*lo pasé fatal / lo pasé mal / lo pasamos fatal / un desastre*).",
            keywords: [
              "pase fatal",
              "pase mal",
              "pasamos fatal",
              "pasamos mal",
              "un desastre",
            ],
          },
        ],
        hints: [
          "Use preterite verbs for every past setback (*tuvo, perdí, llovió, hizo*).",
          "Check agreement carefully: *las vacaciones **fueron** aburridas* (fem. pl.) vs *el viaje **fue** largo* (masc. sg.).",
        ],
        commonError:
          "Writing *las vacaciones fue aburrido* or leaving *lo paso fatal* in the present tense instead of preterite *lo pasé fatal*.",
      },
      {
        id: "holidays-activities-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "holiday-activities-preterite",
        strategy: "Build an authentic tú/yo preterite Q&A dialogue",
        marks: 4,
        question:
          "Write a short 4-line Spanish dialogue (two questions and two answers) between you and a friend about a **past** beach holiday. Include:\n- accurate Spanish inverted question marks\n- at least two **tú** preterite verbs in the questions\n- at least one irregular **yo** preterite verb (*fui, hice, vi, tuve*) in the replies\n- at least one accented regular or *-car/-gar* **yo** preterite verb in the replies.",
        modelAnswer:
          "— ¿Adónde fuiste el verano pasado?\n— Fui a Menorca con mi familia y nadé en el mar todos los días.\n— ¿Qué comiste allí y qué hiciste por la tarde?\n— Comí paella deliciosa, saqué fotos e hice vela en la costa.",
        markScheme: [
          {
            point: "Uses Spanish inverted question mark (**¿**) accurately.",
            keywords: ["¿"],
          },
          {
            point:
              "Accurate *tú* preterite verb without trailing *-s* (*fuiste / hiciste / comiste / visitaste / nadaste / viste / sacaste*).",
            keywords: [
              "fuiste",
              "hiciste",
              "comiste",
              "visitaste",
              "nadaste",
              "viste",
              "sacaste",
              "viajaste",
            ],
          },
          {
            point:
              "Accurate irregular *yo* preterite reply without false accents (*fui / hice / vi / tuve*).",
            keywords: ["fui", "hice", "vi", "tuve"],
          },
          {
            point:
              "Accurate regular or *-car/-gar* *yo* preterite reply (*nadé / comí / bebí / visité / saqué / jugué / tomé / compré / probé*).",
            keywords: [
              "nade",
              "comi",
              "bebi",
              "visite",
              "saque",
              "jugue",
              "tome",
              "compre",
              "probe",
            ],
          },
        ],
        hints: [
          "Open each question with **¿** and keep *tú* preterites free of extra *-s* (*¿Adónde fuiste? ¿Qué hiciste / comiste?*).",
          "In your replies, pair an unaccented irregular (*fui, hice, vi*) with an accented regular or *-car/-gar* verb (*nadé, comí, saqué, jugué*).",
        ],
        commonError:
          "Adding a final *-s* to *tú* preterite questions (*fuistes, comistes*), omitting *¿*, or writing an accent on *fui*.",
      },
      {
        id: "holidays-activities-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "destinations-transport",
        strategy: "Audit five destination, transport and possessive errors",
        marks: 5,
        question:
          "A student's draft holiday note contains **five** grammar and spelling mistakes:\n\n*«En Agosto voy a el extranjero en el tren con mi padres. Allí paseo en pie.»*\n\nRewrite the full corrected note in 100% accurate Spanish.",
        modelAnswer:
          "En agosto voy al extranjero en tren con mis padres. Allí paseo a pie.",
        markScheme: [
          {
            point: "Fixed capitalised *En Agosto* → lowercase **En agosto**.",
            keywords: ["en agosto"],
          },
          {
            point: "Contracted *a el extranjero* → **al extranjero**.",
            keywords: ["al extranjero"],
          },
          {
            point: "Dropped article in *en el tren* → **en tren**.",
            keywords: ["en tren"],
          },
          {
            point: "Made possessive plural: *mi padres* → **mis padres**.",
            keywords: ["mis padres"],
          },
          {
            point: "Fixed transport exception: *en pie* → **a pie**.",
            keywords: ["a pie"],
          },
        ],
        hints: [
          "Check every single noun phrase in order: month capitalisation, *a + el* contraction, bare transport noun, possessive agreement, and *on foot*.",
          "Remember that Spanish months stay lowercase, *a + el* always fuses into *al*, and *on foot* uses **a**.",
        ],
        commonError:
          "Spotting *al extranjero* and *a pie* while missing either *en el tren → en tren* or singular *mi padres → mis padres*.",
      },
      {
        id: "holidays-activities-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Reply to all prompt questions using past highlight & lowlight",
        marks: 5,
        question:
          "Read Mateo's message and write a 50–65 word reply in Spanish in the **preterite**:\n\n*«¡Hola! El verano pasado fui a Italia con mis padres y lo pasé bomba. ¿Adónde fuiste tú las últimas vacaciones, cómo viajaste, qué actividades hiciste y qué fue lo mejor y lo peor del viaje?»*\n\nAnswer ALL five parts of Mateo's message accurately.",
        modelAnswer:
          "¡Hola Mateo! Las últimas vacaciones fui a Grecia con mi familia y viajamos en avión. Allí nadé en el mar, visité monumentos antiguos y probé platos típicos deliciosos. Lo mejor fue que hizo mucho sol todos los días; sin embargo, lo peor fue que nuestro vuelo tuvo un retraso de dos horas. A pesar de todo, las vacaciones fueron inolvidables.",
        markScheme: [
          {
            point:
              "States past destination using preterite of *ir* (*fui a / fui al / fuimos a / fuimos al*).",
            keywords: ["fui a", "fui al", "fuimos a", "fuimos al"],
          },
          {
            point:
              "States transport accurately with *en* + bare vehicle (*en avión / en tren / en coche / en barco / en ferri / en autocar*).",
            keywords: [
              "en avion",
              "en tren",
              "en coche",
              "en barco",
              "en ferri",
              "en autocar",
            ],
          },
          {
            point:
              "Describes specific past activities in the preterite (*nadé / visité / saqué / comí / probé / hice / jugué / buceé / tomé*).",
            keywords: [
              "nade",
              "visite",
              "saque",
              "comi",
              "probe",
              "hice",
              "jugue",
              "bucee",
              "tome",
            ],
          },
          {
            point:
              "Includes the trip highlight (*lo mejor fue que* + preterite).",
            keywords: ["lo mejor fue que"],
          },
          {
            point:
              "Includes the trip lowlight (*lo peor fue que* + preterite) linked with contrast.",
            keywords: ["lo peor fue que"],
          },
        ],
        hints: [
          "Tick off every question Mateo asks: where you went → how you travelled → activities → best thing → worst thing.",
          "Pair *lo mejor fue que…* and *sin embargo, lo peor fue que…* with preterite verbs like *hizo, llovió, tuvo, perdí*.",
        ],
        commonError:
          "Forgetting to answer one of the five questions (often the transport mode or the lowlight) or slipping back into present tense.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER P4: Future Plans, Opinions & Multi-Tense Writing
  // =========================================================================
  {
    id: "holidays-activities-p4",
    title: "Written Paper 4 — Future Plans, Opinions & Multi-Tense Writing",
    questions: [
      {
        id: "holidays-activities-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "future-holiday-plans",
        strategy: "Build two ellos immediate future clauses with van a + infinitive",
        marks: 3,
        question:
          "Translate into accurate Spanish using the **immediate future**:\n\n*This weekend my friends are going to go to the coast and they are going to play volleyball.*",
        modelAnswer:
          "Este fin de semana mis amigos van a ir a la costa y van a jugar al voleibol.",
        markScheme: [
          {
            point:
              "Time marker and plural subject (*Este fin de semana mis amigos*).",
            keywords: ["este fin de semana", "mis amigos"],
          },
          {
            point:
              "First immediate future clause (*van a ir a la costa*, keeping *a* + infinitive *ir*).",
            keywords: ["van a ir", "a la costa"],
          },
          {
            point:
              "Second immediate future clause (*van a jugar al voleibol*).",
            keywords: ["van a jugar", "voleibol"],
          },
        ],
        hints: [
          "For *mis amigos* (*ellos*), use **van + a + infinitive** in BOTH clauses.",
          "Remember *to play volleyball* is **jugar al voleibol** (*a + el = al*).",
        ],
        commonError:
          "Dropping *a* (*van ir / van jugar*) or conjugating the second verb (*van a juegan*).",
      },
      {
        id: "holidays-activities-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "future-holiday-plans",
        strategy: "Combine me gustaría + infinitive with regular simple future",
        marks: 3,
        question:
          "Translate into accurate Spanish using **me gustaría** and the **simple future**:\n\n*In the future I would like to visit Japan, and I will try traditional dishes and take lots of photos.*",
        modelAnswer:
          "En el futuro me gustaría visitar Japón, y probaré platos típicos y sacaré muchas fotos.",
        markScheme: [
          {
            point:
              "Wish + infinitive + country (*En el futuro me gustaría visitar Japón*, no *a* before *Japón*).",
            keywords: ["me gustaria visitar", "japon"],
          },
          {
            point:
              "First *yo* simple future verb (*probaré platos típicos*).",
            keywords: ["probare"],
          },
          {
            point: "Second *yo* simple future verb (*sacaré muchas fotos*).",
            keywords: ["sacare"],
          },
        ],
        hints: [
          "Leave *visitar* in the infinitive after *me gustaría*, and omit *a* before *Japón*.",
          "Attach **-é** to the full infinitives *probar* and *sacar* (no *-car* change in the simple future!).",
        ],
        commonError:
          "Writing *me gustaría visito*, adding *a* before *Japón*, or unnecessarily changing *c* to *qu* in *sacaré*.",
      },
      {
        id: "holidays-activities-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Convert immediate future to regular and irregular simple future",
        marks: 4,
        question:
          "Rewrite this entire immediate-future plan in the **simple future**, keeping all four subjects identical:\n\n*El próximo verano voy a viajar a Grecia, voy a hacer vela, vamos a tener buen tiempo y mis primos van a salir por la noche.*",
        modelAnswer:
          "El próximo verano viajaré a Grecia, haré vela, tendremos buen tiempo y mis primos saldrán por la noche.",
        markScheme: [
          {
            point: "Regular *yo* simple future of *viajar* (**viajaré**).",
            keywords: ["viajare"],
          },
          {
            point:
              "Irregular *yo* simple future of *hacer* (**haré**, stem *har-*).",
            keywords: ["hare"],
          },
          {
            point:
              "Irregular *nosotros* simple future of *tener* (**tendremos**, stem *tendr-*, no accent).",
            keywords: ["tendremos"],
          },
          {
            point:
              "Irregular *ellos* simple future of *salir* (**saldrán**, stem *saldr-* + *-án*).",
            keywords: ["saldran"],
          },
        ],
        hints: [
          "Keep *viajar* full (**viajaré**), and recall the three irregular simple future stems: **har-**, **tendr-**, and **saldr-**.",
          "Put accents on **-é** and **-án**, but leave **-emos** (**tendremos**) with NO written accent.",
        ],
        commonError:
          "Writing regularised *haceré / teneremos / salirán* or putting a false accent on *tendrémos*.",
      },
      {
        id: "holidays-activities-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Agree adjectives separately with feminine la playa and masculine el viaje",
        marks: 4,
        question:
          "Translate into accurate Spanish:\n\n*In my opinion, the beach was quiet and beautiful; however, the coach journey was very long and boring.*",
        modelAnswer:
          "En mi opinión, la playa fue tranquila y preciosa; sin embargo, el viaje en autocar fue muy largo y aburrido.",
        markScheme: [
          {
            point: "Opinion starter (*En mi opinión*).",
            keywords: ["en mi opinion"],
          },
          {
            point:
              "Feminine singular agreement on *la playa* (*la playa fue tranquila y preciosa / bonita*).",
            keywords: ["tranquila", "preciosa", "bonita"],
          },
          {
            point: "Contrast connective (*sin embargo*).",
            keywords: ["sin embargo"],
          },
          {
            point:
              "Masculine singular agreement on *el viaje en autocar* (*el viaje en autocar fue muy largo y aburrido*).",
            keywords: ["largo", "aburrido"],
          },
        ],
        hints: [
          "Match feminine singular **-a** to *la playa* (*tranquila, preciosa*) and masculine singular **-o** to *el viaje* (*largo, aburrido*).",
          "Remember *coach* is **autocar** and *however* is **sin embargo**.",
        ],
        commonError:
          "Leaving *tranquilo / precioso* in the masculine form after *la playa*, or using *fui* instead of *fue*.",
      },
      {
        id: "holidays-activities-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Give practical airport and packing advice using topic vocab",
        marks: 4,
        question:
          "Write 3–4 sentences in Spanish giving practical travel advice to a friend flying abroad for the first time. Mention:\n- two essential airport items (e.g. passport, boarding pass, luggage)\n- arriving early to avoid missing the flight or facing delays\n- one sunny-weather item to pack (sun cream or sunglasses)\n- a reason or consequence connective (*porque / así que / por eso*).",
        modelAnswer:
          "Para viajar al extranjero en avión, necesitas llevar el pasaporte y la tarjeta de embarque. También es importante llegar temprano al aeropuerto para no perder el vuelo. Además, lleva crema solar y gafas de sol porque en la costa siempre hace mucho sol.",
        markScheme: [
          {
            point:
              "Names airport travel items (*pasaporte / tarjeta de embarque / equipaje / maleta*).",
            keywords: ["pasaporte", "tarjeta de embarque"],
          },
          {
            point:
              "Gives airport timing advice (*aeropuerto / temprano / perder el vuelo / retraso*).",
            keywords: ["aeropuerto", "perder el vuelo", "temprano", "retraso"],
          },
          {
            point:
              "Includes sunny-weather packing item (*crema solar / gafas de sol*).",
            keywords: ["crema solar", "gafas de sol"],
          },
          {
            point:
              "Justifies advice with a reason or consequence connective (*porque / ya que / así que / por eso*).",
            keywords: ["porque", "ya que", "asi que", "por eso"],
          },
        ],
        hints: [
          "Use key travel nouns from the guide: *el pasaporte, la tarjeta de embarque, el aeropuerto, perder el vuelo*.",
          "Pair *la crema solar* or *las gafas de sol* with a weather reason (*porque hace mucho sol*).",
        ],
        commonError:
          "Writing *el gafa de sol* in the singular instead of plural *las gafas de sol*, or forgetting *al* in *al aeropuerto / al extranjero*.",
      },
      {
        id: "holidays-activities-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Combine immediate future, future weather, simple future and wish",
        marks: 4,
        question:
          "Write a 3-sentence Spanish holiday plan for **next Easter**. You must include:\n- where you and your family are going to go and by what transport (**immediate future**)\n- what the weather is going to be like (**future weather**)\n- two activities you **will** do (**simple future**)\n- one personal wish using **I would like to…** + infinitive.",
        modelAnswer:
          "En Semana Santa mi familia y yo vamos a ir al sur de España en tren. Va a hacer buen tiempo y mucho sol, así que nadaremos en el mar y visitaremos monumentos históricos. Además, me gustaría probar platos típicos en Sevilla.",
        markScheme: [
          {
            point:
              "Immediate future travel plan (*vamos a ir / vamos a viajar / voy a ir / voy a viajar*) + transport.",
            keywords: [
              "vamos a ir",
              "vamos a viajar",
              "voy a ir",
              "voy a viajar",
            ],
          },
          {
            point:
              "Future weather phrase (*va a hacer / hará / va a estar / va a llover / va a nevar*).",
            keywords: [
              "va a hacer",
              "hara",
              "va a estar",
              "va a llover",
              "va a nevar",
            ],
          },
          {
            point:
              "Simple future activity verb (*nadaremos / visitaremos / comeremos / haremos / probaremos / nadaré / visitaré / haré*).",
            keywords: [
              "nadaremos",
              "visitaremos",
              "comeremos",
              "haremos",
              "probaremos",
              "sacaremos",
              "nadare",
              "visitare",
              "hare",
              "probare",
            ],
          },
          {
            point: "Wish clause using *me gustaría* + infinitive.",
            keywords: ["me gustaria"],
          },
        ],
        hints: [
          "Open with *En Semana Santa mi familia y yo vamos a ir…* and follow with *Va a hacer buen tiempo / mucho sol*.",
          "Include at least one true simple future verb (*-emos / -é*) and finish with *me gustaría + infinitive*.",
        ],
        commonError:
          "Using only *ir a + infinitive* throughout and forgetting to include a true simple future verb.",
      },
      {
        id: "holidays-activities-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Fuse choppy notes using contrast, addition and consequence connectives",
        marks: 4,
        question:
          "Upgrade these four choppy notes into **two cohesive Year 9 Spanish sentences** using at least three connectives (e.g. *aunque, sin embargo, además, por eso, porque*):\n\n1. *El verano pasado fui a Francia.*\n2. *Llovió dos días.*\n3. *Visité París y saqué muchas fotos.*\n4. *Lo pasé fenomenal.*",
        modelAnswer:
          "Aunque llovió dos días cuando fui a Francia en agosto, visité París y además saqué muchísimas fotos. Por eso, lo pasé fenomenal porque la capital fue inolvidable.",
        markScheme: [
          {
            point: "Contrast connective (*aunque / sin embargo / pero*).",
            keywords: ["aunque", "sin embargo", "pero"],
          },
          {
            point: "Addition connective (*además / también*).",
            keywords: ["ademas", "tambien"],
          },
          {
            point:
              "Consequence or reason connective (*por eso / así que / porque / ya que*).",
            keywords: ["por eso", "asi que", "porque", "ya que"],
          },
          {
            point:
              "Preserves accurate accented preterite verbs (*visité / saqué / llovió / lo pasé*).",
            keywords: ["visite", "saque", "llovio", "pase"],
          },
        ],
        hints: [
          "Link the rain to the sightseeing with a contrast word like **Aunque** (*Although*) or **sin embargo** (*however*).",
          "Add a second positive activity with **además** and close the verdict with **Por eso** or **porque**.",
        ],
        commonError:
          "Using *porque* instead of *aunque / sin embargo* before the rain, or dropping accents on *llovió / visité / saqué / pasé*.",
      },
      {
        id: "holidays-activities-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Spot and fix five multi-tense holiday traps in one passage",
        marks: 5,
        question:
          "Spot and correct ALL **five** grammar mistakes in this student's draft, writing the clean Spanish paragraph in full:\n\n*«Siempre voy a el campo y camino en pie. Ayer hizo muy calor. Las vacaciones fue estupendo. En julio vamos viajar a Grecia.»*",
        modelAnswer:
          "Siempre voy al campo y camino a pie. Ayer hizo mucho calor. Las vacaciones fueron estupendas. En julio vamos a viajar a Grecia.",
        markScheme: [
          {
            point: "Fixed *a el campo* → **al campo** (*a + el = al*).",
            keywords: ["al campo"],
          },
          {
            point: "Fixed *en pie* → **a pie** (*on foot* exception).",
            keywords: ["a pie"],
          },
          {
            point:
              "Fixed *muy calor* → **mucho calor** (*mucho* before weather noun).",
            keywords: ["mucho calor"],
          },
          {
            point:
              "Fixed *fue estupendo* → **fueron estupendas** (feminine plural agreement with *las vacaciones*).",
            keywords: ["fueron estupendas"],
          },
          {
            point:
              "Fixed *vamos viajar* → **vamos a viajar** (kept **a** in immediate future).",
            keywords: ["vamos a viajar"],
          },
        ],
        hints: [
          "Audit each sentence one by one: contraction + walking phrase (Sentence 1), weather modifier (Sentence 2), feminine plural agreement (Sentence 3), immediate future link word (Sentence 4).",
          "Remember that *las vacaciones* requires BOTH a plural verb (**fueron**) AND a feminine plural adjective (**estupendas**).",
        ],
        commonError:
          "Changing *fue* to *fueron* while leaving *estupendo* in the masculine singular instead of feminine plural *estupendas*.",
      },
      {
        id: "holidays-activities-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "future-holiday-plans",
        strategy: "Translate a 3-tense paragraph with plural destinations and irregular futures",
        marks: 5,
        question:
          "Translate into accurate Spanish:\n\n*Usually we travel to Portugal by car, but last summer we flew to the Balearic Islands because it was sunny every day. Next year I will go out with my cousins in Barcelona and we will do water sports.*",
        modelAnswer:
          "Normalmente viajamos a Portugal en coche, pero el verano pasado volamos a las Islas Baleares porque hizo sol todos los días. El año que viene saldré con mis primos en Barcelona y haremos deportes acuáticos.",
        markScheme: [
          {
            point:
              "Present routine with transport (*Normalmente viajamos a Portugal en coche*).",
            keywords: ["viajamos", "en coche"],
          },
          {
            point:
              "Preterite flight to plural islands (*volamos a las Islas Baleares*).",
            keywords: ["volamos", "a las islas baleares"],
          },
          {
            point:
              "Past sunny weather (*porque hizo sol / hizo mucho sol todos los días*).",
            keywords: ["hizo sol", "hizo mucho sol"],
          },
          {
            point:
              "Irregular *yo* simple future of *salir* (**saldré** + *con mis primos*).",
            keywords: ["saldre"],
          },
          {
            point:
              "Irregular *nosotros* simple future of *hacer* (**haremos** *deportes acuáticos*, or *practicaremos*).",
            keywords: ["haremos", "practicaremos"],
          },
        ],
        hints: [
          "*Islas Baleares* is feminine plural (**a las Islas Baleares**), and *it was sunny* in the past is **hizo sol**.",
          "Use the irregular simple future stems **saldr-** (*saldré*) and **har-** (*haremos*, no accent on *-emos*!).",
        ],
        commonError:
          "Writing *saliré / haceremos* instead of irregular *saldré / haremos*, or using *hace sol* in a past-tense clause.",
      },
      {
        id: "holidays-activities-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Write an extended 4-tense pen-friend email covering all six criteria",
        marks: 6,
        question:
          "Write a 70–90 word Spanish email to a Spanish pen-friend about your holidays. Cover ALL SIX points:\n1. Your usual holiday routine (**present**: destination, transport and companions).\n2. A specific past trip (**preterite**) using at least one irregular verb and one *-car / -gar / -zar* verb.\n3. What the weather was like on that past trip (**past weather**).\n4. A balanced evaluation stating the best thing about the trip plus a contrast (*however / although*).\n5. A definite plan for your next break (**immediate future**).\n6. A longer-term travel dream combining a wish (*I would like…*) and a **simple future** verb.",
        modelAnswer:
          "¡Hola Lucía! Todos los años en verano voy de vacaciones al sur de España con mis padres en tren porque es cómodo y ecológico. Sin embargo, el año pasado fui a Mallorca con mis amigos en avión. Allí saqué muchísimas fotos, jugué al voleibol y comí paella. Lo mejor fue que hizo mucho sol cada día, aunque lo peor fue que perdí mi tarjeta de embarque en el aeropuerto. En Semana Santa vamos a descansar en el campo, y en el futuro me gustaría conocer América Latina; viajaré a Costa Rica y haré senderismo porque las vacaciones allí serán inolvidables.",
        markScheme: [
          {
            point:
              "Present routine with destination, transport or companions (*todos los años / normalmente + voy / vamos*).",
            keywords: ["todos los anos", "normalmente", "voy", "vamos"],
          },
          {
            point:
              "Accurate *-car / -gar / -zar* preterite verb (*saqué / jugué / practiqué / llegué / crucé / pagué / busqué / empecé*).",
            keywords: [
              "saque",
              "jugue",
              "practique",
              "llegue",
              "cruce",
              "pague",
              "busque",
              "empece",
            ],
          },
          {
            point:
              "Past weather detail (*hizo / llovió / nevó / estuvo nublado / hubo tormenta*).",
            keywords: ["hizo", "llovio", "nevo", "nublado", "tormenta"],
          },
          {
            point:
              "Balanced evaluation using *lo mejor fue que* (with contrast).",
            keywords: ["lo mejor fue que"],
          },
          {
            point:
              "Definite immediate future plan (*voy a / vamos a* + infinitive).",
            keywords: ["voy a", "vamos a"],
          },
          {
            point:
              "Long-term ambition with *me gustaría* and a simple future verb (*viajaré / haré / visitaré / iré / probaré / tendré / saldré / nadaré*).",
            keywords: [
              "viajare",
              "hare",
              "visitare",
              "ire",
              "probare",
              "tendre",
              "saldre",
              "nadare",
            ],
          },
        ],
        hints: [
          "Map one mini-paragraph to each time frame: Present → Preterite (+ weather + highlight/contrast) → Immediate Future → Simple Future + *me gustaría*.",
          "Include an irregular preterite (*fui / hice / vi*) and a spelling-shield verb (*saqué / jugué / llegué / crucé*), then audit every accent and *las vacaciones* agreement.",
        ],
        commonError:
          "Missing one of the four tenses (especially dropping the simple future after writing the immediate future) or omitting accents on *-é / -ó / -í*.",
      },
    ],
  },
];
