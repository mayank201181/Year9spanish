import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER M1: Places of Interest, Accommodation & Room Types
  // =========================================================================
  {
    id: "hotels-places-reviews-m1",
    title: "MCQ Paper 1 — Places of Interest & Accommodation Basics",
    questions: [
      {
        id: "hotels-places-reviews-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "places-of-interest",
        strategy: "Use infinitive after se puede",
        question:
          "Complete the sightseeing recommendation accurately: *En Toledo se puede ___ la catedral y el alcázar.*",
        options: ["visito", "visitar", "visité", "visitas"],
        answerIndex: 1,
        hints: [
          "What verb form ALWAYS follows *se puede* (*you can*)?",
        ],
        explanation:
          "**Se puede** is followed directly by an **infinitive**: **se puede visitar**. Conjugated forms like *visito, visité* or *visitas* are incorrect after a modal.",
      },
      {
        id: "hotels-places-reviews-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "places-of-interest",
        strategy: "Había never adds -n for plural nouns",
        question:
          "How do you translate *In the old town there were many ancient ruins* into accurate Spanish?",
        options: [
          "En el casco antiguo había muchas ruinas antiguas.",
          "En el casco antiguo habían muchas ruinas antiguas.",
          "En el casco antiguo hay muchas ruinas antiguas.",
          "En el casco antiguo hubo muchas ruinas antiguos.",
        ],
        answerIndex: 0,
        hints: [
          "Does **había** (*there was / there were*) change when followed by a plural noun?",
        ],
        explanation:
          "**Había** is invariable — it stays **había** for both singular and plural nouns (NEVER *habían*!). Also *las ruinas* is feminine plural (**antiguas**).",
      },
      {
        id: "hotels-places-reviews-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "places-of-interest",
        strategy: "Contract a + el → al and de + el → del",
        question:
          "Fill both gaps accurately: *Fuimos ___ castillo medieval y sacamos fotos ___ mercado.*",
        options: [
          "a el … de el",
          "al … de la",
          "al … del",
          "a la … del",
        ],
        answerIndex: 2,
        hints: [
          "Both *el castillo* and *el mercado* are masculine singular.",
          "Remember BOTH mandatory contractions: *a + el* and *de + el*.",
        ],
        explanation:
          "Both *castillo* and *mercado* are masculine singular, so *a + el* contracts to **al** and *de + el* contracts to **del**.",
      },
      {
        id: "hotels-places-reviews-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hotel-types-facilities",
        strategy: "Match accommodation vocabulary accurately",
        question:
          "Which Spanish phrase means *a youth hostel*?",
        options: [
          "una casa rural",
          "un parador antiguo",
          "un apartamento turístico",
          "un albergue juvenil",
        ],
        answerIndex: 3,
        hints: [
          "Think of the adjective *juvenil* (youth) and the noun *albergue*.",
        ],
        explanation:
          "**Un albergue juvenil** is a youth hostel. *Una casa rural* is a rural guesthouse, *un apartamento turístico* is a holiday flat, and *un parador* is a historic state-run hotel.",
      },
      {
        id: "hotels-places-reviews-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Keep reflexive pronoun with alojarse",
        question:
          "How do you say *Last summer I stayed in a five-star hotel* using **alojarse**?",
        options: [
          "El verano pasado me alojé en un hotel de cinco estrellas.",
          "El verano pasado alojé en un hotel de cinco estrellas.",
          "El verano pasado me alojo en un hotel de cinco estrellas.",
          "El verano pasado se alojé en un hotel de cinco estrellas.",
        ],
        answerIndex: 0,
        hints: [
          "*Alojarse* is reflexive — which pronoun matches *yo*?",
          "Check that the verb is in the **preterite** (*el verano pasado*), not present.",
        ],
        explanation:
          "For *yo* in the preterite, *alojarse* is **me alojé**. Dropping *me*, using *se*, or keeping present *me alojo* are all errors.",
      },
      {
        id: "hotels-places-reviews-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Distinguish board types (media pensión vs pensión completa)",
        question:
          "Read the booking confirmation: *«Habitación familiar en media pensión con vistas al mar.»* What meals are included in **media pensión**?",
        options: [
          "Only breakfast each morning.",
          "Half board (breakfast and one main meal).",
          "Full board (all three meals plus snacks).",
          "Self-catering with no meals provided.",
        ],
        answerIndex: 1,
        hints: [
          "*Media* means *half* (*half board*), whereas *completa* means *full*.",
          "Compare *alojamiento y desayuno* (B&B), *media pensión*, and *pensión completa*.",
        ],
        explanation:
          "**Media pensión** is **half board** (breakfast plus dinner or lunch). *Alojamiento y desayuno* is bed & breakfast, and *pensión completa* is full board.",
      },
      {
        id: "hotels-places-reviews-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Check plural spelling of habitación",
        question:
          "Which phrase is spelled with 100% accurate Spanish accents and gender agreement?",
        options: [
          "dos habitaciónes dobles",
          "dos habitaciones doblos",
          "dos habitaciones dobles",
          "dos habitación dobles",
        ],
        answerIndex: 2,
        hints: [
          "Nouns ending in **-ción** drop their written accent when adding **-es**.",
          "Does the adjective *doble* end in *-e* for both masculine and feminine?",
        ],
        explanation:
          "Singular *habitación* drops its accent in the plural: **habitaciones**, and *doble* becomes **dobles** → **dos habitaciones dobles**.",
      },
      {
        id: "hotels-places-reviews-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "PARA nights, POR price",
        question:
          "Fill BOTH prepositions accurately: *Quisiera reservar una habitación individual ___ tres noches. ¿Cuánto cuesta ___ noche?*",
        options: [
          "por … para",
          "en … por",
          "para … en",
          "para … por",
        ],
        answerIndex: 3,
        hints: [
          "Remember the mnemonic: **PARA** nights, **POR** price!",
          "Booking duration uses *para*; rate per night uses *por*.",
        ],
        explanation:
          "In Spanish hotel bookings, use **para** for the intended length of stay (**para tres noches**) and **por** for the nightly rate (**por noche**).",
      },
      {
        id: "hotels-places-reviews-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Use estar for temporary dirty/broken conditions",
        question:
          "Which complaint sentence uses **ser** and **estar** accurately?",
        options: [
          "Perdone, la habitación está sucia y el aire acondicionado está roto.",
          "Perdone, la habitación es sucia y el aire acondicionado es roto.",
          "Perdone, la habitación está sucio y el aire acondicionado está rota.",
          "Perdone, la habitación es sucio y el aire acondicionado está roto.",
        ],
        answerIndex: 0,
        hints: [
          "Being dirty (*sucia*) or broken (*roto*) is a temporary condition — does that take *ser* or *estar*?",
          "Check gender agreement: *la habitación* (fem.) and *el aire acondicionado* (masc.).",
        ],
        explanation:
          "Temporary states always use **estar**, with exact gender agreement: **la habitación está sucia** (fem.) and **el aire acondicionado está roto** (masc.).",
      },
      {
        id: "hotels-places-reviews-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Agree faltar with the missing noun",
        question:
          "Complete both hotel complaints accurately: *En el baño ___ una toalla y en la cama ___ dos almohadas.*",
        options: [
          "faltan … falta",
          "falta … faltan",
          "falta … falta",
          "faltan … faltan",
        ],
        answerIndex: 1,
        hints: [
          "*Faltar* works like *gustar*: match the verb to the missing item(s)!",
          "One towel (*una toalla*) is singular; two pillows (*dos almohadas*) is plural.",
        ],
        explanation:
          "**Falta** agrees with singular *una toalla*, while **faltan** agrees with plural *dos almohadas*.",
      },
      {
        id: "hotels-places-reviews-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Recognise common hotel problem sentences",
        question:
          "What is the guest complaining about when they say *«Perdone, el ascensor no funciona y no hay agua caliente»*?",
        options: [
          "The car park is full and the Wi-Fi is slow.",
          "The reception is closed and the breakfast is cold.",
          "The lift is not working and there is no hot water.",
          "The balcony is dirty and the sheets are missing.",
        ],
        answerIndex: 2,
        hints: [
          "Break down the two nouns: *el ascensor* and *agua caliente*.",
          "Notice *no funciona* and *no hay*.",
        ],
        explanation:
          "**El ascensor no funciona** means *the lift does not work*, and **no hay agua caliente** means *there is no hot water*.",
      },
      {
        id: "hotels-places-reviews-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Agree me encantó vs me encantaron with noun",
        question:
          "Choose the accurate past opinion verbs: *Por un lado, ___ la piscina climatizada y ___ las vistas al mar.*",
        options: [
          "me encantaron … me encantó",
          "me encantan … me encantó",
          "me encantó … me encantó",
          "me encantó … me encantaron",
        ],
        answerIndex: 3,
        hints: [
          "Look at the noun AFTER each verb: *la piscina* (singular) vs *las vistas* (plural).",
          "Singular takes **-ó**; plural takes **-aron**.",
        ],
        explanation:
          "*La piscina climatizada* is singular → **me encantó**; *las vistas al mar* is plural → **me encantaron**.",
      },
      {
        id: "hotels-places-reviews-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "El personal is grammatically singular",
        question:
          "Which sentence accurately says *The staff was very friendly* in Spanish?",
        options: [
          "El personal fue muy amable.",
          "El personal fueron muy amables.",
          "Los personal fue muy amable.",
          "El personal fueron muy amable.",
        ],
        answerIndex: 0,
        hints: [
          "Check the article before *personal*: **el** (masculine singular!).",
          "Collective nouns like *el personal* take singular verbs and singular adjectives.",
        ],
        explanation:
          "**El personal** (*the staff*) is masculine singular in Spanish, so it takes singular **fue** and singular **amable** (*El personal fue muy amable*).",
      },
      {
        id: "hotels-places-reviews-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Match lo / la recomiendo to noun gender",
        question:
          "A guest finishes a glowing review of **una casa rural**. Which closing sentence is 100% accurate?",
        options: [
          "Lo recomiendo y volverá sin duda.",
          "La recomiendo y volveré sin duda.",
          "La recomiendo y volví sin duda.",
          "La recomiendo y volverá sin duda.",
        ],
        answerIndex: 1,
        hints: [
          "What is the gender of **la casa rural**? That chooses between *lo* and *la*.",
          "Which simple future ending means *I will return* (*-é* vs *-á*)?",
        ],
        explanation:
          "*Casa rural* is **feminine**, so *I recommend it* is **la recomiendo**, and *I will return* in the simple future is **volveré**.",
      },
      {
        id: "hotels-places-reviews-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Read short attraction review carefully",
        question:
          "Read Lucía's comment: *«Subimos a la torre de la catedral y aunque había mucha gente, las vistas panorámicas fueron impresionantes.»* What is TRUE about Lucía's visit?",
        options: [
          "The tower was closed so they visited a market.",
          "The cathedral was completely empty that morning.",
          "It was crowded, yet the views were impressive.",
          "She plans to climb the tower next summer instead.",
        ],
        answerIndex: 2,
        hints: [
          "Translate *aunque había mucha gente* (*although there were lots of people*).",
          "Check the tense of *subimos* and *fueron* (past!).",
        ],
        explanation:
          "**Aunque había mucha gente** means it was crowded, and **las vistas panorámicas fueron impresionantes** confirms the views were impressive.",
      },
      {
        id: "hotels-places-reviews-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "places-of-interest",
        strategy: "Lock in masculine and feminine articles with sights",
        question:
          "Choose the accurate definite articles for BOTH sightseeing attractions: *Visitamos ___ galería de arte y paseamos por ___ puerto deportivo.*",
        options: [
          "el … la",
          "el … el",
          "la … la",
          "la … el",
        ],
        answerIndex: 3,
        hints: [
          "Check the ending of each main noun: *galería* ends in *-a* and *puerto* ends in *-o*.",
        ],
        explanation:
          "**La galería de arte** is feminine (*la*) and **el puerto deportivo** is masculine (*el*). A common trap is guessing the same article for both attractions without checking each noun's gender.",
      },
      {
        id: "hotels-places-reviews-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Distinguish bed and bathroom vocabulary",
        question:
          "A Spanish hotel advertises: *«Habitación doble con cama de matrimonio y bañera.»* What does this room include?",
        options: [
          "A double bed and a bathtub.",
          "Two single beds and a shower.",
          "Two single beds and a balcony.",
          "A double bed and a heated pool.",
        ],
        answerIndex: 0,
        hints: [
          "Contrast *dos camas* (twin beds) with **cama de matrimonio**.",
          "Compare *la ducha* (shower) with **la bañera**.",
        ],
        explanation:
          "**Cama de matrimonio** means a double bed and **bañera** means a bathtub. Students often mix up *bañera* (bath) with *ducha* (shower) or confuse *cama de matrimonio* with *dos camas* (twin beds).",
      },
      {
        id: "hotels-places-reviews-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Conjugate reflexive alojarse in ellos preterite",
        question:
          "Complete accurately in the preterite: *El verano pasado mis amigos ___ en un albergue juvenil.*",
        options: [
          "alojaron",
          "se alojan",
          "se alojaron",
          "se alojó",
        ],
        answerIndex: 2,
        hints: [
          "The subject is *mis amigos* (they), and *el verano pasado* signals the preterite.",
          "Remember **alojarse** is reflexive and must keep its pronoun before the verb.",
        ],
        explanation:
          "For *ellos* in the preterite, **alojarse** is **se alojaron**. A classic student trap is dropping the reflexive pronoun (*alojaron*) or using the present tense (*se alojan*) despite *el verano pasado*.",
      },
      {
        id: "hotels-places-reviews-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Use ¿Hay…? for hotel facilities with gender agreement",
        question:
          "You are telephoning a Spanish hotel. Which question accurately asks *Is there free parking and a heated swimming pool?*",
        options: [
          "¿Está aparcamiento gratis y piscina climatizada?",
          "¿Hay aparcamiento gratis y piscina climatizada?",
          "¿Es aparcamiento gratis y piscina climatizado?",
          "¿Hay aparcamiento gratis y piscina climatizado?",
        ],
        answerIndex: 1,
        hints: [
          "Use **¿Hay…?** (*Is there…?*) when asking whether hotel facilities exist.",
          "Check gender agreement on *climatizada* with feminine *la piscina*.",
        ],
        explanation:
          "**¿Hay aparcamiento gratis y piscina climatizada?** uses **hay** for existence and feminine **climatizada** to agree with *la piscina*. Using *¿Es/¿Está…?* or masculine *climatizado* are frequent hotel-booking traps.",
      },
      {
        id: "hotels-places-reviews-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Agree me gustó vs me gustaron with the noun that follows",
        question:
          "Complete both past opinions accurately: *En Sevilla me ___ el palacio, pero no me ___ los precios del restaurante.*",
        options: [
          "gustaron … gustó",
          "gusta … gustaron",
          "gustó … gustó",
          "gustó … gustaron",
        ],
        answerIndex: 3,
        hints: [
          "Look at the noun AFTER each gap: *el palacio* (singular) vs *los precios* (plural).",
          "Both halves are past tense (*preterite*): choose *-ó* for singular and *-aron* for plural.",
        ],
        explanation:
          "Singular *el palacio* takes **me gustó**, while plural *los precios* requires **me gustaron**. Many learners wrongly keep singular *gustó* before a plural noun because they think the verb matches *me*.",
      },
    ],
  },

  // =========================================================================
  // PAPER M2: Reception Dialogues, Ser vs Estar & Balanced Reviews
  // =========================================================================
  {
    id: "hotels-places-reviews-m2",
    title: "MCQ Paper 2 — Booking, Complaints, Ser vs Estar & Reviews",
    questions: [
      {
        id: "hotels-places-reviews-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Use estar for hotel location",
        question:
          "Complete this hotel description: *El hotel ___ muy lujoso y ___ cerca del puerto deportivo.*",
        options: [
          "está … es",
          "es … es",
          "está … está",
          "es … está",
        ],
        answerIndex: 3,
        hints: [
          "*Luxurious* (*lujoso*) is a defining characteristic of the hotel.",
          "*Near the marina* (*cerca del puerto deportivo*) is a physical **location**!",
        ],
        explanation:
          "Traits take **ser** (**es muy lujoso**), while physical location ALWAYS takes **estar** (**está cerca del puerto deportivo**).",
      },
      {
        id: "hotels-places-reviews-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Ask polite hotel questions accurately",
        question:
          "You want to ask the receptionist *Is breakfast included?* Which Spanish question is accurate?",
        options: [
          "¿Está incluido el desayuno?",
          "¿Es incluyendo el desayuno?",
          "¿Hay incluida el desayuno?",
          "¿Tiene incluir el desayuno?",
        ],
        answerIndex: 0,
        hints: [
          "Use *estar* + past participle (*incluido*) agreeing with masculine *el desayuno*.",
          "Check that both inverted *¿* and *?* frame the question.",
        ],
        explanation:
          "**¿Está incluido el desayuno?** is the standard polite hotel question, using *estar* + masculine singular *incluido* to match *el desayuno*.",
      },
      {
        id: "hotels-places-reviews-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Spot feminine plural agreement in complaints",
        question:
          "How do you complain accurately that *The bed sheets are dirty*?",
        options: [
          "Las sábanas es sucia.",
          "Las sábanas están sucias.",
          "Las sábanas está sucio.",
          "Las sábanas son sucias.",
        ],
        answerIndex: 1,
        hints: [
          "Being dirty is a temporary condition → **estar**.",
          "*Las sábanas* is feminine plural → match both the verb and adjective.",
        ],
        explanation:
          "*Las sábanas* is feminine plural and dirtiness is a temporary state, so **Las sábanas están sucias** is exact.",
      },
      {
        id: "hotels-places-reviews-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Reflexive pronoun placement in immediate future",
        question:
          "How do you translate *Next month we are going to stay in a holiday apartment* using **alojarse**?",
        options: [
          "El mes que viene vamos a alojar en un apartamento turístico.",
          "El mes que viene vamos alojarse en un apartamento turístico.",
          "El mes que viene vamos a alojarnos en un apartamento turístico.",
          "El mes que viene nos alojamos ayer en un apartamento turístico.",
        ],
        answerIndex: 2,
        hints: [
          "Subject is **nosotros** (*vamos*), so the reflexive pronoun attached to *alojar* must be **-nos**.",
          "Keep the **a** in *vamos **a** alojarnos*.",
        ],
        explanation:
          "For *nosotros*, attach **-nos** to the infinitive after *vamos a*: **vamos a alojarnos** (or *nos vamos a alojar*).",
      },
      {
        id: "hotels-places-reviews-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Distinguish sightseeing venues accurately",
        question:
          "Read the tourist brochure: *«Si te gustan los animales marinos, visita nuestro acuario; si prefieres la historia, explora las ruinas romanas del centro.»* Where should a history fan go?",
        options: [
          "To the modern marina by the port.",
          "To the aquarium for marine animals.",
          "To the theme park outside town.",
          "To the Roman ruins in the centre.",
        ],
        answerIndex: 3,
        hints: [
          "Look after *si prefieres la historia* (*if you prefer history*).",
          "Translate *las ruinas romanas del centro*.",
        ],
        explanation:
          "The brochure directs history lovers to **las ruinas romanas del centro** (the Roman ruins in the centre).",
      },
      {
        id: "hotels-places-reviews-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Use por un lado… por otro lado… to balance ideas",
        question:
          "Complete this balanced review sentence: *___, la habitación era muy espaciosa; ___, había demasiado ruido por la noche.*",
        options: [
          "Por un lado … por otro lado",
          "Porque … además",
          "Por eso … también",
          "En resumen … sin duda",
        ],
        answerIndex: 0,
        hints: [
          "The first clause gives a positive point (spacious room) and the second gives a negative point (too noisy).",
          "Pick the classic Spanish pair meaning *On the one hand… on the other hand…*.",
        ],
        explanation:
          "**Por un lado… por otro lado…** (*On the one hand… on the other hand…*) is the hallmark balanced review structure.",
      },
      {
        id: "hotels-places-reviews-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Match me decepcionó vs me decepcionaron",
        question:
          "Choose the accurate verb form: *Me ___ las instalaciones del camping porque no había agua caliente.* (decepcionar)",
        options: [
          "decepcionó",
          "decepcionaron",
          "decepcioné",
          "decepciona",
        ],
        answerIndex: 1,
        hints: [
          "Look at the noun causing the disappointment: **las instalaciones** (plural!).",
          "You need the 3rd-person plural preterite of *decepcionar*.",
        ],
        explanation:
          "*Las instalaciones* is plural, so *decepcionar* must be 3rd-person plural preterite: **Me decepcionaron las instalaciones**.",
      },
      {
        id: "hotels-places-reviews-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Understand hoja de reclamaciones & reembolso",
        question:
          "Read the angry guest's remark: *«Quiero hablar con el director, rellenar una hoja de reclamaciones y pedir un reembolso.»* What is the guest NOT asking for?",
        options: [
          "To speak with the hotel manager.",
          "To fill in an official complaint form.",
          "To extend the booking by two nights.",
          "To request a refund for the stay.",
        ],
        answerIndex: 2,
        hints: [
          "Match each Spanish phrase: *hablar con el director*, *rellenar una hoja de reclamaciones*, *pedir un reembolso*.",
          "Which English option is NOT mentioned at all?",
        ],
        explanation:
          "The guest asks to speak to the manager (*el director*), fill in a complaint form (*hoja de reclamaciones*), and ask for a refund (*un reembolso*) — NOT to extend the booking.",
      },
      {
        id: "hotels-places-reviews-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Spot masculine -ma noun el problema",
        question:
          "Which phrase has 100% accurate gender agreement?",
        options: [
          "una problema muy grave",
          "la problema en la recepción",
          "un problema muy grava",
          "un problema muy grave",
        ],
        answerIndex: 3,
        hints: [
          "Even though *problema* ends in *-a*, it is a Greek-origin **masculine** noun (*el problema*).",
          "Does the adjective *grave* end in *-e* for both genders?",
        ],
        explanation:
          "**El problema** is masculine (**un problema**), and *grave* stays *grave* for masculine and feminine → **un problema muy grave**.",
      },
      {
        id: "hotels-places-reviews-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Read star rating and overall verdict accurately",
        question:
          "Read Marcos's review:\n*«Le doy dos de cinco estrellas al Hotel Costa. Aunque la ubicación cerca de la plaza mayor fue estupenda, el desayuno bufé estaba frío, el wifi no funcionaba y el recepcionista fue maleducado. No lo recomiendo y no volveré nunca.»*\n\nWhat was the ONLY positive aspect Marcos mentions?",
        options: [
          "Its location near the main square.",
          "The friendliness of the receptionist.",
          "The speed of the free hotel Wi-Fi.",
          "The quality of the buffet breakfast.",
        ],
        answerIndex: 0,
        hints: [
          "Scan for the concession clause introduced by **Aunque** (*Although…*).",
          "What does *la ubicación cerca de la plaza mayor fue estupenda* mean?",
        ],
        explanation:
          "Marcos writes **Aunque la ubicación cerca de la plaza mayor fue estupenda** — the location near the main square was the sole bright spot, while breakfast, Wi-Fi and the receptionist were all poor.",
      },
      {
        id: "hotels-places-reviews-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "places-of-interest",
        strategy: "Contrast present hay, past había and future va a haber",
        question:
          "Complete all three gaps in chronological order (**Past → Present → Future**): *El año pasado ___ un museo pequeño; hoy ___ una galería moderna; el año que viene ___ un jardín botánico.*",
        options: [
          "hay … había … habrá",
          "había … hay … va a haber",
          "habían … hay … va a haber",
          "hubo … había … hay",
        ],
        answerIndex: 1,
        hints: [
          "*El año pasado* → past (*había*), *hoy* → present (*hay*), *el año que viene* → future (*va a haber / habrá*).",
          "Never add *-n* to *había*!",
        ],
        explanation:
          "**Había** (there was) → **hay** (there is) → **va a haber** (there is going to be) aligns all three time markers accurately.",
      },
      {
        id: "hotels-places-reviews-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Distinguish no funciona (sg.) vs no funcionan (pl.)",
        question:
          "Choose the accurate verbs: *En mi habitación la ducha ___ y las luces del baño ___.*",
        options: [
          "no funcionan … no funciona",
          "no funciona … no funciona",
          "no funciona … no funcionan",
          "no funcionó … no funcionar",
        ],
        answerIndex: 2,
        hints: [
          "*La ducha* (the shower) is singular; *las luces* (the lights) is plural.",
          "Match *funciona* (sg.) and *funcionan* (pl.) to their subjects.",
        ],
        explanation:
          "Singular *la ducha* takes **no funciona**, while plural *las luces* takes **no funcionan**.",
      },
      {
        id: "hotels-places-reviews-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hotel-types-facilities",
        strategy: "Choose exact adjective agreement with casa rural",
        question:
          "Complete accurately: *Nos alojamos en una casa rural muy ___ y ___ en el norte de España.*",
        options: [
          "acogedor … luminoso",
          "acogedores … luminosas",
          "acogedor … luminosa",
          "acogedora … luminosa",
        ],
        answerIndex: 3,
        hints: [
          "Check the gender of **una casa rural** (feminine singular).",
          "Adjectives ending in **-or** (*acogedor*) add **-a** in the feminine (**acogedora**).",
        ],
        explanation:
          "*Una casa rural* is feminine singular, so *acogedor* becomes **acogedora** and *luminoso* becomes **luminosa**.",
      },
      {
        id: "hotels-places-reviews-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Recognise authentic double negative in Spanish",
        question:
          "How do you write *I will never return to that hotel* in accurate Spain-standard Spanish?",
        options: [
          "No volveré nunca a ese hotel.",
          "No volverá nunca a ese hotel.",
          "Volveré no nunca a ese hotel.",
          "No volví nunca a ese hotel.",
        ],
        answerIndex: 0,
        hints: [
          "When *nunca* follows the verb, Spanish puts **no** before the verb too (*no + verb + nunca*).",
          "Check the tense: *I will return* = simple future **volveré** (not preterite *volví* or *él/ella* *volverá*).",
        ],
        explanation:
          "**No volveré nunca** pairs the *yo* simple future (**volveré**) with Spain's standard double-negative frame (*no … nunca*).",
      },
      {
        id: "hotels-places-reviews-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Read reception dialogue for resolution",
        question:
          "Read the dialogue:\n— *Huésped: Disculpe, hay demasiado ruido en mi habitación porque está al lado del ascensor. Quiero cambiar de habitación.*\n— *Recepcionista: Lo siento mucho. Le doy la llave de una habitación más tranquila en la tercera planta sin coste adicional.*\n\nHow does the receptionist solve the problem?",
        options: [
          "By repairing the noisy lift immediately.",
          "By giving the guest a quieter room on the third floor for free.",
          "By offering a refund and moving the guest to another hotel.",
          "By including free buffet breakfast for the next two mornings.",
        ],
        answerIndex: 1,
        hints: [
          "Translate *una habitación más tranquila en la tercera planta*.",
          "Check what *sin coste adicional* means (*at no extra cost*).",
        ],
        explanation:
          "The receptionist hands over the key to **a quieter room on the third floor at no extra cost** (*sin coste adicional*).",
      },
      {
        id: "hotels-places-reviews-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Check feminine a la montaña and habitación gender",
        question:
          "How do you translate *a family room with mountain views and a balcony* into accurate Spanish?",
        options: [
          "un habitación familiar con vistas a la montaña y balcón",
          "una habitación familiar con vistas al montaña y balcón",
          "una habitación familiar con vistas a la montaña y balcón",
          "una habitación familiares con vistas a la montaña y balcón",
        ],
        answerIndex: 2,
        hints: [
          "*Habitación* is feminine singular (*una habitación familiar*).",
          "Because *la montaña* is feminine, does *a + la* contract?",
        ],
        explanation:
          "**Una habitación familiar con vistas a la montaña y balcón** keeps feminine *una*, singular *familiar*, and uncontracted **a la montaña**. A common trap is over-applying *al* from *vistas al mar* and writing *al montaña*.",
      },
      {
        id: "hotels-places-reviews-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Pair estar with agreeing roto/rota for broken facilities",
        question:
          "Complete this winter hotel complaint accurately: *Perdone, hace mucho frío en mi habitación porque la calefacción ___.*",
        options: [
          "está rota",
          "está roto",
          "es rota",
          "están rotas",
        ],
        answerIndex: 0,
        hints: [
          "Being broken is a temporary condition — choose **estar**, not *ser*.",
          "Check the gender and number of *la calefacción* (feminine singular).",
        ],
        explanation:
          "**La calefacción** is feminine singular and being broken is a temporary condition, so **está rota** is exact. Common student traps are using *es rota* (*ser*) or forgetting to change masculine *roto* to feminine *rota*.",
      },
      {
        id: "hotels-places-reviews-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Apply c → qu in yo preterite of sacar and contract de + el",
        question:
          "Complete both gaps accurately: *Ayer en Segovia ___ muchas fotos ___ palacio real.*",
        options: [
          "sacé … del",
          "saqué … de el",
          "saco … del",
          "saqué … del",
        ],
        answerIndex: 3,
        hints: [
          "Verbs ending in *-car* (*sacar*) change *c → qu* before *-é* in the *yo* preterite.",
          "Remember the mandatory contraction of *de + el* before masculine *palacio*.",
        ],
        explanation:
          "*Sacar* takes the *c → qu* spelling change in the *yo* preterite (**saqué**), and *de + el* must contract to **del**. Learners often write *sacé* or forget to contract *de el*.",
      },
      {
        id: "hotels-places-reviews-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Switch lo recomiendo vs la recomiendo by noun gender",
        question:
          "Complete both recommendations accurately: *El parador fue fantástico, así que ___ recomiendo; también visité la catedral y ___ recomiendo.*",
        options: [
          "la … lo",
          "lo … lo",
          "lo … la",
          "la … la",
        ],
        answerIndex: 2,
        hints: [
          "Check the article of each noun: **el** parador (masculine) vs **la** catedral (feminine).",
          "Use **lo** for masculine singular *it* and **la** for feminine singular *it*.",
        ],
        explanation:
          "Masculine *el parador* requires **lo recomiendo**, whereas feminine *la catedral* requires **la recomiendo**. Using *lo* for every noun regardless of gender is one of the most frequent Year 9 review errors.",
      },
      {
        id: "hotels-places-reviews-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Interpret a Spanish hotel guest notice accurately",
        question:
          "Read the notice in a Spanish hotel lobby: *«Aviso a los huéspedes: el ascensor no funciona hoy hasta las seis de la tarde. Por favor, usen las escaleras o pregunten en recepción si necesitan ayuda con las maletas.»* What should guests do before 6 p.m.?",
        options: [
          "Wait outside reception because all rooms are closed.",
          "Use the stairs or ask at reception for help with luggage.",
          "Move their suitcases to another hotel near the station.",
          "Fill in a complaint form before using the staircase.",
        ],
        answerIndex: 1,
        hints: [
          "Translate **las escaleras** (*the stairs*) and **ayuda con las maletas** (*help with suitcases*).",
          "Check whether the rooms are closed or only *el ascensor* (the lift) is out of order.",
        ],
        explanation:
          "The notice explains that the lift is not working until 6 p.m. and asks guests to **use the stairs (*las escaleras*) or ask at reception for help with suitcases**. Misreading *ascensor* or assuming rooms are shut is a common reading trap.",
      },
    ],
  },

  // =========================================================================
  // PAPER M3: Sightseeing, Error-Spotting & Authentic Reviews
  // =========================================================================
  {
    id: "hotels-places-reviews-m3",
    title: "MCQ Paper 3 — Sightseeing Nuance, Error-Spotting & Reviews",
    questions: [
      {
        id: "hotels-places-reviews-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Negative se puede + infinitive rule",
        question:
          "A museum sign reads: *«No se puede sacar fotos con flash.»* What does it tell visitors?",
        options: [
          "You cannot take flash photos.",
          "You must pay extra for a guided tour.",
          "You can buy postcards at the exit.",
          "You should leave suitcases in reception.",
        ],
        answerIndex: 0,
        hints: [
          "*No se puede* = *you cannot / it is not permitted to*.",
          "Translate *sacar fotos con flash*.",
        ],
        explanation:
          "**No se puede sacar fotos con flash** means **you cannot take photos with a flash**.",
      },
      {
        id: "hotels-places-reviews-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Spot the ONLY accurate hotel description",
        question:
          "Three of these sentences contain a grammar mistake. Which ONE is 100% accurate?",
        options: [
          "El año pasado alojé en un camping muy barato.",
          "El año pasado me alojé en un camping muy barato.",
          "El año pasado me alojó en un camping muy barato.",
          "El año pasado me alojé a un camping muy barato.",
        ],
        answerIndex: 1,
        hints: [
          "Check three details: reflexive pronoun *me*, *yo* preterite ending **-é**, and location preposition **en**.",
          "Staying *in* accommodation uses *en*, never *a*.",
        ],
        explanation:
          "**Me alojé en un camping muy barato** has the *yo* reflexive pronoun (**me**), the *yo* preterite (**alojé**), and the location preposition (**en**).",
      },
      {
        id: "hotels-places-reviews-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Translate polite request with poder + infinitive",
        question:
          "Which Spanish question politely asks *Can you clean the room, please?*",
        options: [
          "¿Puedo limpiar la habitación, por favor?",
          "¿Puede limpia la habitación, por favor?",
          "¿Puede limpiar la habitación, por favor?",
          "¿Pueden limpié la habitación, por favor?",
        ],
        answerIndex: 2,
        hints: [
          "Formal *usted* (*can you*) uses **puede**, whereas *puedo* means *can I*!",
          "Always follow *puede* with the **infinitive** (*limpiar*).",
        ],
        explanation:
          "**¿Puede limpiar la habitación, por favor?** uses formal *usted* (**puede**) + infinitive (**limpiar**). *¿Puedo limpiar…?* would mean *Can I clean…?*",
      },
      {
        id: "hotels-places-reviews-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Compare two conflicting guest reviews",
        question:
          "Read two reviews of *Hostal Sol*:\n- **Ana (★★★★☆):** *«Habitaciones limpias, desayuno excelente y muy cerca del museo. Solo el ascensor era lento.»*\n- **Pablo (★★☆☆☆):** *«El personal fue amable, pero mi habitación era pequeña y había demasiado ruido por la calle.»*\n\nWhich detail is ONLY criticised by Pablo?",
        options: [
          "The slowness of the lift.",
          "The distance from the museum.",
          "The cold buffet breakfast.",
          "The noise from the street.",
        ],
        answerIndex: 3,
        hints: [
          "Check Pablo's criticisms after *pero*: *pequeña* and *demasiado ruido por la calle*.",
          "Notice Ana mentions the slow lift, NOT street noise.",
        ],
        explanation:
          "Pablo complains that his room was small and **había demasiado ruido por la calle** (there was too much noise from the street), whereas Ana only mentions the slow lift.",
      },
      {
        id: "hotels-places-reviews-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Conjugate pasear in yo preterite",
        question:
          "Complete in the **yo** preterite (*I strolled*): *Por la tarde ___ por la plaza mayor y compré una entrada para el teatro.* (pasear)",
        options: ["paseé", "paseo", "paseó", "paseí"],
        answerIndex: 0,
        hints: [
          "Drop *-ar* from *pasear* to leave the stem *pase-*.",
          "Attach the regular -AR *yo* preterite ending **-é** — yes, it has double *e*!",
        ],
        explanation:
          "Stem *pase-* + *-é* gives **paseé** (with both *e*s kept!). *Paseo* is present (*I stroll*) and *paseó* is *él/ella*.",
      },
      {
        id: "hotels-places-reviews-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Match simple future of alojarse",
        question:
          "How do you write *Next summer I will stay in a historic parador* using the **simple future** of **alojarse**?",
        options: [
          "El próximo verano alojaré en un parador histórico.",
          "El próximo verano me alojaré en un parador histórico.",
          "El próximo verano me alojé en un parador histórico.",
          "El próximo verano me alojará en un parador histórico.",
        ],
        answerIndex: 1,
        hints: [
          "Place reflexive pronoun **me** before the simple future verb.",
          "Simple future *yo* = full infinitive (*alojar*) + **-é**.",
        ],
        explanation:
          "**Me alojaré** puts *me* before the simple future *yo* form (*alojar + -é*). *Me alojé* is preterite and *me alojará* is 3rd-person singular.",
      },
      {
        id: "hotels-places-reviews-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Spot the ONLY sentence with a ser/estar or agreement error",
        question:
          "Three of these hotel sentences are 100% accurate. Which ONE has a grammar mistake?",
        options: [
          "El hotel está cerca de la estación de tren.",
          "La piscina climatizada es muy grande y moderna.",
          "El personal del restaurante son muy simpáticos.",
          "No hay agua caliente en mi ducha hoy.",
        ],
        answerIndex: 2,
        hints: [
          "Check *estar* for location, *no hay* for absence, and whether *el personal* is singular or plural!",
          "Does *el personal* take *es simpático* or *son simpáticos*?",
        ],
        explanation:
          "**El personal** is grammatically **singular**, so it MUST be *El personal del restaurante **es** muy **simpático*** (not *son simpáticos*!).",
      },
      {
        id: "hotels-places-reviews-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Distinguish me pareció (sg.) vs me parecieron (pl.)",
        question:
          "Complete accurately: *El precio ___ un poco caro, pero las habitaciones ___ muy cómodas.* (parecer, preterite)",
        options: [
          "me parecieron … me pareció",
          "me parece … me parecieron",
          "me pareció … me pareció",
          "me pareció … me parecieron",
        ],
        answerIndex: 3,
        hints: [
          "*El precio* is singular; *las habitaciones* is plural.",
          "Both halves are past tense (*preterite*): *-ió* vs *-ieron*.",
        ],
        explanation:
          "Singular *el precio* takes **me pareció**, while plural *las habitaciones* takes **me parecieron**.",
      },
      {
        id: "hotels-places-reviews-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Contrast Spanish attraction nouns",
        question:
          "A travel blogger writes: *«Lo mejor de Barcelona fue el casco antiguo y la visita guiada por el palacio.»* What did the blogger enjoy most?",
        options: [
          "The old town and the guided palace tour.",
          "The theme park and the football stadium.",
          "The botanical garden and the city market.",
          "The modern marina and the art gallery.",
        ],
        answerIndex: 0,
        hints: [
          "Focus on *el casco antiguo* and *la visita guiada por el palacio*.",
          "Remember *casco antiguo* = historic old town.",
        ],
        explanation:
          "**El casco antiguo** = the old town, and **la visita guiada por el palacio** = the guided tour of the palace.",
      },
      {
        id: "hotels-places-reviews-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Check vocabulary for camping vs luxury hotel",
        question:
          "Read: *«Prefiero alojarme en un camping con tienda de campaña porque es mucho más económico y estoy al aire libre.»* Why does the speaker prefer camping?",
        options: [
          "Because there is free room service and a gym.",
          "Because it is much cheaper and outdoors.",
          "Because every tent has a heated swimming pool.",
          "Because full board meals are included daily.",
        ],
        answerIndex: 1,
        hints: [
          "Translate *más económico* and *al aire libre*.",
          "Note *tienda de campaña* = tent.",
        ],
        explanation:
          "**Más económico** means cheaper/more affordable, and **al aire libre** means outdoors / in the open air.",
      },
      {
        id: "hotels-places-reviews-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Translate past complaint using reflexive quejarse",
        question:
          "How do you write *Yesterday I complained to the receptionist because there was no soap* using **quejarse**?",
        options: [
          "Ayer quejé al recepcionista porque no hay jabón.",
          "Ayer me quejo al recepcionista porque no había jabón.",
          "Ayer me quejé al recepcionista porque no había jabón.",
          "Ayer me quejó al recepcionista porque no había jabón.",
        ],
        answerIndex: 2,
        hints: [
          "*Quejarse* is reflexive (*me quejé* in *yo* preterite).",
          "In a past narrative (*Ayer*), *there was no soap* uses **no había jabón** (not present *no hay*).",
        ],
        explanation:
          "**Me quejé** (*yo* preterite of *quejarse*) + **no había jabón** (*there was no soap*) keeps both verbs accurately in the past.",
      },
      {
        id: "hotels-places-reviews-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Check Spanish evaluative antonyms",
        question:
          "Which pair of hotel adjectives are exact **opposites**?",
        options: [
          "limpio / luminoso",
          "ruidoso / incómodo",
          "espacioso / acogedor",
          "amable / maleducado",
        ],
        answerIndex: 3,
        hints: [
          "Translate each adjective in every pair.",
          "*Amable* = kind/polite; what is the opposite?",
        ],
        explanation:
          "**Amable** (kind/polite) and **maleducado** (rude/impolite) are exact opposites. The other pairs are related qualities rather than antonyms.",
      },
      {
        id: "hotels-places-reviews-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "places-of-interest",
        strategy: "Identify future visit plans inside a review",
        question:
          "Read Sofía's review of Córdoba:\n*«Me alojé tres noches cerca del puente romano. Visité la Mezquita-Catedral y me encantó su arquitectura. El año que viene volveré en primavera porque quiero ver los patios con flores y visitar el jardín botánico.»*\n\nWhich activity did Sofía NOT do yet, but plans for next spring?",
        options: [
          "Visiting the botanical garden.",
          "Staying near the Roman bridge.",
          "Visiting the Mosque-Cathedral.",
          "Admiring the cathedral's architecture.",
        ],
        answerIndex: 0,
        hints: [
          "Separate the preterite verbs (*me alojé, visité, me encantó*) from the future sentence (*El año que viene volveré…*).",
          "Look at what follows *quiero ver… y visitar…*.",
        ],
        explanation:
          "She already stayed near the bridge and visited the Mosque-Cathedral; next spring (*el año que viene*) she plans to see the flower courtyards and **visit the botanical garden** (*visitar el jardín botánico*).",
      },
      {
        id: "hotels-places-reviews-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Recognise polite time question for meals",
        question:
          "Which question accurately asks *What time is breakfast served?*",
        options: [
          "¿Dónde está el comedor del hotel?",
          "¿A qué hora se sirve el desayuno?",
          "¿Cuánto cuesta la pensión completa?",
          "¿A qué hora sale el ascensor?",
        ],
        answerIndex: 1,
        hints: [
          "*At what time?* = **¿A qué hora…?**",
          "*Is served* = **se sirve** (from *servir*).",
        ],
        explanation:
          "**¿A qué hora se sirve el desayuno?** translates *What time is breakfast served?* cleanly and naturally.",
      },
      {
        id: "hotels-places-reviews-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Audit a complete balanced hotel review",
        question:
          "Which mini-review has ZERO errors in *ser/estar*, agreement, *había*, and past opinion verbs?",
        options: [
          "Me alojé en un hotel moderno. Por un lado, me encantó las vistas y el personal fueron amables. Por otro lado, la habitación es sucia.",
          "Me alojé en un hotel moderno. Por un lado, me encantaron las vistas y el personal fue amable. Por otro lado, había demasiados ruidos y la habitación es sucia.",
          "Me alojé en un hotel moderno. Por un lado, me encantaron las vistas y el personal fue amable. Por otro lado, la habitación estaba sucia, así que no volveré nunca.",
          "Alojé en un hotel moderno. Por un lado, me encantaron las vistas y el personal fue amable. Por otro lado, la habitación estaba sucia, así que no volveré nunca.",
        ],
        answerIndex: 2,
        hints: [
          "Audit four checkpoints: reflexive **me alojé**, plural **me encantaron las vistas**, singular **el personal fue amable**, and *estar* for temporary dirtiness (**estaba sucia**).",
          "Spot which option passes ALL four checks without a single slip!",
        ],
        explanation:
          "**Me alojé** (reflexive) + **me encantaron las vistas** (plural agreement) + **el personal fue amable** (singular collective) + **la habitación estaba sucia** (*estar* for temporary state) + **no volveré nunca** is 100% spotless.",
      },
      {
        id: "hotels-places-reviews-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Match sightseeing vocabulary to its purpose in context",
        question:
          "Complete this tourist guide tip: *«Si quieres comprar fruta fresca y recuerdos locales por la mañana, visita el ___ del centro.»*",
        options: [
          "estadio",
          "acuario",
          "teatro",
          "mercado",
        ],
        answerIndex: 3,
        hints: [
          "Look at the clues: *comprar fruta fresca* (buy fresh fruit) and *recuerdos locales* (local souvenirs).",
          "Which masculine venue is known for fresh fruit stalls?",
        ],
        explanation:
          "**El mercado** (*the market*) is where visitors buy fresh fruit and local goods. Choosing *estadio* (stadium), *acuario* (aquarium) or *teatro* (theatre) misses the *fruta fresca* context clue.",
      },
      {
        id: "hotels-places-reviews-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Drop the written accent on -ón nouns in the plural",
        question:
          "Choose the 100% accurate plural spelling to complete the sentence: *Todas las habitaciones de este hotel moderno tienen ___ grandes.*",
        options: [
          "balcónes",
          "balcones",
          "balcón",
          "balconas",
        ],
        answerIndex: 1,
        hints: [
          "Just like *habitación → habitaciones*, nouns ending in **-ón** drop their written accent in the plural.",
          "Check that the noun is plural to match *grandes* and masculine (*el balcón*).",
        ],
        explanation:
          "Singular *el balcón* drops its written accent when *-es* is added: **balcones** (just like *habitaciones*). Keeping the accent (*balcónes*) is a classic Spanish spelling trap.",
      },
      {
        id: "hotels-places-reviews-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Use no hay directly before nouns without ser/estar",
        question:
          "Which Spanish complaint accurately translates *There is no hot water and no soap in my bathroom*?",
        options: [
          "No hay agua caliente ni jabón en mi baño.",
          "No es agua caliente ni jabón en mi baño.",
          "No está agua caliente ni jabón en mi baño.",
          "No funciona agua caliente ni jabón en mi baño.",
        ],
        answerIndex: 0,
        hints: [
          "Which Spanish verb phrase translates *there is no…*?",
          "Remember **no hay** works directly before nouns like *agua caliente* and *jabón*.",
        ],
        explanation:
          "**No hay agua caliente ni jabón en mi baño** uses **no hay** to state that something is missing or unavailable. Using *no es*, *no está*, or *no funciona* with an uncountable noun like *agua* or *jabón* is a frequent learner error.",
      },
      {
        id: "hotels-places-reviews-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Use aunque to introduce a balanced concession in a review",
        question:
          "Complete this review sentence with the logical connective: *___ el desayuno bufé era excelente, le doy solo dos estrellas porque la cama era muy incómoda.*",
        options: [
          "Porque",
          "Por eso",
          "Además",
          "Aunque",
        ],
        answerIndex: 3,
        hints: [
          "Notice the sharp contrast: an excellent buffet breakfast versus only two stars and an uncomfortable bed.",
          "Pick the connective meaning *Although*.",
        ],
        explanation:
          "**Aunque** (*Although*) cleanly contrasts a positive detail (*desayuno excelente*) with a low overall rating (*dos estrellas*). Choosing *porque* (*because*) or *por eso* (*therefore*) turns the logic upside down.",
      },
      {
        id: "hotels-places-reviews-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Compare two holiday stays inside an authentic review",
        question:
          "Read Elena's review:\n*«El año pasado me alojé en un hotel caro pero ruidoso; este verano elegí una casa rural en el campo. Aunque no tenía gimnasio ni ascensor, fue mucho más acogedora y tranquila. La recomiendo sin duda.»*\n\nWhy did Elena prefer the rural cottage this summer?",
        options: [
          "Because it included a modern gym and a fast lift.",
          "Because it was right next to the city stadium and market.",
          "Because it was much cosier and quieter despite fewer facilities.",
          "Because her hotel last year had been cheap and spotless.",
        ],
        answerIndex: 2,
        hints: [
          "Focus on *Aunque no tenía gimnasio ni ascensor, fue mucho más acogedora y tranquila*.",
          "Contrast *ruidoso* (noisy hotel last year) with *acogedora y tranquila* (this summer's cottage).",
        ],
        explanation:
          "Elena states that although the cottage had no gym or lift (*no tenía gimnasio ni ascensor*), it was **much cosier and quieter** (*mucho más acogedora y tranquila*). A common trap is missing *no tenía* and thinking the cottage had a gym.",
      },
    ],
  },

  // =========================================================================
  // PAPER M4: Sightseeing Grammar, Contractions & Stays
  // =========================================================================
  {
    id: "hotels-places-reviews-m4",
    title: "MCQ Paper 4 — Sightseeing Grammar, Contractions & Stays",
    questions: [
      {
        id: "hotels-places-reviews-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "places-of-interest",
        strategy: "Match sightseeing vocabulary accurately",
        question:
          "Which Spanish attraction translates *the art gallery*?",
        options: [
          "la plaza mayor",
          "la visita guiada",
          "la galería de arte",
          "el jardín botánico",
        ],
        answerIndex: 2,
        hints: [
          "Look for the cognate of *gallery* and *art* with feminine article *la*.",
        ],
        explanation:
          "**La galería de arte** means *the art gallery*. Learners sometimes confuse it with *la plaza mayor* (main square) or *la visita guiada* (guided tour).",
      },
      {
        id: "hotels-places-reviews-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "places-of-interest",
        strategy: "Use invariable hay for present existence",
        question:
          "Complete this present-tense description of a Spanish city: *Hoy en Valencia ___ muchos museos interesantes y una catedral famosa.*",
        options: [
          "hay",
          "había",
          "están",
          "son",
        ],
        answerIndex: 0,
        hints: [
          "*Hoy* signals the present tense, and you need *there are*.",
        ],
        explanation:
          "**Hay** means *there is / there are* in the present tense and never changes for plural nouns. Picking *había* uses the past tense despite *hoy*, while *están* and *son* do not express *there are*.",
      },
      {
        id: "hotels-places-reviews-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hotel-types-facilities",
        strategy: "Distinguish Spanish hotel board regimes",
        question:
          "You see **alojamiento y desayuno** on a Spanish hotel booking page. What does this board option mean?",
        options: [
          "Full board with all three meals daily.",
          "Half board with breakfast and dinner.",
          "Room only with no meals included.",
          "Bed and breakfast with morning meal included.",
        ],
        answerIndex: 3,
        hints: [
          "Translate the two nouns literally: *alojamiento* (accommodation/lodging) + *desayuno* (breakfast).",
        ],
        explanation:
          "**Alojamiento y desayuno** means **bed and breakfast (B&B)** — accommodation plus breakfast only. Students frequently mix it up with *media pensión* (half board) or *pensión completa* (full board).",
      },
      {
        id: "hotels-places-reviews-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hotel-types-facilities",
        strategy: "Recognise room feature phrases accurately",
        question:
          "How do you say *with an en-suite bathroom* when booking a hotel room in Spanish?",
        options: [
          "con servicio de habitaciones",
          "con baño propio",
          "con cama de matrimonio",
          "con vistas al mar",
        ],
        answerIndex: 1,
        hints: [
          "*Propio* means *own / private*, paired with *baño* (bathroom).",
        ],
        explanation:
          "**Con baño propio** literally means *with its own bathroom* (en-suite bathroom). A tempting trap is *servicio de habitaciones*, which actually means *room service*.",
      },
      {
        id: "hotels-places-reviews-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "booking-and-problems",
        strategy: "Recognise modern hotel reception vocabulary",
        question:
          "At check-in, the receptionist hands you **la tarjeta llave**. What have you received?",
        options: [
          "Your electronic room key card.",
          "Your official hotel complaint form.",
          "Your printed hotel bill at checkout.",
          "Your museum entrance ticket.",
        ],
        answerIndex: 0,
        hints: [
          "Break down the two nouns: *tarjeta* (card) + *llave* (key).",
        ],
        explanation:
          "**La tarjeta llave** is the **key card** used to open a hotel room door. Distractors such as *la factura* (bill), *la hoja de reclamaciones* (complaint form) and *la entrada* (entrance ticket) are separate hotel/sightseeing nouns.",
      },
      {
        id: "hotels-places-reviews-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Contrast uncontracted a la with contracted al",
        question:
          "Fill both gaps accurately: *Primero fuimos ___ iglesia antigua y después caminamos ___ museo de historia.*",
        options: [
          "al … a la",
          "a la … a el",
          "al … al",
          "a la … al",
        ],
        answerIndex: 3,
        hints: [
          "Check the gender of each attraction: *la iglesia* (feminine) vs *el museo* (masculine).",
          "Only *a + el* contracts to **al**; *a + la* stays two words.",
        ],
        explanation:
          "Feminine *la iglesia* takes **a la**, while masculine *el museo* contracts *a + el* into **al**. Leaving *a el* uncontracted or writing *al iglesia* are the two classic contraction traps.",
      },
      {
        id: "hotels-places-reviews-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Pair nosotros preterite of ver with plural adjective agreement",
        question:
          "Complete accurately in the preterite: *En Mérida ___ unas ruinas romanas muy ___.*",
        options: [
          "vemos … impresionantes",
          "vimos … impresionante",
          "vimos … impresionantes",
          "veímos … impresionantas",
        ],
        answerIndex: 2,
        hints: [
          "The *nosotros* preterite of *ver* is **vimos** (short, regular-looking, no accent!).",
          "Match the adjective *impresionante* to plural *unas ruinas romanas*.",
        ],
        explanation:
          "**Vimos** is the *nosotros* preterite of *ver* (*we saw*), and plural *unas ruinas* requires plural **impresionantes**. Common traps are leaving *impresionante* singular or inventing *veímos* / *impresionantas* (adjectives ending in *-e* never take *-as*).",
      },
      {
        id: "hotels-places-reviews-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Form negative impersonal rules with no se puede + infinitive",
        question:
          "Complete the polite notice at a historic church: *___ comer ni beber dentro de la iglesia.*",
        options: [
          "No se puedes",
          "No se puede",
          "No puedes se",
          "Se no puede",
        ],
        answerIndex: 1,
        hints: [
          "Place **no** directly BEFORE **se puede** for *you cannot / one cannot*.",
          "Impersonal *se puede* always stays 3rd-person singular (*puede*, never *puedes*).",
        ],
        explanation:
          "**No se puede** + infinitive expresses *you cannot / it is not allowed to*. Learners often misplace *no* (*se no puede*) or mistakenly conjugate *puedes* after *se*.",
      },
      {
        id: "hotels-places-reviews-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Conjugate reflexive alojarse for tú in the present tense",
        question:
          "How do you ask a friend *Where do you normally stay when you go on holiday?* using **alojarse**?",
        options: [
          "¿Dónde alojas normalmente cuando vas de vacaciones?",
          "¿Dónde se alojas normalmente cuando vas de vacaciones?",
          "¿Dónde te alojaste normalmente cuando vas de vacaciones?",
          "¿Dónde te alojas normalmente cuando vas de vacaciones?",
        ],
        answerIndex: 3,
        hints: [
          "*Normalmente* signals the **present tense**, and *tú* pairs with reflexive pronoun **te**.",
          "Check that you do not drop *te* or mix up *se* with *tú*.",
        ],
        explanation:
          "Present tense *tú* of **alojarse** is **te alojas**. Dropping the reflexive pronoun (*alojas*), pairing *se* with *-as* (*se alojas*), or using preterite *te alojaste* with *normalmente* are common slips.",
      },
      {
        id: "hotels-places-reviews-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Distinguish ir al (movement) vs alojarse en (location)",
        question:
          "Choose the accurate pair of prepositions: *El viernes fuimos ___ hotel tarde y nos alojamos ___ una habitación familiar.*",
        options: [
          "al … en",
          "en … al",
          "al … a",
          "a … en",
        ],
        answerIndex: 0,
        hints: [
          "*Ir* expresses movement towards a masculine noun (*a + el hotel* → **al**).",
          "*Alojarse* describes staying **in** a location, so it ALWAYS takes **en**.",
        ],
        explanation:
          "Movement uses *ir **al** hotel* (*a + el*), while staying in a room uses *alojarse **en** una habitación*. A frequent trap is using *a* after *alojarse* (*nos alojamos a…*) or forgetting to contract *a + el*.",
      },
      {
        id: "hotels-places-reviews-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Recognise cultural accommodation vocabulary in Spain",
        question:
          "A Spanish guidebook recommends staying in **un parador**. What kind of accommodation is *un parador*?",
        options: [
          "A budget campsite with tents near the beach.",
          "A historic state-run hotel, often in a former castle or monastery.",
          "A cheap youth hostel with shared dormitory rooms.",
          "A modern self-catering apartment block in a city centre.",
        ],
        answerIndex: 1,
        hints: [
          "Think of famous Spanish state-run hotels converted from historic castles, palaces and monasteries.",
          "Contrast *parador* with *camping*, *albergue juvenil* and *apartamento turístico*.",
        ],
        explanation:
          "**Un parador** is a historic Spanish state-run hotel, frequently housed inside a converted castle, palace or monastery. Students sometimes guess it means a campsite or youth hostel when they do not recognise the cultural term.",
      },
      {
        id: "hotels-places-reviews-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Match hotel facilities to seasonal and travel needs",
        question:
          "Complete this traveller's preferences accurately: *En invierno prefiero un hotel con ___ porque hace frío y con ___ porque viajo en coche.*",
        options: [
          "aire acondicionado … aparcamiento",
          "calefacción … ascensor",
          "calefacción … aparcamiento",
          "piscina climatizada … terraza",
        ],
        answerIndex: 2,
        hints: [
          "In winter when it is cold (*hace frío*), do you want cooling (*aire acondicionado*) or heating (**calefacción**)?",
          "Travelling by car (*en coche*) makes **el aparcamiento** essential.",
        ],
        explanation:
          "Cold winter weather calls for **calefacción** (heating) and travelling by car calls for **aparcamiento** (car park). Confusing *calefacción* with *aire acondicionado* (air conditioning) is a classic vocabulary trap.",
      },
      {
        id: "hotels-places-reviews-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Use Me gustaría + infinitive for polite bookings",
        question:
          "Complete this polite booking opener: *Buenas tardes, ___ reservar dos habitaciones individuales para el fin de semana.*",
        options: [
          "me gustaría",
          "me gusta",
          "quisieras",
          "me gusté",
        ],
        answerIndex: 0,
        hints: [
          "You need polite *I would like* (+ infinitive *reservar*), NOT *I like*.",
          "Check that the conditional verb agrees with the infinitive action (*-ía*).",
        ],
        explanation:
          "**Me gustaría** + infinitive (*I would like to book*) is the polite hotel booking partner to *Quisiera*. Saying *me gusta* means *I like* (too blunt/wrong meaning), and *quisieras* is the wrong person (*tú*).",
      },
      {
        id: "hotels-places-reviews-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Distinguish hotel dining room from room service",
        question:
          "Read the guest's diary note: *«Estábamos muy cansados, así que no bajamos al comedor; pedimos la cena por el servicio de habitaciones.»* Where did they eat dinner?",
        options: [
          "In the hotel dining room downstairs.",
          "At a busy restaurant in the main square.",
          "On the rooftop terrace beside the pool.",
          "Inside their own hotel room.",
        ],
        answerIndex: 3,
        hints: [
          "Note **no bajamos al comedor** (*we did not go down to the dining room*).",
          "Translate **el servicio de habitaciones**.",
        ],
        explanation:
          "They did not go down to *el comedor* (the dining room) and instead ordered dinner through **el servicio de habitaciones** (room service), so they ate **in their own room**. Missing the *no* before *bajamos* is the main comprehension trap.",
      },
      {
        id: "hotels-places-reviews-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Agree multiple adjectives with masculine plural los hoteles",
        question:
          "Complete accurately: *En el centro histórico los hoteles son muy ___ pero también bastante ___.*",
        options: [
          "moderno … caro",
          "modernas … caras",
          "modernos … caros",
          "modernos … caro",
        ],
        answerIndex: 2,
        hints: [
          "Check the gender and number of **los hoteles** (masculine plural).",
          "BOTH adjectives must agree in gender and number with *los hoteles*.",
        ],
        explanation:
          "*Los hoteles* is masculine plural, so both adjectives take **-os**: **modernos … caros**. A common exam slip is making the first adjective plural while accidentally leaving the second singular (*caro*).",
      },
      {
        id: "hotels-places-reviews-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "places-of-interest",
        strategy: "Keep future va a haber singular even before plural nouns",
        question:
          "Complete accurately in the **immediate future** (*there are going to be*) for a city festival: *El próximo sábado ___ conciertos gratuitos y mercados en la plaza mayor.*",
        options: [
          "van a haber",
          "va a haber",
          "había",
          "hay",
        ],
        answerIndex: 1,
        hints: [
          "*El próximo sábado* points to the **future** (*there are going to be*).",
          "Just like *hay* and *había*, impersonal *haber* NEVER becomes plural (*van a haber* is wrong!).",
        ],
        explanation:
          "Future existence (*there is/are going to be*) is always singular **va a haber**, even before plural *conciertos*. Pluralising it to *van a haber* is one of the most tempting traps for English speakers.",
      },
      {
        id: "hotels-places-reviews-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hotel-types-facilities",
        strategy: "Verify reflexive pronoun and preposition in immediate future",
        question:
          "How do you accurately express *Next summer my parents are going to stay in a parador* using the **immediate future** of **alojarse**?",
        options: [
          "El verano que viene mis padres van a alojar en un parador.",
          "El verano que viene mis padres van alojarse en un parador.",
          "El verano que viene mis padres van a alojarme en un parador.",
          "El verano que viene mis padres se van a alojar en un parador.",
        ],
        answerIndex: 3,
        hints: [
          "Check three parts: *ir + **a** + infinitive*, the reflexive pronoun matching *mis padres* (**se**), and location preposition **en**.",
          "Remember the reflexive pronoun can sit BEFORE *van* (**se van a alojar**) OR attach to *alojar* (*van a alojarse*).",
        ],
        explanation:
          "**Mis padres se van a alojar en un parador** includes *a* in *ir + a + infinitive* and matches *ellos* with reflexive **se**. Dropping *se*, omitting *a*, or using *me* instead of *se* all break the rule.",
      },
      {
        id: "hotels-places-reviews-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "places-of-interest",
        strategy: "Extract negative details from a short travel blog",
        question:
          "Read this travel blog excerpt from Bilbao:\n*«En Bilbao hay un museo de arte moderno famoso y un puerto animado. Ayer no pudimos entrar en la catedral porque estaba cerrada, pero paseamos por el casco antiguo y sacamos fotos del puente.»*\n\nWhich attraction could the writer NOT enter?",
        options: [
          "The modern art museum.",
          "The historic old town.",
          "The cathedral.",
          "The animated marina.",
        ],
        answerIndex: 2,
        hints: [
          "Scan for the negative preterite phrase **no pudimos entrar en…** (*we could not enter…*).",
          "Check why: *porque estaba cerrada* (because it was closed — feminine!).",
        ],
        explanation:
          "The writer states **no pudimos entrar en la catedral porque estaba cerrada** — only **the cathedral** was closed, whereas they strolled through the old town and photographed the bridge. Skimming too quickly and picking the first noun mentioned (*museo*) is a frequent reading trap.",
      },
      {
        id: "hotels-places-reviews-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Audit a Spanish hotel booking message for PARA vs POR",
        question:
          "A student wrote this hotel email: *«Hola, quisiera reservar una habitación doble con dos camas por cinco noches. ¿Tiene ducha y balcón?»* Which ONE change is needed to follow the course booking rule (**para** + length of stay)?",
        options: [
          "Change «por cinco noches» to «para cinco noches».",
          "Change «quisiera reservar» to «quisiera reservo».",
          "Change «una habitación doble» to «un habitación doble».",
          "Change «¿Tiene ducha y balcón?» to «¿Es ducha y balcón?».",
        ],
        answerIndex: 0,
        hints: [
          "Apply the hotel booking rule: **PARA** length of stay, **POR** nightly rate.",
          "Check whether *quisiera + infinitive*, *una habitación* and *¿Tiene…?* are already correct.",
        ],
        explanation:
          "The course rule is **para** for the length of stay (**para cinco noches**) and *por* for the price (*por noche*). Changing *reservar* to *reservo* or *una* to *un* would introduce errors into already accurate Spanish.",
      },
      {
        id: "hotels-places-reviews-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Evaluate balanced reasoning in an apartment review",
        question:
          "Read Diego's review:\n*«Alquilamos un apartamento turístico cerca del estadio. Aunque era pequeño, estaba impecablemente limpio y tenía una terraza luminosa. Por eso le doy cuatro estrellas y lo recomiendo a parejas.»*\n\nWhy does Diego still give the apartment four stars despite its small size?",
        options: [
          "Because it included full board and room service.",
          "Because it was spotlessly clean and had a bright terrace.",
          "Because it was a historic parador with sea views.",
          "Because it had a heated swimming pool and a gym.",
        ],
        answerIndex: 1,
        hints: [
          "Look right after the concession *Aunque era pequeño* (*Although it was small*).",
          "Translate *impecablemente limpio* and *una terraza luminosa*.",
        ],
        explanation:
          "Despite being small (*pequeño*), the apartment **estaba impecablemente limpio y tenía una terraza luminosa** (was spotlessly clean and had a bright terrace). Guessing extra hotel facilities like a gym or full board that are never mentioned is a classic reading pitfall.",
      },
    ],
  },

  // =========================================================================
  // PAPER M5: Reception Dialogues, Problems & Ser vs Estar
  // =========================================================================
  {
    id: "hotels-places-reviews-m5",
    title: "MCQ Paper 5 — Reception Dialogues, Problems & Ser vs Estar",
    questions: [
      {
        id: "hotels-places-reviews-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "booking-and-problems",
        strategy: "Open hotel dialogues with polite formal Spanish",
        question:
          "Which polite Spanish word should you use to say *Excuse me* when starting a hotel complaint at reception?",
        options: [
          "En resumen",
          "Disculpe",
          "De nada",
          "Sin duda",
        ],
        answerIndex: 1,
        hints: [
          "Think of the formal polite partner to *Perdone…*.",
        ],
        explanation:
          "**Disculpe** (like *Perdone*) is the formal polite way to say *Excuse me* to a receptionist. Phrases like *De nada* (*You're welcome*) or *En resumen* (*In summary*) belong in completely different contexts.",
      },
      {
        id: "hotels-places-reviews-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "booking-and-problems",
        strategy: "Recognise checkout and billing vocabulary",
        question:
          "When checking out of a hotel in Spain, what is **la factura**?",
        options: [
          "The hotel room key.",
          "The buffet breakfast menu.",
          "The official complaint form.",
          "The hotel bill.",
        ],
        answerIndex: 3,
        hints: [
          "Think of what you check and pay at reception at the end of a stay.",
        ],
        explanation:
          "**La factura** means **the hotel bill** (invoice). A common trap is confusing *la factura* with *la hoja de reclamaciones* (complaint form) or *la llave* (key).",
      },
      {
        id: "hotels-places-reviews-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "booking-and-problems",
        strategy: "Use hay with ruido for hotel noise complaints",
        question:
          "How do you complain naturally in Spanish that *It is too noisy*?",
        options: [
          "Hay demasiado ruido.",
          "Es demasiado ruido.",
          "Está demasiada ruido.",
          "Falta demasiado ruido.",
        ],
        answerIndex: 0,
        hints: [
          "Spanish says *there is* too much noise: **ruido** goes with *haber* (*hay*), not *ser* or *estar*.",
        ],
        explanation:
          "**Hay demasiado ruido** is the authentic Spanish expression for *It is too noisy*. Translating English *It is* literally with *es* or *está* is a frequent student mistake.",
      },
      {
        id: "hotels-places-reviews-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "writing-hotel-reviews",
        strategy: "Distinguish positive hotel review adjectives",
        question:
          "Which Spanish review adjective translates *bright / well-lit*?",
        options: [
          "ruidoso",
          "lujoso",
          "luminoso",
          "espacioso",
        ],
        answerIndex: 2,
        hints: [
          "Think of the English word *luminous* (full of light).",
        ],
        explanation:
          "**Luminoso** means *bright / well-lit*. Learners often confuse similar *-oso* adjectives such as *lujoso* (luxurious), *ruidoso* (noisy) and *espacioso* (spacious).",
      },
      {
        id: "hotels-places-reviews-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Separate ser (defining trait) from estar (temporary state)",
        question:
          "Choose the accurate present verbs: *Este hotel ___ un edificio histórico, pero hoy el restaurante ___ cerrado.*",
        options: [
          "está … es",
          "es … es",
          "está … está",
          "es … está",
        ],
        answerIndex: 3,
        hints: [
          "*Un edificio histórico* is a noun phrase saying what the hotel is.",
          "Being closed today (*hoy… cerrado*) is a temporary state!",
        ],
        explanation:
          "Identifying what something is (verb + noun phrase) takes **ser** (**es un edificio histórico**), while temporary conditions like being closed today take **estar** (**está cerrado**). Swapping *ser* and *estar* or using *es* for both is the classic hotel-description trap.",
      },
      {
        id: "hotels-places-reviews-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Match estar and roto/rota/rotos/rotas to plural feminine nouns",
        question:
          "Complete this hotel complaint accurately: *Perdone, las ventanas del balcón ___ y entra mucho viento.*",
        options: [
          "son rotas",
          "están rotas",
          "está rota",
          "están rotos",
        ],
        answerIndex: 1,
        hints: [
          "Being broken is a temporary state → **estar**.",
          "*Las ventanas* is **feminine plural**, so match both the verb and adjective.",
        ],
        explanation:
          "*Las ventanas* is feminine plural and being broken is a temporary state, requiring **están rotas**. Common traps are using *ser* (*son rotas*) or keeping masculine *rotos* / singular *está rota*.",
      },
      {
        id: "hotels-places-reviews-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Agree faltar with plural vs singular missing items",
        question:
          "Complete the guest's request accurately: *Disculpe, en nuestra habitación familiar ___ tres toallas limpias y ___ una almohada.*",
        options: [
          "faltan … falta",
          "falta … faltan",
          "falta … falta",
          "faltan … faltan",
        ],
        answerIndex: 0,
        hints: [
          "Look at the missing item right after each gap: *tres toallas* (plural) vs *una almohada* (singular).",
          "Use **faltan** for plural items and **falta** for a single item.",
        ],
        explanation:
          "Plural *tres toallas limpias* takes **faltan**, while singular *una almohada* takes **falta**. Learners often reverse the two or default to singular *falta* for every missing item.",
      },
      {
        id: "hotels-places-reviews-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Ask for a hotel repair with formal ¿Puede + infinitive?",
        question:
          "On a freezing winter night in Madrid, the hotel radiator stops working. How do you ask reception *Can you repair the heating, please?*",
        options: [
          "¿Puedo reparar la calefacción, por favor?",
          "¿Puede repara la calefacción, por favor?",
          "¿Puede reparar la calefacción, por favor?",
          "¿Puede reparar el calefacción, por favor?",
        ],
        answerIndex: 2,
        hints: [
          "Formal *usted* (*Can you…*) is **¿Puede…?** (whereas *¿Puedo…?* means *Can I…?*).",
          "Keep the second verb in the infinitive (**reparar**) and check the gender of *la calefacción*.",
        ],
        explanation:
          "**¿Puede reparar la calefacción, por favor?** pairs formal *usted* **puede** with infinitive **reparar** and feminine **la calefacción**. Writing *¿Puedo…?* accidentally asks *Can I repair it myself?*, and *repara* double-conjugates the verb.",
      },
      {
        id: "hotels-places-reviews-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Know Spain's hoja de reclamaciones cultural right",
        question:
          "In Spain, what is **una hoja de reclamaciones** that a dissatisfied hotel guest can ask to fill in?",
        options: [
          "An official complaint form that hotels must legally provide.",
          "A free voucher for a guided sightseeing tour of the town.",
          "A booking confirmation showing the room price per night.",
          "A breakfast order card left outside the bedroom door.",
        ],
        answerIndex: 0,
        hints: [
          "Connect *reclamaciones* to *reclamar* / *complaints*.",
          "Remember this is a formal consumer right in every hotel and shop in Spain.",
        ],
        explanation:
          "**Una hoja de reclamaciones** is an **official complaint form** that every hotel in Spain is legally required to supply on request. Confusing *reclamaciones* with a reservation receipt or tourist leaflet is a common vocabulary trap.",
      },
      {
        id: "hotels-places-reviews-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Treat collective noun el personal as grammatically singular",
        question:
          "Complete accurately in the present tense: *Aunque el hotel es antiguo, el personal ___ muy amable y siempre ___ a los huéspedes.*",
        options: [
          "son … ayudan",
          "es … ayudas",
          "está … ayuda",
          "es … ayuda",
        ],
        answerIndex: 3,
        hints: [
          "Remember **el personal** (*the staff*) is a masculine **singular** noun in Spanish.",
          "Because *amable* describes a defining character trait, pair singular *ser* (**es**) with singular **ayuda**.",
        ],
        explanation:
          "**El personal** is grammatically singular, so both verbs must stay 3rd-person singular: **es** (*ser* for personality) and **ayuda**. Treating *the staff* as plural (*son … ayudan*) is a classic English-interference trap.",
      },
      {
        id: "hotels-places-reviews-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Decode bathroom options in hotel booking questions",
        question:
          "A guest asks at reception: *«¿Tiene la habitación doble ducha o bañera?»* What is the guest checking?",
        options: [
          "Whether the room has sea views or mountain views.",
          "Whether the room has twin beds or a double bed.",
          "Whether the room has a shower or a bathtub.",
          "Whether the room has air conditioning or heating.",
        ],
        answerIndex: 2,
        hints: [
          "Focus on the two feminine bathroom nouns: **ducha** and **bañera**.",
          "Contrast *ducha* with *bañera* (*baño* = bath/bathroom).",
        ],
        explanation:
          "**Ducha** means *shower* and **bañera** means *bathtub*, so the guest is asking whether the double room has a shower or a bath. Confusing bathroom terms with bed types (*dos camas / cama de matrimonio*) is a common listening/reading slip.",
      },
      {
        id: "hotels-places-reviews-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Conjugate regular -AR and -IR verbs in nosotros preterite",
        question:
          "Complete accurately for **nosotros** in the preterite: *El sábado pasado ___ la galería de arte y ___ a la torre del castillo.*",
        options: [
          "visité … subí",
          "visitamos … subimos",
          "visitamos … subemos",
          "visitaron … subieron",
        ],
        answerIndex: 1,
        hints: [
          "Check the subject (*nosotros*): *-AR* takes **-amos** and *-IR* takes **-imos** in the preterite.",
          "Watch out for invented *-emos* on an *-IR* verb like *subir*!",
        ],
        explanation:
          "For *nosotros* in the preterite, *visitar* gives **visitamos** and *subir* gives **subimos**. Learners often slip into *-emos* (*subemos*) or accidentally use *yo* forms (*visité … subí*).",
      },
      {
        id: "hotels-places-reviews-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Agree me pareció vs me parecieron with singular/plural nouns",
        question:
          "Complete both halves in the preterite: *La terraza ___ preciosa, pero los ascensores ___ demasiado lentos.*",
        options: [
          "me parecieron … me pareció",
          "me parece … me parecieron",
          "me pareció … me pareció",
          "me pareció … me parecieron",
        ],
        answerIndex: 3,
        hints: [
          "Check the grammatical subject of each verb: *la terraza* (singular) vs *los ascensores* (plural).",
          "Both clauses narrate a past stay → preterite **-ió** (sg.) and **-ieron** (pl.).",
        ],
        explanation:
          "Singular *la terraza* takes **me pareció**, while plural *los ascensores* takes **me parecieron**. Leaving both singular (*me pareció … me pareció*) or switching to present *me parece* loses accuracy.",
      },
      {
        id: "hotels-places-reviews-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Match masculine lo recomiendo and future refusal in a review",
        question:
          "A guest finishes a 1-star review of **un albergue juvenil**. Which closing sentence is 100% accurate and logical?",
        options: [
          "No lo recomiendo y no volveré nunca.",
          "No la recomiendo y no volveré nunca.",
          "Lo recomiendo y no volveré nunca.",
          "No lo recomiendo y no volví nunca.",
        ],
        answerIndex: 0,
        hints: [
          "*Un albergue juvenil* is **masculine** → choose between *lo* and *la*.",
          "A 1-star review ends with a negative recommendation and a **future** verdict (*volveré*, not preterite *volví*).",
        ],
        explanation:
          "Because *el albergue juvenil* is masculine, **No lo recomiendo y no volveré nunca** matches gender (*lo*) and tense (simple future *volveré*). Using feminine *la* or preterite *volví* are frequent review-ending errors.",
      },
      {
        id: "hotels-places-reviews-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Understand why de + el obligatorily contracts to del",
        question:
          "Why is *El hotel está cerca **del** estadio* accurate, whereas *cerca **de el** estadio* is incorrect?",
        options: [
          "Because «estadio» is a plural attraction noun.",
          "Because «de + el» must contract into «del» before a masculine singular noun.",
          "Because «cerca» always requires «del» even before feminine nouns.",
          "Because «del» is only used after the verb «ser».",
        ],
        answerIndex: 1,
        hints: [
          "Look at the two words that merge: *de* + *el*.",
          "Check the gender and number of *el estadio* (masculine singular).",
        ],
        explanation:
          "In Spanish, the preposition *de* plus masculine singular article *el* **must always contract to *del*** (*cerca del estadio*). Claiming *cerca* uses *del* before feminine nouns too is a trap — feminine nouns stay *cerca de la*.",
      },
      {
        id: "hotels-places-reviews-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Extract precise room, board and fee details from a dialogue",
        question:
          "Read the reception dialogue:\n— *Recepcionista: Buenos días, Hotel Arena. ¿En qué puedo ayudarle?*\n— *Cliente: Quisiera reservar una habitación doble con vistas al mar para cuatro noches en pensión completa. ¿El aparcamiento está incluido?*\n— *Recepcionista: Sí, es gratuito, pero las habitaciones con vistas al mar solo tienen ducha, no bañera.*\n\nWhich statement is TRUE about this booking?",
        options: [
          "Parking costs extra and the guest requested half board.",
          "Parking is free and the sea-view room has a bathtub.",
          "Parking is free and full board is requested, but the room only has a shower.",
          "The guest wants two single rooms for three nights with breakfast only.",
        ],
        answerIndex: 2,
        hints: [
          "Check three details: *pensión completa* (full board), *es gratuito* (parking is free), and *solo tienen ducha, no bañera*.",
          "Spot which option gets ALL three details right without mixing up *ducha* and *bañera*.",
        ],
        explanation:
          "The guest books **pensión completa** (full board), the receptionist confirms parking **es gratuito** (is free), and the sea-view rooms **solo tienen ducha, no bañera** (only have a shower, no bath). Confusing *ducha* and *bañera* or *pensión completa* and *media pensión* creates the main traps.",
      },
      {
        id: "hotels-places-reviews-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Spot the ONLY ser vs estar error across four hotel sentences",
        question:
          "Three of these Spanish hotel sentences use **ser** and **estar** accurately. Which ONE contains a mistake?",
        options: [
          "El hotel es muy cerca de la plaza mayor, así que fuimos a pie.",
          "El hotel es muy moderno y tiene un gimnasio excelente.",
          "La recepción está al lado del comedor principal.",
          "Las sábanas de la cama estaban sucias cuando llegamos.",
        ],
        answerIndex: 0,
        hints: [
          "Audit every use of *ser* and *estar* against traits vs physical location vs temporary condition.",
          "Check which sentence uses *es* to describe WHERE the hotel is located!",
        ],
        explanation:
          "Physical location ALWAYS requires **estar**, even for permanent buildings, so it MUST be *El hotel **está** muy cerca de la plaza mayor* (NEVER *es cerca*). Many students wrongly think buildings use *ser* for location because they cannot move.",
      },
      {
        id: "hotels-places-reviews-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hotel-types-facilities",
        strategy: "Audit Spanish accents across booking and room sentences",
        question:
          "Three of these sentences have 100% accurate Spanish accents. Which ONE contains an accent error?",
        options: [
          "¿A qué hora se sirve el desayuno bufé en el comedor?",
          "Todas las habitaciones tienen aire acondicionado y wifi gratis.",
          "Quisiera reservar una habitación individual con baño propio.",
          "En el hotel hay veinte habitaciónes cómodas con balcón.",
        ],
        answerIndex: 3,
        hints: [
          "Check question words (*qué*), singular *-ción* nouns (*habitación*), and plural *-ciones* nouns.",
          "Remember what happens to the written accent when *habitación* becomes plural!",
        ],
        explanation:
          "Plural **habitaciones** MUST drop the written accent from singular *habitación*, so *habitaciónes* is an accent error. Leaving the accent on plural *-ciones* nouns is one of the most frequent Year 9 exam mistakes.",
      },
      {
        id: "hotels-places-reviews-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Combine invariable había with past estar for location and state",
        question:
          "Complete all three past-tense gaps accurately: *En el pueblo ___ una iglesia antigua; nuestra casa rural ___ cerca del puente y el primer día la cocina ___ un poco sucia.*",
        options: [
          "habían … estaba … era",
          "había … estaba … estaba",
          "había … era … era",
          "hay … estaba … estaba",
        ],
        answerIndex: 1,
        hints: [
          "Gap 1 expresses past existence (*there was*) → **había**.",
          "Gap 2 is physical location (*near the bridge*) and Gap 3 is a temporary state (*dirty on the first day*) → BOTH take past **estar** (**estaba**)!",
        ],
        explanation:
          "Past existence uses **había**, physical location uses **estaba**, and a temporary dirty condition uses **estaba**. Using *era* for location or temporary dirtiness, or present *hay* in a past narrative, are the chief student traps.",
      },
      {
        id: "hotels-places-reviews-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Identify cause and resolution in a formal complaint email",
        question:
          "Read the complaint email to a hotel manager:\n*«Estimada directora: me alojé tres noches en la habitación 204. Aunque la ubicación cerca del mercado era estupenda, no funcionaba la calefacción y faltaban toallas limpias. Hablé dos veces en recepción, pero nadie reparó el problema. Por eso pido un reembolso parcial.»*\n\nWhy is the guest asking for a partial refund?",
        options: [
          "Because the hotel was far from the market and the restaurant was closed.",
          "Because the manager was rude and refused to provide breakfast.",
          "Because the heating failed, clean towels were missing, and reception never fixed it.",
          "Because the guest wants to cancel a four-night booking for next summer.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the concession *Aunque la ubicación cerca del mercado era estupenda* (location was actually great!).",
          "Look at the issues right after that: *no funcionaba la calefacción*, *faltaban toallas limpias*, and *nadie reparó el problema*.",
        ],
        explanation:
          "The guest praises the location near the market, but requests a partial refund (*un reembolso parcial*) because **the heating did not work, clean towels were missing, and nobody fixed the issue** despite speaking to reception twice. Misreading the *Aunque* clause often tricks students into thinking the location was bad.",
      },
    ],
  },

  // =========================================================================
  // PAPER M6: Authentic Reviews, Reading & Mixed Mastery
  // =========================================================================
  {
    id: "hotels-places-reviews-m6",
    title: "MCQ Paper 6 — Authentic Reviews, Reading & Mixed Mastery",
    questions: [
      {
        id: "hotels-places-reviews-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "writing-hotel-reviews",
        strategy: "Give an authentic Spanish star rating",
        question:
          "How do you write *I give it four out of five stars* in an authentic Spanish hotel review?",
        options: [
          "Me doy cuatro de cinco estrellas.",
          "Le dio cuatro de cinco estrellas.",
          "Le doy cuatro por cinco estrellas.",
          "Le doy cuatro de cinco estrellas.",
        ],
        answerIndex: 3,
        hints: [
          "*I give it* = **Le doy** (present *yo* of *dar* + indirect pronoun *le*), and *out of* = **de**.",
        ],
        explanation:
          "**Le doy cuatro de cinco estrellas** uses *le doy* (*I give it*) and **de** for *out of*. Common traps are writing *me doy* (*I give myself*), past *le dio* (*he/she gave*), or *por* instead of *de*.",
      },
      {
        id: "hotels-places-reviews-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "places-of-interest",
        strategy: "Match sightseeing tour vocabulary accurately",
        question:
          "On a Spanish museum leaflet, what does **la visita guiada** mean?",
        options: [
          "The entrance ticket.",
          "The guided tour.",
          "The panoramic view.",
          "The historic centre.",
        ],
        answerIndex: 1,
        hints: [
          "Connect *visita* (visit) and *guiada* (guided).",
        ],
        explanation:
          "**La visita guiada** means **the guided tour**. Learners sometimes mix it up with *la entrada* (entrance ticket) or *las vistas panorámicas* (panoramic views).",
      },
      {
        id: "hotels-places-reviews-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hotel-types-facilities",
        strategy: "Match accommodation types with their setting",
        question:
          "Which Spanish phrase translates *a rural cottage in the countryside*?",
        options: [
          "un albergue juvenil en el centro",
          "un apartamento turístico en la costa",
          "una casa rural en el campo",
          "un parador antiguo en la plaza",
        ],
        answerIndex: 2,
        hints: [
          "*Rural cottage* = **una casa rural**, and *in the countryside* = **en el campo**.",
        ],
        explanation:
          "**Una casa rural en el campo** accurately translates *a rural cottage in the countryside*. Choosing *un albergue juvenil* (youth hostel) or *un apartamento turístico* (holiday flat) names a different accommodation type.",
      },
      {
        id: "hotels-places-reviews-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Keep impersonal se puede singular before infinitive + plural noun",
        question:
          "Complete this travel brochure sentence accurately: *Desde lo alto de la torre ___ ver unas vistas panorámicas espectaculares.*",
        options: [
          "se puede",
          "se puedes",
          "puede se",
          "se puedo",
        ],
        answerIndex: 0,
        hints: [
          "Impersonal *you can / one can* + infinitive ALWAYS starts with **se** followed by 3rd-person singular **puede**.",
          "Never conjugate *poder* to *puedes* or *puedo* after impersonal *se*.",
        ],
        explanation:
          "**Se puede** + infinitive (*se puede ver*) translates *you can see / one can see*. Putting *se* after *puede* (*puede se*) or writing *se puedes* are classic word-order and conjugation errors.",
      },
      {
        id: "hotels-places-reviews-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Identify a sightseeing attraction from a Spanish definition",
        question:
          "Which place of interest matches this Spanish clue: *«Es un edificio enorme con miles de asientos donde los aficionados ven partidos de fútbol o conciertos»*?",
        options: [
          "el acuario",
          "el estadio",
          "el mercado",
          "el palacio",
        ],
        answerIndex: 1,
        hints: [
          "Pick out the key clues: *miles de asientos* (thousands of seats) and *partidos de fútbol o conciertos*.",
          "Which masculine venue hosts football matches and concerts?",
        ],
        explanation:
          "Thousands of seats for football matches (*partidos de fútbol*) and concerts clearly describe **el estadio** (the stadium), not *el acuario* (aquarium), *el mercado* (market) or *el palacio* (palace).",
      },
      {
        id: "hotels-places-reviews-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Contrast nosotros present and simple future of alojarse",
        question:
          "Complete both tenses accurately for **mi familia y yo**: *Cada verano ___ en un camping, pero el próximo agosto ___ en un hotel de tres estrellas.*",
        options: [
          "nos alojamos … nos alojaremos",
          "alojamos … alojaremos",
          "nos alojamos … nos alojarémos",
          "nos alojaremos … nos alojamos",
        ],
        answerIndex: 0,
        hints: [
          "*Cada verano* = present (**nos alojamos**); *el próximo agosto* = simple future (**nos alojaremos**).",
          "Keep reflexive **nos** on BOTH verbs, and remember simple future *-emos* carries **NO written accent**!",
        ],
        explanation:
          "**Nos alojamos** (present *nosotros*) paired with **nos alojaremos** (simple future *nosotros*, no accent on *-emos*) keeps reflexive **nos** on both verbs. Dropping *nos* or adding a false accent (*alojarémos*) are common Year 9 slips.",
      },
      {
        id: "hotels-places-reviews-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Select the exact board regime for a family's meal plan",
        question:
          "Read a family's holiday plan: *«Como queremos comer al mediodía en restaurantes locales, solo necesitamos el desayuno y la cena en el hotel.»* Which board option fits best?",
        options: [
          "pensión completa",
          "alojamiento y desayuno",
          "servicio de habitaciones",
          "media pensión",
        ],
        answerIndex: 3,
        hints: [
          "They want **two** meals at the hotel (*el desayuno y la cena*), NOT lunch (*al mediodía*).",
          "Match two meals to the Spanish phrase for *half board*.",
        ],
        explanation:
          "Breakfast plus dinner (two meals) is **media pensión** (*half board*). Choosing *pensión completa* would unnecessarily pay for lunch too, while *alojamiento y desayuno* excludes dinner.",
      },
      {
        id: "hotels-places-reviews-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Use accented Spanish question words with inverted ¿",
        question:
          "Complete the hotel guest's question with 100% accurate accents and meaning:\n— *«___ está el gimnasio del hotel?»*\n— *«Está en la segunda planta, al lado de la terraza.»*",
        options: [
          "¿Donde",
          "¿Cuánto",
          "¿Dónde",
          "¿A qué hora",
        ],
        answerIndex: 2,
        hints: [
          "The reply gives a **location** (*on the second floor, next to the terrace*), so you need *Where?*.",
          "Every Spanish interrogative word carries a written accent!",
        ],
        explanation:
          "**¿Dónde** (*Where?*) matches the location reply and includes the mandatory accent on *ó*. Writing *¿Donde* without an accent or choosing *¿Cuánto* (*How much?*) are frequent exam errors.",
      },
      {
        id: "hotels-places-reviews-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Use querer + infinitive to escalate a billing problem",
        question:
          "Complete this polite complaint accurately: *Disculpe, ___ hablar con la directora porque hay un error en la factura.*",
        options: [
          "quieres",
          "quiero",
          "quejo",
          "quisiera hablo",
        ],
        answerIndex: 1,
        hints: [
          "You need the *yo* form of *querer* (*I want*) directly before the infinitive *hablar*.",
          "Never conjugate both verbs in a row (*quisiera hablo* is double-conjugated!).",
        ],
        explanation:
          "**Quiero** + infinitive (*quiero hablar con la directora*) clearly expresses *I want to speak with the manager*. Writing *quieres* uses the wrong person (*tú*), and *quejo* lacks both reflexive *me* and the right structure.",
      },
      {
        id: "hotels-places-reviews-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Agree nos encantaron with a plural noun, not with nosotros",
        question:
          "Complete accurately in the preterite: *En el casco antiguo de Salamanca nos ___ las plazas iluminadas por la noche.*",
        options: [
          "encantó",
          "encantamos",
          "encantan",
          "encantaron",
        ],
        answerIndex: 3,
        hints: [
          "With *encantar*, the grammatical subject is **las plazas iluminadas** (plural!), NOT *nosotros*.",
          "Choose the 3rd-person plural preterite ending (**-aron**).",
        ],
        explanation:
          "*Las plazas iluminadas* is plural, so *encantar* takes 3rd-person plural preterite **nos encantaron**. A very common student trap is seeing *nos* and wrongly conjugating *encantamos*, or leaving singular *encantó*.",
      },
      {
        id: "hotels-places-reviews-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Close a masculine-noun review with En resumen, lo recomiendo",
        question:
          "You are concluding a positive review of **un camping familiar**. Which phrase translates *In summary, I recommend it* accurately?",
        options: [
          "En resumen, lo recomiendo.",
          "En resumen, la recomiendo.",
          "Por otro lado, lo recomiendo.",
          "En resumen, me recomiendo.",
        ],
        answerIndex: 0,
        hints: [
          "*In summary* = **En resumen**; *un camping* is **masculine** (*lo* vs *la*).",
          "Watch out for *me recomiendo* (which would mean *I recommend myself*!).",
        ],
        explanation:
          "**En resumen, lo recomiendo** matches masculine *el camping* with **lo** and uses **En resumen** for *In summary*. Choosing *la recomiendo* mismatches gender, and *Por otro lado* introduces a contrast rather than a conclusion.",
      },
      {
        id: "hotels-places-reviews-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Classify positive vs negative review adjectives",
        question:
          "Which pair of Spanish hotel adjectives are BOTH **positive** qualities?",
        options: [
          "limpio / sucio",
          "cómodo / lento",
          "espacioso / acogedor",
          "ruidoso / incómodo",
        ],
        answerIndex: 2,
        hints: [
          "Translate each adjective carefully — eliminate any pair containing a drawback like *dirty*, *slow* or *noisy*.",
          "Check the meanings of **espacioso** and **acogedor**.",
        ],
        explanation:
          "**Espacioso** (*spacious*) and **acogedor** (*cosy / welcoming*) are both positive review adjectives. The other pairs either mix positive and negative (*limpio/sucio*, *cómodo/lento*) or are both negative (*ruidoso/incómodo*).",
      },
      {
        id: "hotels-places-reviews-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Keep regular simple future stem on volver (no o → ue)",
        question:
          "Complete the family's positive review verdict using the **nosotros** simple future of *volver* (*we will return*): *Nos encantó este apartamento turístico; ___ el verano que viene sin duda.*",
        options: [
          "vuelveremos",
          "volveré",
          "volvimos",
          "volveremos",
        ],
        answerIndex: 3,
        hints: [
          "The subject is **nosotros** (*nos encantó* = we loved it) and the time phrase is *el verano que viene* (future).",
          "Simple future keeps the full infinitive *volver* + **-emos** with NO *o → ue* stem change!",
        ],
        explanation:
          "**Volveremos** (*we will return*) adds *-emos* directly to the infinitive *volver*. Inventing a stem change (*vuelveremos*) or picking preterite *volvimos* are classic future-tense traps.",
      },
      {
        id: "hotels-places-reviews-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "places-of-interest",
        strategy: "Spot a false statement in a multi-tense sightseeing postcard",
        question:
          "Read Carlos's postcard from Granada:\n*«Ayer compré la entrada para el palacio y fui a una visita guiada. Había muchísima gente en los jardines, pero valió la pena. Mañana voy a pasear por el mercado y comprar recuerdos para mis padres.»*\n\nWhich statement is FALSE according to Carlos?",
        options: [
          "He bought an entrance ticket and took a guided palace tour.",
          "He found the palace gardens completely quiet and empty.",
          "He thought the palace visit was worthwhile despite the crowds.",
          "He plans to stroll through the market to buy souvenirs tomorrow.",
        ],
        answerIndex: 1,
        hints: [
          "Check what *Había muchísima gente en los jardines* means.",
          "Compare each English statement directly against Carlos's past and future sentences.",
        ],
        explanation:
          "Carlos specifically writes **Había muchísima gente en los jardines** (*There were loads of people in the gardens*), so saying they were quiet and empty is FALSE. Missing superlative *muchísima* (*a huge amount of*) is the main reading trap.",
      },
      {
        id: "hotels-places-reviews-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hotel-types-facilities",
        strategy: "Audit reflexive alojarse, preposition en, gender and al mar",
        question:
          "A student is proofreading four draft sentences about a coastal stay. Which version gets reflexive **alojarse**, preposition **en**, noun gender, and **al mar** all right?",
        options: [
          "El mes pasado me alojé en una habitación individual con vistas al mar.",
          "El mes pasado alojé en una habitación individual con vistas al mar.",
          "El mes pasado me alojé en un habitación individual con vistas a el mar.",
          "El mes pasado me alojé a una habitación individual con vistas al mar.",
        ],
        answerIndex: 0,
        hints: [
          "Check four checkpoints: reflexive **me alojé**, preposition **en**, feminine **una habitación**, and contracted **al mar**.",
          "Only one option passes all four checks simultaneously.",
        ],
        explanation:
          "**Me alojé en una habitación individual con vistas al mar** nails every rule: reflexive *me*, location *en*, feminine *una habitación*, and contraction *al mar*. Dropping *me*, writing *a una habitación*, or leaving *a el mar* uncontracted are the top accommodation traps.",
      },
      {
        id: "hotels-places-reviews-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Track multiple guest complaints accurately by room number",
        question:
          "Read two messages sent to hotel reception:\n- **Sofía (Habitación 108):** *«Perdone, no funciona el wifi y el aire acondicionado está roto.»*\n- **Mateo (Habitación 312):** *«Disculpe, no hay agua caliente en la ducha y faltan dos toallas.»*\n\nWhat needs to be fixed in Room 108?",
        options: [
          "The hot water in the shower and two missing towels.",
          "The broken lift and the dirty bed sheets.",
          "The non-working Wi-Fi and the broken air conditioning.",
          "The noisy street balcony and the missing pillow.",
        ],
        answerIndex: 2,
        hints: [
          "Match **Habitación 108** to **Sofía's** message, not Mateo's.",
          "Translate *no funciona el wifi* and *el aire acondicionado está roto*.",
        ],
        explanation:
          "Room 108 belongs to Sofía, who reports that **the Wi-Fi is not working and the air conditioning is broken**. Mixing up Sofía's room (108) with Mateo's shower/towel complaint in Room 312 is the deliberate reading trap.",
      },
      {
        id: "hotels-places-reviews-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Explain backwards agreement on decepcionar",
        question:
          "Why does a native Spanish speaker write *Me **decepcionaron** las habitaciones* instead of *Me **decepcionó** las habitaciones*?",
        options: [
          "Because the speaker is using the plural pronoun «nosotros».",
          "Because «las habitaciones» is the plural grammatical subject that caused the disappointment.",
          "Because the verb «decepcionar» never has a singular form in the preterite.",
          "Because feminine nouns always take the «-aron» ending in Spanish.",
        ],
        answerIndex: 1,
        hints: [
          "Translate *Me decepcionaron las habitaciones* literally: *The rooms disappointed me*.",
          "Ask: what is the grammatical **subject** performing the action of disappointing?",
        ],
        explanation:
          "Just like *gustar* and *encantar*, **decepcionar** agrees with the thing causing the feeling — here plural **las habitaciones** (*The rooms disappointed me*), requiring plural **decepcionaron**. Assuming the verb agrees with *me* or with feminine gender is a classic misconception.",
      },
      {
        id: "hotels-places-reviews-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Compare three Spanish hotel reviews against traveller needs",
        question:
          "Read three short reviews:\n- **Hotel Azul (★★★★★):** *«Ubicación perfecta junto al puerto deportivo, desayuno bufé delicioso y piscina climatizada.»*\n- **Hostal Norte (★★★☆☆):** *«Personal muy amable y limpio, pero no tiene ascensor y las escaleras son estrechas.»*\n- **Camping Sol (★☆☆☆☆):** *«Ruido hasta las tres de la madrugada y baños sucios. No volveré nunca.»*\n\nWhich accommodation best suits a traveller looking for a heated pool beside the marina?",
        options: [
          "Hotel Azul, because it has a heated pool right by the marina.",
          "Hostal Norte, because it has a fast lift and spacious stairs.",
          "Camping Sol, because it is quiet and spotless near the marina.",
          "Hostal Norte, because it sits beside the marina with buffet breakfast.",
        ],
        answerIndex: 0,
        hints: [
          "Scan all three reviews for **puerto deportivo** (marina) and **piscina climatizada** (heated pool).",
          "Eliminate places that mention drawbacks like *no tiene ascensor* or *ruido*.",
        ],
        explanation:
          "**Hotel Azul** explicitly mentions *junto al puerto deportivo* (next to the marina) and *piscina climatizada* (heated swimming pool). Mixing up *Hostal Norte's* missing lift (*no tiene ascensor*) or *Camping Sol's* noise is a typical multi-text reading trap.",
      },
      {
        id: "hotels-places-reviews-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "places-of-interest",
        strategy: "Switch cleanly across preterite, impersonal se puede and simple future",
        question:
          "Complete all three gaps across Past, Present and Future accurately: *El año pasado ___ a la torre de la iglesia; hoy ___ comprar entradas en línea, y el año que viene ___ el jardín botánico.*",
        options: [
          "subé … se puede … visitaré",
          "subí … se puedes … visitaré",
          "subo … se puede … visité",
          "subí … se puede … visitaré",
        ],
        answerIndex: 3,
        hints: [
          "*Subir* is a regular **-IR** verb, so *yo* preterite is **subí** (NOT *-é*!).",
          "Impersonal *you can* is **se puede** + infinitive, and *el año que viene* takes simple future **visitaré**.",
        ],
        explanation:
          "**Subí** (*-IR* *yo* preterite) → **se puede** (invariable impersonal modal) → **visitaré** (simple future *yo*) aligns all three time frames cleanly. Writing *subé* (applying an *-AR* ending to *-IR* *subir*) or *se puedes* are classic exam slips.",
      },
      {
        id: "hotels-places-reviews-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Audit plural opinion verbs, feminine la recomiendo and simple future",
        question:
          "A student closes a review of **esta catedral histórica**. Which ONE of these four sentences is 100% accurate?",
        options: [
          "Me gustó las vistas desde la torre; lo recomiendo y volveré sin duda.",
          "Me gustaron las vistas desde la torre; lo recomiendo y volverá sin duda.",
          "Me gustaron las vistas desde la torre; la recomiendo y volveré sin duda.",
          "Me gustaron las vistas desde la torre; la recomendo y volví sin duda.",
        ],
        answerIndex: 2,
        hints: [
          "Check three grammar checkpoints: plural *las vistas* (**me gustaron**), feminine *la catedral* (**la recomiendo**), and *yo* simple future (**volveré**).",
          "Watch out for *recomendo* (missing *e → ie* stem change) and *volverá* (wrong person)!",
        ],
        explanation:
          "**Me gustaron las vistas desde la torre; la recomiendo y volveré sin duda** satisfies plural agreement (*gustaron*), feminine pronoun + stem change (*la recomiendo*), and *yo* simple future (*volveré*). Any slip in *lo/la*, *gustó/gustaron*, *recomendo*, or *volví/volverá* breaks exam accuracy.",
      },
    ],
  },
];
