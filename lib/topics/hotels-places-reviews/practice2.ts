import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER P3: Sightseeing, Accommodation & Polite Booking
  // =========================================================================
  {
    id: "hotels-places-reviews-p3",
    title: "Written Paper 3 — Sightseeing, Accommodation & Polite Booking",
    questions: [
      {
        id: "hotels-places-reviews-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "places-of-interest",
        strategy: "Combine present hay with se puede + infinitive",
        marks: 2,
        question:
          "Translate into accurate Spanish:\n\n*In the city centre there is a lively market and you can buy fresh fruit.*",
        modelAnswer:
          "En el centro de la ciudad hay un mercado animado y se puede comprar fruta fresca.",
        markScheme: [
          {
            point: "Present existence + noun/adjective order: *hay un mercado animado*.",
            keywords: ["hay un mercado", "mercado animado"],
          },
          {
            point: "Impersonal recommendation: *se puede comprar fruta fresca* (infinitive after *se puede*).",
            keywords: ["se puede comprar", "fruta fresca"],
          },
        ],
        hints: [
          "Use **hay** for *there is* and place descriptive adjectives (*animado*, *fresca*) AFTER the noun.",
        ],
        commonError:
          "Conjugating the verb after *se puede* (*se puede compras*) or putting *animado* before *mercado*.",
      },
      {
        id: "hotels-places-reviews-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "hotel-types-facilities",
        strategy: "Use reflexive nos alojamos en + accommodation and facilities",
        marks: 2,
        question:
          "Translate into accurate Spanish:\n\n*We stayed in a three-star hotel with a gym and a terrace.*",
        modelAnswer:
          "Nos alojamos en un hotel de tres estrellas con gimnasio y terraza.",
        markScheme: [
          {
            point: "Reflexive *nosotros* preterite + location preposition *en*: *Nos alojamos en un hotel de tres estrellas*.",
            keywords: ["nos alojamos", "tres estrellas"],
          },
          {
            point: "Both hotel facilities accurately spelled: *gimnasio* and *terraza*.",
            keywords: ["gimnasio", "terraza"],
          },
        ],
        hints: [
          "Keep the *nosotros* reflexive pronoun (**nos**) before *alojamos* and use **en** (not *a*) before the hotel.",
        ],
        commonError:
          "Dropping the reflexive pronoun (*alojamos*) or writing *a un hotel* instead of *en un hotel*.",
      },
      {
        id: "hotels-places-reviews-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Chain preterite sightseeing verbs with mandatory contractions",
        marks: 3,
        question:
          "Translate into accurate Spanish using the **preterite**:\n\n*Yesterday we went to the aquarium, saw the ancient ruins, and took photos of the cathedral.*",
        modelAnswer:
          "Ayer fuimos al acuario, vimos las ruinas antiguas y sacamos fotos de la catedral.",
        markScheme: [
          {
            point: "Preterite *ir* + mandatory contraction *a + el = al*: *Ayer fuimos al acuario*.",
            keywords: ["fuimos al acuario", "al acuario"],
          },
          {
            point: "Preterite *ver* (*nosotros*) + feminine plural agreement: *vimos las ruinas antiguas*.",
            keywords: ["vimos", "ruinas antiguas"],
          },
          {
            point: "Preterite *sacar fotos* + feminine attraction: *sacamos fotos de la catedral*.",
            keywords: ["sacamos fotos", "de la catedral"],
          },
        ],
        hints: [
          "Remember *a + el* MUST contract to **al** (*al acuario*), whereas *de + la* stays two words (*de la catedral*).",
          "Check the *nosotros* preterite of *ver* (**vimos**) and feminine plural **las ruinas antiguas**.",
        ],
        commonError:
          "Leaving *a el acuario* uncontracted, inventing *veímos* for *vimos*, or writing masculine *ruinas antiguos*.",
      },
      {
        id: "hotels-places-reviews-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Use immediate future of alojarse (ellos) with views and board",
        marks: 3,
        question:
          "Translate into accurate Spanish using the **immediate future** of *alojarse*:\n\n*Next month my parents are going to stay in a peaceful rural cottage with mountain views and full board.*",
        modelAnswer:
          "El mes que viene mis padres van a alojarse en una casa rural tranquila con vistas a la montaña y pensión completa.",
        markScheme: [
          {
            point: "Immediate future reflexive for *ellos*: *van a alojarse* (or *se van a alojar*).",
            keywords: ["van a alojarse", "se van a alojar"],
          },
          {
            point: "Feminine singular agreement: *en una casa rural tranquila*.",
            keywords: ["casa rural tranquila", "una casa rural"],
          },
          {
            point: "Uncontracted *con vistas a la montaña* + *pensión completa*.",
            keywords: ["vistas a la montana", "pension completa"],
          },
        ],
        hints: [
          "For *mis padres* (*ellos*), pair *van a* with reflexive **se** (*van a alojarse* or *se van a alojar*).",
          "Check feminine agreement on *una casa rural tranquila* and keep *a la montaña* uncontracted.",
        ],
        commonError:
          "Writing *al montaña* instead of *a la montaña*, dropping reflexive *se*, or confusing *media pensión* with *pensión completa*.",
      },
      {
        id: "hotels-places-reviews-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Form three distinct polite hotel enquiry questions",
        marks: 3,
        question:
          "Write **three** polite Spanish questions to ask a receptionist before booking a stay:\n1. Ask whether the room has air conditioning and a balcony.\n2. Ask what time the buffet breakfast is served.\n3. Ask whether there is a free car park.",
        modelAnswer:
          "¿Tiene la habitación aire acondicionado y balcón? ¿A qué hora se sirve el desayuno bufé? ¿Hay aparcamiento gratis?",
        markScheme: [
          {
            point: "Question 1 using *¿Tiene…?* + *aire acondicionado* + *balcón* (with accent).",
            keywords: ["aire acondicionado", "balcon"],
          },
          {
            point: "Question 2 using *¿A qué hora se sirve el desayuno (bufé)?*.",
            keywords: ["a que hora", "se sirve"],
          },
          {
            point: "Question 3 using *¿Hay aparcamiento gratis / gratuito?*.",
            keywords: ["hay aparcamiento", "aparcamiento gratis", "aparcamiento gratuito"],
          },
        ],
        hints: [
          "Frame EVERY question with inverted **¿** and **?**, and put written accents on *qué*, *habitación*, *balcón* and *bufé*.",
          "Use **¿Tiene…?** for room features, **¿A qué hora se sirve…?** for meal times, and **¿Hay…?** for facilities.",
        ],
        commonError:
          "Forgetting inverted question marks (*¿…?*), dropping the accent on *qué*, or writing *¿Es aparcamiento?* instead of *¿Hay aparcamiento?*.",
      },
      {
        id: "hotels-places-reviews-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "places-of-interest",
        strategy: "Audit and repair four sightseeing grammar errors in context",
        marks: 4,
        question:
          "A student wrote **four** faulty sightseeing notes about Segovia:\n1. *habían muchas iglesias* (plural *-n* error on *había*)\n2. *fui a el castillo* (missing *a + el* contraction)\n3. *fotos de el puente* (missing *de + el* contraction)\n4. *se puede visitas* (conjugated verb after *se puede*)\n\nWrite ONE fluent, accurate 2–3 sentence Spanish paragraph about Segovia that repairs all four mistakes cleanly.",
        modelAnswer:
          "En Segovia había muchas iglesias antiguas y un centro precioso. Ayer fui al castillo medieval y saqué fotos del puente romano. Además, allí se puede visitar la plaza mayor y pasear tranquilamente.",
        markScheme: [
          {
            point: "Fixed invariable past existence: *había muchas iglesias* (no *-n*).",
            keywords: ["habia muchas iglesias", "habia"],
          },
          {
            point: "Fixed *a + el* contraction: *fui al castillo*.",
            keywords: ["al castillo"],
          },
          {
            point: "Fixed *de + el* contraction: *fotos del puente*.",
            keywords: ["del puente"],
          },
          {
            point: "Fixed infinitive after modal: *se puede visitar*.",
            keywords: ["se puede visitar"],
          },
        ],
        hints: [
          "Remove *-n* from *había* and switch *visitas* to the infinitive **visitar** after *se puede*.",
          "Merge BOTH mandatory masculine singular contractions: *a + el → al* and *de + el → del*.",
        ],
        commonError:
          "Fixing *al* while forgetting to contract *de + el → del*, or leaving plural *-n* on *habían* before *muchas iglesias*.",
      },
      {
        id: "hotels-places-reviews-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "hotel-types-facilities",
        strategy: "Describe ideal family accommodation using simple future of alojarse",
        marks: 4,
        question:
          "Write 3–4 sentences in Spanish describing your ideal holiday accommodation for a family trip. Include ALL four details:\n- where you will stay using the **simple future** of *alojarse*\n- room type and one room feature (e.g. balcony / en-suite bathroom / double bed / shower)\n- your preferred board option (*alojamiento y desayuno / media pensión / pensión completa*) with a brief reason\n- two hotel facilities you want.",
        modelAnswer:
          "En mis vacaciones ideales me alojaré con mi familia en un hotel de cinco estrellas cerca de la playa. Preferimos una habitación familiar con balcón y baño propio. También elegiremos media pensión porque queremos cenar en el hotel después de pasear. Por último, quiero una piscina climatizada y wifi gratis.",
        markScheme: [
          {
            point: "Simple future reflexive of *alojarse* (*me alojaré* or *nos alojaremos*) + accommodation type.",
            keywords: ["me alojare", "nos alojaremos"],
          },
          {
            point: "Room type and room feature (*habitación familiar / doble* + *balcón / baño propio / ducha / bañera / cama de matrimonio*).",
            keywords: ["habitacion familiar", "habitacion doble", "bano propio", "balcon", "ducha", "banera", "cama de matrimonio"],
          },
          {
            point: "Board option (*media pensión / pensión completa / alojamiento y desayuno*) + reason (*porque*).",
            keywords: ["media pension", "pension completa", "alojamiento y desayuno"],
          },
          {
            point: "Two hotel facilities (*piscina climatizada / wifi gratis / gimnasio / aparcamiento / terraza / aire acondicionado*).",
            keywords: ["piscina", "wifi", "gimnasio", "aparcamiento", "terraza", "aire acondicionado"],
          },
        ],
        hints: [
          "Simple future of *alojarse*: **me alojaré** (accent on *-é*) or **nos alojaremos** (NO accent!).",
          "Make sure *habitación* is feminine (*una habitación familiar*) and pair *porque* with a short reason for your board option.",
        ],
        commonError:
          "Omitting the reflexive pronoun (*alojaré* instead of *me alojaré*) or putting a false accent on *nos alojaremos*.",
      },
      {
        id: "hotels-places-reviews-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "booking-and-problems",
        strategy: "Reply politely to a Spanish hotel availability email",
        marks: 4,
        question:
          "Read this short email from a Spanish hotel receptionist:\n*«Estimado cliente: tenemos una habitación doble disponible por 95 euros por noche. ¿Cuántas noches desea quedarse y qué régimen prefiere?»*\n\nWrite a polite 4-sentence reply in Spanish that includes:\n1. A polite greeting and request to book the double room for **four nights** (using **para**).\n2. Your preferred board regime.\n3. A question asking whether the room has sea views or a terrace.\n4. A question asking whether the hotel is near the old town or train station (using **estar**).",
        modelAnswer:
          "Buenos días, quisiera reservar esa habitación doble para cuatro noches. Prefiero la media pensión, por favor. ¿Tiene la habitación vistas al mar o terraza? Además, ¿está el hotel cerca del casco antiguo?",
        markScheme: [
          {
            point: "Polite booking request (*Quisiera reservar / Me gustaría reservar*) + **para cuatro noches**.",
            keywords: ["quisiera reservar", "gustaria reservar", "para cuatro noches"],
          },
          {
            point: "Clear board choice (*media pensión / pensión completa / alojamiento y desayuno*).",
            keywords: ["media pension", "pension completa", "alojamiento y desayuno"],
          },
          {
            point: "Question asking about views or terrace (*¿Tiene… vistas al mar / terraza / balcón?*).",
            keywords: ["vistas al mar", "terraza", "balcon"],
          },
          {
            point: "Location question using **estar** (*¿Está el hotel cerca del casco antiguo / de la estación?*).",
            keywords: ["esta el hotel", "cerca del", "cerca de"],
          },
        ],
        hints: [
          "Remember **PARA** nights (**para cuatro noches**) and **estar** for physical location (**¿Está cerca del…?**).",
          "Frame both questions with **¿…?** and contract *de + el* into **del** before *casco antiguo*.",
        ],
        commonError:
          "Writing *por cuatro noches* instead of *para cuatro noches*, or using *¿Es el hotel cerca…?* instead of *¿Está…?*",
      },
      {
        id: "hotels-places-reviews-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "places-of-interest",
        strategy: "Write a 5-point mini travel guide across present and past",
        marks: 5,
        question:
          "Write a 55–70 word Spanish tourist guide entry introducing a Spanish city you visited (for example Granada, Seville, or Barcelona). Include ALL five elements:\n1. Two attractions that exist there today (**hay**).\n2. One activity visitors can do (**se puede + infinitive**) AND one rule visitors cannot break (**no se puede + infinitive**).\n3. One attraction you visited on a past trip (**preterite**) using an accurate contraction (**al** or **del**).\n4. What existed there during your trip (**había**).\n5. A closing recommendation matching feminine *la ciudad* (**la recomiendo**).",
        modelAnswer:
          "En Granada hay una catedral impresionante y un casco antiguo muy animado. En el centro se puede pasear por la plaza mayor y comprar recuerdos, pero no se puede sacar fotos con flash dentro de las iglesias. El año pasado fui al palacio histórico y saqué fotos del castillo medieval. En el mercado había muchos turistas y música tradicional. En resumen, la recomiendo a todos los viajeros.",
        markScheme: [
          {
            point: "Present **hay** introducing two accurate Spanish attractions.",
            keywords: ["hay"],
          },
          {
            point: "Both affirmative **se puede** and negative **no se puede** followed by infinitives.",
            keywords: ["no se puede"],
          },
          {
            point: "Preterite visit verb (*fui / visité / subí / saqué / vi*) + contraction **al** or **del**.",
            keywords: ["fui al", "al palacio", "al castillo", "al museo", "del castillo", "del museo", "del mercado"],
          },
          {
            point: "Invariable past existence **había** (never *habían*).",
            keywords: ["habia"],
          },
          {
            point: "Feminine direct object pronoun agreeing with *la ciudad*: **la recomiendo**.",
            keywords: ["la recomiendo"],
          },
        ],
        hints: [
          "Pair *se puede pasear / subir / visitar* with a realistic rule like *no se puede sacar fotos con flash*.",
          "Include an explicit contraction (*fui al castillo / al museo / fotos del palacio*) and finish with feminine **la recomiendo**.",
        ],
        commonError:
          "Using masculine *lo recomiendo* instead of feminine *la recomiendo* for *la ciudad*, or pluralising *había* to *habían*.",
      },
      {
        id: "hotels-places-reviews-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "hotel-types-facilities",
        strategy: "Shift reflexive alojarse accurately across Present, Preterite and Future",
        marks: 5,
        question:
          "Translate this three-tense accommodation paragraph into spotless Spanish:\n\n*Normally I stay in a cheap youth hostel because I travel with friends. Last winter we stayed in a historic parador in the mountains, and it had a heated pool and free Wi-Fi. Next summer I will stay in a holiday apartment near the marina.*",
        modelAnswer:
          "Normalmente me alojo en un albergue juvenil barato porque viajo con amigos. El invierno pasado nos alojamos en un parador histórico en la montaña, y tenía piscina climatizada y wifi gratis. El próximo verano me alojaré en un apartamento turístico cerca del puerto deportivo.",
        markScheme: [
          {
            point: "Present reflexive *me alojo* + *en un albergue juvenil barato*.",
            keywords: ["me alojo", "albergue juvenil"],
          },
          {
            point: "Preterite reflexive *nos alojamos* + *en un parador histórico*.",
            keywords: ["nos alojamos", "parador"],
          },
          {
            point: "Facilities accurately rendered: *piscina climatizada* and *wifi gratis*.",
            keywords: ["piscina climatizada", "wifi gratis"],
          },
          {
            point: "Simple future reflexive *me alojaré* + *en un apartamento turístico*.",
            keywords: ["me alojare", "apartamento turistico"],
          },
          {
            point: "Location contraction *cerca del puerto deportivo* (*de + el = del*).",
            keywords: ["cerca del puerto", "puerto deportivo"],
          },
        ],
        hints: [
          "Track the reflexive pronoun across all three tenses: **me alojo** (present) → **nos alojamos** (preterite) → **me alojaré** (simple future).",
          "Check accents on *histórico*, *alojaré*, *turístico*, and contract *de + el* in *cerca del puerto deportivo*.",
        ],
        commonError:
          "Dropping reflexive pronouns (*alojo / alojamos / alojaré*), writing *a* instead of *en* after *alojarse*, or leaving *de el puerto* uncontracted.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER P4: Hotel Complaints, Ser vs Estar & Authentic Reviews
  // =========================================================================
  {
    id: "hotels-places-reviews-p4",
    title: "Written Paper 4 — Hotel Complaints, Ser vs Estar & Authentic Reviews",
    questions: [
      {
        id: "hotels-places-reviews-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "booking-and-problems",
        strategy: "Pair estar + fem. plural agreement with plural faltan",
        marks: 2,
        question:
          "Translate into accurate Spanish:\n\n*Excuse me, the bed sheets are dirty and two pillows are missing.*",
        modelAnswer:
          "Perdone, las sábanas están sucias y faltan dos almohadas.",
        markScheme: [
          {
            point: "Polite opener + *estar* with feminine plural agreement: *Perdone / Disculpe, las sábanas están sucias*.",
            keywords: ["sabanas", "estan sucias"],
          },
          {
            point: "Plural *faltar*: *faltan dos almohadas*.",
            keywords: ["faltan", "almohadas"],
          },
        ],
        hints: [
          "Temporary dirtiness uses **estar** (*están sucias*), and two missing pillows require plural **faltan**.",
        ],
        commonError:
          "Writing *son sucias* instead of *están sucias*, or singular *falta* before plural *dos almohadas*.",
      },
      {
        id: "hotels-places-reviews-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "writing-hotel-reviews",
        strategy: "Combine Spanish star rating with masculine lo recomiendo",
        marks: 2,
        question:
          "Translate into accurate Spanish:\n\n*I give this campsite three out of five stars; I do not recommend it.*",
        modelAnswer:
          "Le doy tres de cinco estrellas a este camping; no lo recomiendo.",
        markScheme: [
          {
            point: "Star rating frame: *Le doy tres de cinco estrellas*.",
            keywords: ["le doy", "tres de cinco estrellas"],
          },
          {
            point: "Negative recommendation matching masculine *el camping*: *no lo recomiendo*.",
            keywords: ["no lo recomiendo"],
          },
        ],
        hints: [
          "Use **Le doy … de cinco estrellas** and remember *un camping* is **masculine** (*lo recomiendo*, with *e → ie* stem change).",
        ],
        commonError:
          "Writing *no la recomiendo* for masculine *el camping*, or forgetting the *e → ie* change in *recomiendo* (*recomendo*).",
      },
      {
        id: "hotels-places-reviews-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Contrast ser (trait) vs estar (location and broken condition)",
        marks: 3,
        question:
          "Translate into accurate Spanish:\n\n*The hotel is very modern and is next to the stadium; however, the heating is broken today.*",
        modelAnswer:
          "El hotel es muy moderno y está al lado del estadio; sin embargo, la calefacción está rota hoy.",
        markScheme: [
          {
            point: "Defining trait with *ser*: *El hotel es muy moderno*.",
            keywords: ["es muy moderno", "es moderno"],
          },
          {
            point: "Physical location with *estar* + contraction *del*: *está al lado del estadio*.",
            keywords: ["esta al lado del estadio", "al lado del estadio"],
          },
          {
            point: "Contrast connective + temporary breakdown with *estar* + fem. *rota*: *sin embargo, la calefacción está rota*.",
            keywords: ["calefaccion", "esta rota"],
          },
        ],
        hints: [
          "Trait (*modern*) → **es**; physical location (*next to the stadium*) → **está**; broken condition (*broken today*) → **está**.",
          "Check feminine agreement on **la calefacción está rota** and contract *de + el* in **al lado del estadio**.",
        ],
        commonError:
          "Using *es* for hotel location (*es al lado*), or writing masculine *roto* with feminine *la calefacción*.",
      },
      {
        id: "hotels-places-reviews-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Switch singular and plural preterite opinion verbs accurately",
        marks: 3,
        question:
          "Translate into accurate Spanish using **preterite** opinion verbs:\n\n*In the hotel I loved the rooms, I liked the terrace, and the cold buffet breakfast disappointed me.*",
        modelAnswer:
          "En el hotel me encantaron las habitaciones, me gustó la terraza y me decepcionó el desayuno bufé frío.",
        markScheme: [
          {
            point: "Plural agreement + accent-free plural noun: *me encantaron las habitaciones*.",
            keywords: ["me encantaron", "habitaciones"],
          },
          {
            point: "Singular preterite *gustar*: *me gustó la terraza*.",
            keywords: ["me gusto", "terraza"],
          },
          {
            point: "Singular preterite *decepcionar*: *me decepcionó el desayuno bufé frío*.",
            keywords: ["me decepciono", "desayuno"],
          },
        ],
        hints: [
          "Check each noun after the verb: *las habitaciones* (plural → *-aron*), *la terraza* (singular → *-ó*), *el desayuno* (singular → *-ó*).",
          "Drop the accent in plural **habitaciones**, and place *frío* AFTER *el desayuno bufé*.",
        ],
        commonError:
          "Writing singular *me encantó las habitaciones* or keeping a written accent on plural *habitaciónes*.",
      },
      {
        id: "hotels-places-reviews-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Justify ser vs estar grammar choices in clear English",
        marks: 3,
        question:
          "Explain clearly in **English** why each Spanish hotel sentence chooses **ser** or **estar** (give one precise grammatical reason per sentence):\n1. *El albergue **es** muy económico.*\n2. *El albergue **está** cerca de la plaza mayor.*\n3. *La ducha **está** rota esta mañana.*",
        modelAnswer:
          "Sentence 1 uses ser (es) because being affordable is a permanent or defining characteristic of the hostel. Sentence 2 uses estar (está) because physical location always requires estar in Spanish. Sentence 3 uses estar (está) because being broken this morning is a temporary condition or state.",
        markScheme: [
          {
            point: "Sentence 1: **ser** is used for a permanent or defining characteristic / trait (*económico*).",
            keywords: ["characteristic", "trait", "permanent", "defining"],
          },
          {
            point: "Sentence 2: **estar** is ALWAYS used for physical location / position (*cerca de la plaza mayor*).",
            keywords: ["location", "position", "where"],
          },
          {
            point: "Sentence 3: **estar** is used for a temporary condition or state (*rota esta mañana*).",
            keywords: ["temporary", "condition", "state"],
          },
        ],
        hints: [
          "Match each sentence to the three core hotel categories: **defining trait**, **physical location**, and **temporary condition**.",
          "Remember that even permanent buildings ALWAYS take *estar* when stating WHERE they are located!",
        ],
        commonError:
          "Assuming buildings take *ser* for location because buildings do not move — physical location ALWAYS uses *estar* in Spanish.",
      },
      {
        id: "hotels-places-reviews-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "booking-and-problems",
        strategy: "Script a realistic 4-step reception complaint and resolution",
        marks: 4,
        question:
          "Write a short dialogue in Spanish between a guest (**Huésped**) and a receptionist (**Recepcionista**) resolving a hotel disaster. Include ALL four parts:\n1. Guest opens politely (*Perdone / Disculpe*) and states a first broken or non-working item.\n2. Guest adds a second problem (missing item, hygiene issue, or noise).\n3. Guest asks for action (a repair, room change, manager, or *hoja de reclamaciones*).\n4. Receptionist apologises (*Lo siento mucho*) and offers a clear solution.",
        modelAnswer:
          "Huésped: Disculpe, tengo un problema en mi habitación: la tarjeta llave no funciona y no hay jabón en el baño. Además, hace demasiado ruido por la calle. ¿Puede cambiarme de habitación, por favor? Si no, quiero rellenar una hoja de reclamaciones.\nRecepcionista: Lo siento mucho. Le doy inmediatamente la llave de una habitación tranquila en la cuarta planta y envío jabón ahora mismo.",
        markScheme: [
          {
            point: "Polite opening (*Perdone / Disculpe*) + first broken/non-working fault (*no funciona / está roto / está rota*).",
            keywords: ["no funciona", "esta roto", "esta rota"],
          },
          {
            point: "Second problem (*jabón / agua caliente / ruido / sucia / sucias / falta / faltan*).",
            keywords: ["jabon", "agua caliente", "ruido", "sucia", "sucias", "falta", "faltan"],
          },
          {
            point: "Clear request for action (*cambiar / reparar / limpiar / director / directora / hoja de reclamaciones / reembolso*).",
            keywords: ["cambiar", "reparar", "limpiar", "director", "directora", "reclamaciones", "reembolso"],
          },
          {
            point: "Receptionist apology (*Lo siento*) + practical fix (*llave / habitación / reparar / limpiar / envío*).",
            keywords: ["lo siento", "llave", "envio", "doy", "tranquila"],
          },
        ],
        hints: [
          "Use formal *usted* throughout (*Disculpe*, *¿Puede…?*, *Le doy…*) and keep *el problema* masculine (*un problema*).",
          "Close the receptionist's reply with a concrete fix such as a quieter room key or immediate maintenance.",
        ],
        commonError:
          "Writing *una problema* instead of masculine *un problema*, or using *es roto / es sucia* instead of *está*.",
      },
      {
        id: "hotels-places-reviews-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "writing-hotel-reviews",
        strategy: "Fix four classic review errors (el personal, estar, parecer, double negative)",
        marks: 4,
        question:
          "A student jotted down **four** faulty hotel-review notes:\n1. *personal fueron maleducados* (wrong plural agreement on collective noun)\n2. *ascensor es roto* (wrong *ser/estar* for a broken state)\n3. *pareció caras entradas* (singular verb before plural noun)\n4. *volveré nunca* (missing *no* in Spanish double negative)\n\nWrite ONE fluent, accurate 2–3 sentence Spanish hotel review fixing all four mistakes cleanly.",
        modelAnswer:
          "En el hotel el personal fue maleducado y el ascensor está roto. Por otro lado, me parecieron caras las entradas del parque temático, así que no volveré nunca.",
        markScheme: [
          {
            point: "Fixed singular collective noun *el personal*: *fue maleducado* (or *era / es maleducado*).",
            keywords: ["fue maleducado", "era maleducado", "es maleducado"],
          },
          {
            point: "Fixed *estar* for broken state: *el ascensor está roto* (or *estaba roto*).",
            keywords: ["esta roto", "estaba roto"],
          },
          {
            point: "Fixed plural past opinion verb: *me parecieron caras las entradas*.",
            keywords: ["me parecieron", "parecieron caras"],
          },
          {
            point: "Fixed Spanish double negative: *no volveré nunca* (or *nunca volveré*).",
            keywords: ["no volvere nunca", "nunca volvere"],
          },
        ],
        hints: [
          "Remember **el personal** is grammatically singular (fix BOTH verb and adjective!) and broken items take **estar**.",
          "Check plural *las entradas* (**me parecieron**) and put **no** before *volveré* when *nunca* follows the verb.",
        ],
        commonError:
          "Changing *fueron → fue* while forgetting to make *maleducados* singular (*maleducado*), or leaving out *no* before *volveré nunca*.",
      },
      {
        id: "hotels-places-reviews-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "places-of-interest",
        strategy: "Extract multi-tense sightseeing and hotel details into accurate English",
        marks: 4,
        question:
          "Read Mateo's Spanish review of Valencia and answer ALL FOUR questions in **English**:\n*«El mes pasado me alojé cuatro noches en un apartamento turístico cerca del jardín botánico. Por un lado, me encantaron el acuario y el casco antiguo, donde se puede pasear tranquilamente y sacar fotos de la catedral. Por otro lado, hacía demasiado ruido cerca del estadio los fines de semana y el aire acondicionado no funcionaba bien. Le doy tres de cinco estrellas: lo recomiendo para una visita corta, pero el próximo año me alojaré en una casa rural más tranquila.»*\n\n1. Where did Mateo stay, for how long, and what was it near?\n2. Name two places he loved and one activity visitors can do in the old town.\n3. Give BOTH drawbacks Mateo mentions.\n4. What is Mateo's accommodation plan for next year?",
        modelAnswer:
          "1. Mateo stayed for four nights in a holiday apartment near the botanical garden. 2. He loved the aquarium and the old town, where visitors can stroll peacefully and take photos of the cathedral. 3. Both drawbacks were too much noise near the stadium at weekends and air conditioning that did not work well. 4. Next year he will stay in a quieter rural cottage.",
        markScheme: [
          {
            point: "Stay details: four nights in a holiday apartment / flat near the botanical garden.",
            keywords: ["apartment", "flat", "botanical garden"],
          },
          {
            point: "Positives: aquarium and old town + strolling peacefully / taking photos of the cathedral.",
            keywords: ["aquarium", "old town", "stroll", "cathedral"],
          },
          {
            point: "Both drawbacks: too noisy near the stadium (at weekends) AND faulty air conditioning.",
            keywords: ["noise", "noisy", "air conditioning"],
          },
          {
            point: "Future plan: stay in a quieter rural cottage / guesthouse next year.",
            keywords: ["rural cottage", "guesthouse", "quieter"],
          },
        ],
        hints: [
          "Translate *el jardín botánico* (botanical garden — NOT theme park!) and *un apartamento turístico* (holiday apartment).",
          "Look after *Por otro lado* for both negatives, and check the final sentence (*el próximo año me alojaré…*) for his future plan.",
        ],
        commonError:
          "Confusing *el jardín botánico* with *el parque temático*, or missing one of the two drawbacks after *Por otro lado*.",
      },
      {
        id: "hotels-places-reviews-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Write a negative yet balanced 2-star youth hostel review",
        marks: 5,
        question:
          "Write a **negative yet balanced** 60–75 word Spanish online review (★★☆☆☆) of a youth hostel (*un albergue juvenil*). Cover ALL five elements:\n1. Stay details (**me alojé**) + two-star rating (*dos de cinco estrellas*).\n2. One positive point introduced with **Aunque…** or **Por un lado…** (location using **estar**, OR friendly staff using singular **el personal**).\n3. Two specific hotel problems (e.g. dirty sheets, no hot water, too much noise, broken Wi-Fi).\n4. One plural past opinion verb (**me decepcionaron** or **no me gustaron**).\n5. Negative masculine recommendation (**no lo recomiendo**) and simple future verdict (**no volveré nunca**).",
        modelAnswer:
          "El verano pasado me alojé tres noches en un albergue juvenil en el centro y le doy dos de cinco estrellas. Aunque el albergue estaba cerca del mercado y el personal fue muy amable, la experiencia fue mala. Las sábanas estaban sucias, no había agua caliente por la mañana y hacía demasiado ruido. Además, me decepcionaron las habitaciones pequeñas e incómodas. En resumen, no lo recomiendo y no volveré nunca.",
        markScheme: [
          {
            point: "Stay details (*me alojé* + *albergue juvenil*) + two-star rating (*dos de cinco estrellas*).",
            keywords: ["me aloje", "albergue juvenil", "dos de cinco estrellas"],
          },
          {
            point: "Balanced concession/strength (*Aunque / Por un lado*) with *estar* location or singular *el personal*.",
            keywords: ["estaba cerca", "esta cerca", "personal fue", "personal era", "personal es"],
          },
          {
            point: "Two clear hotel complaints (*sábanas sucias / agua caliente / ruido / no funcionaba / faltaban*).",
            keywords: ["sucias", "sucia", "agua caliente", "ruido", "no funcionaba", "faltaban"],
          },
          {
            point: "Plural past opinion verb (*me decepcionaron / no me gustaron / me parecieron*).",
            keywords: ["decepcionaron", "gustaron", "parecieron"],
          },
          {
            point: "Masculine negative recommendation (*no lo recomiendo*) + double-negative simple future (*no volveré nunca*).",
            keywords: ["no lo recomiendo", "no volvere nunca"],
          },
        ],
        hints: [
          "Keep *el albergue juvenil* masculine all the way through: **no lo recomiendo** (NOT *la*!).",
          "Pair plural **me decepcionaron** with a plural noun like *las habitaciones* or *las instalaciones*.",
        ],
        commonError:
          "Using singular *me decepcionó* before plural *las habitaciones*, or treating *el personal* as plural (*fueron amables*).",
      },
      {
        id: "hotels-places-reviews-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "writing-hotel-reviews",
        strategy: "Compose an extended 4-star rural cottage review with feminine agreement",
        marks: 6,
        question:
          "Write an authentic 75–95 word Spanish online review (★★★★☆) of a **rural cottage** (*una casa rural*) where you stayed with your family. Cover ALL six criteria:\n1. Past stay (**nos alojamos**) + star rating (*cuatro de cinco estrellas*).\n2. Location using **estar** + one nearby attraction you visited (**preterite**) and what visitors can do there (**se puede + infinitive**).\n3. Strengths (**Por un lado…**) using plural **me encantaron** and accurate feminine adjectives for *la casa rural* (*acogedora / luminosa / tranquila / limpia*).\n4. One minor drawback (**Por otro lado… / Sin embargo…**) using **me decepcionó** or a concrete problem.\n5. Accurate **feminine** recommendation pronoun (**la recomiendo**).\n6. Simple future closing (**volveremos sin duda** or **volveré el año que viene**).",
        modelAnswer:
          "El mes pasado nos alojamos cinco noches en una casa rural en el norte de España y le doy cuatro de cinco estrellas. La casa rural está cerca de un castillo medieval; visitamos las ruinas antiguas y allí se puede pasear y sacar fotos panorámicas. Por un lado, la casa era muy acogedora, luminosa y limpia, y me encantaron las vistas a la montaña. Por otro lado, me decepcionó el wifi porque era lento y faltaba calefacción en el pasillo. En resumen, la recomiendo a las familias y volveremos sin duda.",
        markScheme: [
          {
            point: "Family stay (**nos alojamos** + *casa rural*) + star rating (*cuatro de cinco estrellas*).",
            keywords: ["nos alojamos", "cuatro de cinco estrellas"],
          },
          {
            point: "Location using **estar** (*está / estaba cerca*) + sightseeing preterite + **se puede + infinitive**.",
            keywords: ["se puede", "esta cerca", "estaba cerca"],
          },
          {
            point: "Strengths (*Por un lado*) + feminine adjectives (*acogedora / luminosa / tranquila / limpia*) + plural *me encantaron*.",
            keywords: ["acogedora", "luminosa", "tranquila", "encantaron"],
          },
          {
            point: "Balanced drawback (*Por otro lado / Sin embargo*) + *me decepcionó* or specific fault.",
            keywords: ["decepciono", "lento", "calefaccion", "ruido", "sucia"],
          },
          {
            point: "Feminine direct object pronoun agreeing with *la casa rural*: **la recomiendo**.",
            keywords: ["la recomiendo"],
          },
          {
            point: "Simple future closing verdict (*volveremos* or *volveré*, no stem change).",
            keywords: ["volveremos", "volvere"],
          },
        ],
        hints: [
          "Audit every adjective describing *una casa rural* — they must all be **feminine singular** (*acogedora, luminosa, limpia, tranquila*).",
          "Close with feminine **la recomiendo** and regular simple future **volveremos** (no *o → ue* stem change and no accent on *-emos*!).",
        ],
        commonError:
          "Writing masculine *lo recomiendo* or *acogedor* for feminine *una casa rural*, or inventing *vuelveremos* in the simple future.",
      },
    ],
  },
];
