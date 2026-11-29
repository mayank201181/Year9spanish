import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Food Opinions, Market Role-Plays & Ordering
  // ===========================================================================
  {
    id: "food-market-restaurant-p3",
    title: "Written Paper 3 — Food Opinions, Market Role-Plays & Ordering",
    questions: [
      {
        id: "food-market-restaurant-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Run the 3-Check Agreement Scan on singular and plural food opinions",
        question:
          "Write two short sentences in Spanish stating:\n1. One singular food you like or love, with a definite article and an agreeing taste adjective\n2. One plural food you dislike or hate, with a definite article and an agreeing taste adjective",
        marks: 2,
        modelAnswer:
          "Me encanta el arroz porque es muy sabroso. Sin embargo, no me gustan las cebollas porque son asquerosas.",
        markScheme: [
          {
            point: "Singular food opinion with *me gusta / me encanta* + *el / la* + agreeing singular adjective",
            keywords: ["me gusta el", "me gusta la", "me encanta el", "me encanta la"],
          },
          {
            point: "Plural negative opinion (*no me gustan / odio / no soporto*) + *los / las* + plural adjective",
            keywords: ["no me gustan los", "no me gustan las", "odio los", "odio las", "no soporto los", "no soporto las"],
          },
        ],
        hints: [
          "Match singular foods to *gusta / encanta* + *es*, and plural foods to *gustan* + *son*.",
          "Include *el / la / los / las* before general foods and match every adjective ending.",
        ],
        commonError:
          "Dropping the definite article (*me encanta arroz*) or leaving *gusta / es* singular with a plural food noun.",
      },
      {
        id: "food-market-restaurant-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Use single Spanish meal verbs with stem changes and authentic times",
        question:
          "Write two sentences in Spanish comparing Spanish mealtimes with your own daily routine. Include:\n1. What time you have lunch using *almorzar* or *comer* (and mention typical Spanish lunch time)\n2. What time you have an afternoon snack using *merendar* (*e → ie*) and one food you eat",
        marks: 2,
        modelAnswer:
          "En España la gente almuerza entre las dos y las tres, pero yo normalmente almuerzo a la una en el colegio. Por la tarde meriendo un bocadillo de queso o fruta a las cinco y media.",
        markScheme: [
          {
            point: "Accurate lunch verb (*almuerzo / almuerza / como / come*) with a specific time",
            keywords: ["almuerzo", "almuerza", "almuerzan", "como", "comen"],
          },
          {
            point: "Accurate *e → ie* stem-changed *merendar* (*meriendo / merienda / meriendan*) plus an afternoon snack item",
            keywords: ["meriendo", "merienda", "meriendan", "merendamos"],
          },
        ],
        hints: [
          "Never write *tener almuerzo* or *tener merienda* — use *almuerzo* (*o → ue*) and *meriendo* (*e → ie*).",
          "Typical Spanish lunch is 14:00–15:00 (*a las dos / dos y media*) and *la merienda* is 17:30–18:30.",
        ],
        commonError:
          "Forgetting the stem changes in *almuerzo* and *meriendo*, or translating 'have lunch' literally with *tener*.",
      },
      {
        id: "food-market-restaurant-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Audit a paragraph for meal verbs, definite articles and el agua agreement",
        question:
          "Rewrite this student's Spanish paragraph accurately, fixing all **three** grammar mistakes (*tener* for a meal, missing definite articles with *preferir*, and *el agua* agreement):\n*Normalmente tengo cena a las ocho con mi familia. Prefiero pescado a carne porque es sano, y siempre bebo la agua frío.*",
        marks: 3,
        modelAnswer:
          "Normalmente ceno a las ocho con mi familia. Prefiero el pescado a la carne porque es sano, y siempre bebo el agua fría.",
        markScheme: [
          {
            point: "Replaces *tengo cena* with single verb **ceno**",
            keywords: ["ceno"],
          },
          {
            point: "Adds mandatory definite articles after *preferir*: **el pescado a la carne**",
            keywords: ["el pescado a la carne", "el pescado", "a la carne"],
          },
          {
            point: "Corrects *la agua frío* to **el agua fría** (masculine-looking *el* + feminine adjective *fría*)",
            keywords: ["el agua fria"],
          },
        ],
        hints: [
          "Replace *tengo cena* with the dedicated verb *cenar* (*yo* present).",
          "Keep *el* and *la* before general foods after *preferir ... a ...*.",
          "Singular *agua* takes *el* for pronunciation, yet stays feminine for adjectives (*fría*).",
        ],
        commonError:
          "Fixing *la agua* to *el agua* while forgetting to change *frío* to feminine **fría**.",
      },
      {
        id: "food-market-restaurant-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Apply ciento (101–199), half/quarter weights and the zero-article rule",
        question:
          "Write a polite Spanish request to a stallholder at *la frutería* asking for:\n1. 150 grams of grapes (watch *cien* vs *ciento*!)\n2. Half a kilo of oranges and a quarter of a kilo of strawberries (no articles after *de*!)\n3. The total price at the end",
        marks: 3,
        modelAnswer:
          "Buenos días. Póngame ciento cincuenta gramos de uvas, medio kilo de naranjas y un cuarto de kilo de fresas, por favor. Nada más, gracias. ¿Cuánto es en total?",
        markScheme: [
          {
            point: "Polite market opener (*póngame / quisiera*) + **ciento cincuenta gramos de uvas**",
            keywords: ["ciento cincuenta gramos de uvas"],
          },
          {
            point: "Accurate **medio kilo de naranjas** and **un cuarto de kilo de fresas** with no articles after *de*",
            keywords: ["medio kilo de naranjas", "un cuarto de kilo de fresas"],
          },
          {
            point: "Polite question asking the total price (**¿cuánto es en total?** / *¿cuánto es?*)",
            keywords: ["cuanto es", "cuanto cuesta"],
          },
        ],
        hints: [
          "Use *ciento* (not *cien*) for 150: *ciento cincuenta gramos de uvas*.",
          "Drop *un* before *medio* (*medio kilo de naranjas*) and spell *cuarto* (quarter), not *cuatro*.",
          "Close with *por favor* and *¿Cuánto es en total?*.",
        ],
        commonError:
          "Writing *cien cincuenta*, putting *un* before *medio kilo*, or adding *las* after *de*.",
      },
      {
        id: "food-market-restaurant-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Link specialist shops to matching weights and packaging containers",
        question:
          "You are preparing a family picnic in Spain. Write 3 sentences in Spanish explaining which **three specialist food shops** you visit (*la panadería, la carnicería, la pescadería, la frutería* or *la pastelería*) and **one exact weight or container** you buy at each shop.",
        marks: 3,
        modelAnswer:
          "Primero voy a la panadería para comprar dos barras de pan. Luego en la carnicería pido doscientos gramos de jamón serrano y un trozo de queso. Por último, en la frutería compro medio kilo de fresas y una botella de agua.",
        markScheme: [
          {
            point: "Names at least two specialist Spanish food shops accurately (*panadería, carnicería, pescadería, frutería, pastelería*)",
            keywords: ["panaderia", "carniceria", "pescaderia", "fruteria", "pasteleria"],
          },
          {
            point: "Includes accurate weight or container phrases with *de* + bare noun (*barra de, gramos de, kilo de, botella de, trozo de, caja de, paquete de, docena de*)",
            keywords: ["barra de", "barras de", "gramos de", "kilo de", "botella de", "trozo de", "docena de", "lata de", "paquete de", "caja de"],
          },
          {
            point: "Uses accurate shopping verbs and sequencing (*voy, compro, pido, primero, luego, por último*)",
            keywords: ["compro", "pido", "voy", "necesito", "quisiera", "pongame"],
          },
        ],
        hints: [
          "Match each product to the right shop (e.g. bread → *la panadería*, ham/meat → *la carnicería*, prawns → *la pescadería*).",
          "Check container genders: *una barra, una botella, una docena* vs *un kilo, un paquete, un trozo*.",
          "Never place *el / la / los / las* directly after *de* in quantity expressions.",
        ],
        commonError:
          "Matching a product to the wrong shop or inserting a definite article after *de* (*dos barras del pan*).",
      },
      {
        id: "food-market-restaurant-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Solve Spanish weight fractions and express euro totals with con",
        question:
          "Read the Spanish market price board:\n- *Queso: 15,00 € / kg*\n- *Huevos: 2,80 € / docena*\n- *Pan: 1,10 € / barra*\n\nA customer asks for *doscientos gramos de queso*, *media docena de huevos* and *dos barras de pan*. Write:\n1. The cost of the cheese in euros\n2. The cost of the eggs and the bread in euros\n3. The exact total spoken in Spanish words using *Son ... euros con ...*\n4. The polite Spanish closing phrase the customer says when finished",
        marks: 4,
        modelAnswer:
          "El queso cuesta tres euros (3,00 €). Los huevos cuestan un euro con cuarenta (1,40 €) y el pan cuesta dos euros con veinte (2,20 €). El cliente dice: Nada más, gracias. ¿Cuánto es en total? El dependiente responde: Son seis euros con sesenta (6,60 €).",
        markScheme: [
          {
            point: "Calculates 200 g (0.2 kg) of cheese accurately: **3,00 €** (*tres euros*)",
            keywords: ["3,00", "3.00", "tres euros"],
          },
          {
            point: "Calculates ½ dozen eggs (**1,40 €**) and 2 loaves of bread (**2,20 €**) accurately",
            keywords: ["1,40", "1.40", "2,20", "2.20", "un euro con cuarenta", "dos euros con veinte"],
          },
          {
            point: "States exact total **6,60 €** in Spanish words: **Son seis euros con sesenta**",
            keywords: ["seis euros con sesenta", "6,60", "6.60"],
          },
          {
            point: "Includes the polite closing phrase **Nada más, gracias**",
            keywords: ["nada mas"],
          },
        ],
        hints: [
          "200 grams is one-fifth of a kilo (€15.00 ÷ 5 = €3.00); *media docena* is half a dozen (€2.80 ÷ 2).",
          "Remember to double €1.10 for *dos barras de pan*.",
          "Express €6.60 with *Son ... euros con ...* and watch *sesenta* (60) vs *setenta* (70).",
        ],
        commonError:
          "Forgetting to double the bread price, confusing *sesenta* (60) with *setenta* (70), or omitting *con*.",
      },
      {
        id: "food-market-restaurant-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Apply the 3 De's and a Para rule across a full three-course order",
        question:
          "Translate this polite Spanish restaurant order accurately:\n\"Good evening. For the starter I would like the gazpacho, for the main course the roast chicken, for dessert strawberry ice cream, and to drink a bottle of sparkling water, please.\"",
        marks: 4,
        modelAnswer:
          "Buenas noches. De primer plato quisiera el gazpacho, de segundo plato el pollo asado, de postre helado de fresa, y para beber una botella de agua con gas, por favor.",
        markScheme: [
          {
            point: "Polite evening greeting (*buenas tardes / buenas noches*) + **de primer plato** + **quisiera** + *gazpacho*",
            keywords: ["de primer plato", "quisiera"],
          },
          {
            point: "Accurate main course with **de segundo plato** + *pollo asado*",
            keywords: ["de segundo plato", "pollo asado"],
          },
          {
            point: "Accurate dessert with **de postre** + *helado de fresa*",
            keywords: ["de postre", "helado de fresa"],
          },
          {
            point: "Switches preposition to **para beber** + **una botella de agua con gas** (no article after *de*!)",
            keywords: ["para beber", "agua con gas"],
          },
        ],
        hints: [
          "Use **de** for starter, main course and dessert, then switch to **para** for the drink.",
          "'I would like' = *quisiera*; 'sparkling water' = *agua con gas*.",
          "Keep the zero-article rule inside *una botella de agua con gas* (no *el* after *de*!).",
        ],
        commonError:
          "Writing *para primer plato* or *para postre* instead of *de*, or confusing *con gas* (sparkling) with *sin gas* (still).",
      },
      {
        id: "food-market-restaurant-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "ordering-in-restaurant",
        strategy: "Combine dietary needs, formal usted questions and polite ordering in a dialogue",
        question:
          "Write a 4-line Spanish dialogue between a **vegan diner with a nut allergy** and a polite Spanish waiter. Include:\n1. The diner explaining their diet (no *un/una*!) and nut allergy (*tener alergia a*)\n2. The diner asking for a main-course recommendation using formal *usted*\n3. The waiter recommending a suitable dish\n4. The diner ordering that dish and a drink politely",
        marks: 4,
        modelAnswer:
          "Cliente: Buenas tardes. Soy vegana y tengo alergia a los frutos secos.\nCliente: Perdone, ¿qué me recomienda de segundo plato?\nCamarero: Le recomiendo las verduras a la plancha, que no llevan productos animales ni frutos secos.\nCliente: Perfecto. Para mí las verduras a la plancha, y para beber un zumo de naranja, por favor.",
        markScheme: [
          {
            point: "Accurate dietary identity without *un/una* (*soy vegano / soy vegana*) + allergy (*tengo alergia a los frutos secos*)",
            keywords: ["soy vegano", "soy vegana", "alergia a los frutos secos"],
          },
          {
            point: "Polite formal recommendation question (**¿qué me recomienda?**)",
            keywords: ["que me recomienda"],
          },
          {
            point: "Waiter recommends a genuinely suitable dish (*le recomiendo / recomiendo* + plant-based dish)",
            keywords: ["le recomiendo", "recomiendo"],
          },
          {
            point: "Polite order of food and drink using **para beber** (*quisiera / para mí / por favor*)",
            keywords: ["para beber"],
          },
        ],
        hints: [
          "Drop *un/una* in *Soy vegano/a* and include *los* in *tengo alergia a los frutos secos*.",
          "Ask *¿Qué me recomienda de segundo plato?* using formal *usted* (*recomienda*).",
          "Make sure the waiter's recommendation contains no meat, seafood, eggs, dairy or nuts!",
        ],
        commonError:
          "Writing *Soy una vegana* or *Soy alergia a frutos secos*, or recommending a dish with eggs/cheese like *tortilla* to a vegan.",
      },
      {
        id: "food-market-restaurant-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Connect authentic Hispanic dishes, ingredients, opinions and Past/Future tenses",
        question:
          "Write a short Spanish cultural guide entry (55–75 words) introducing **two iconic Hispanic dishes** to younger students. Include:\n1. Two authentic dishes from Spain or Latin America and their regions/countries\n2. At least two key ingredients in each dish\n3. Justified opinions of both dishes with accurate agreement\n4. One dish you tried in the past (Preterite)\n5. One dish you will try on a future trip (Simple Future)",
        marks: 5,
        modelAnswer:
          "La paella es un plato famoso de Valencia con arroz, azafrán y mariscos o pollo; me encanta porque es muy sabrosa. El gazpacho viene de Andalucía y lleva tomates, pepino, pimiento, ajo y aceite de oliva; es refrescante y sano. El verano pasado probé una paella auténtica en Valencia y me encantó. El año que viene viajaré a México y probaré los tacos picantes.",
        markScheme: [
          {
            point: "Names two authentic Hispanic dishes and their origins (*paella / Valencia, gazpacho / Andalucía, tortilla, churros / Madrid, tacos / México, empanadas, ceviche / Perú*)",
            keywords: ["valencia", "andalucia", "madrid", "mexico", "peru", "argentina", "chile", "espana"],
          },
          {
            point: "Specifies authentic ingredients (*arroz, azafrán, mariscos, pollo, tomates, pepino, pimiento, ajo, aceite, huevos, patatas, cebolla, pescado, chocolate*)",
            keywords: ["arroz", "tomates", "pepino", "huevos", "patatas", "mariscos", "pollo", "aceite", "chocolate", "pescado"],
          },
          {
            point: "Gives justified opinions with *porque* and agreeing adjectives",
            keywords: ["porque"],
          },
          {
            point: "Describes a past tasting experience in the Preterite (*probé / comí / pedí / me encantó*)",
            keywords: ["probe", "comi", "pedi", "me encanto", "me encantaron"],
          },
          {
            point: "States a future tasting plan using Simple Future (*probaré / comeré / pediré / viajaré / visitaré*)",
            keywords: ["probare", "comere", "pedire", "viajare", "visitare", "ire"],
          },
        ],
        hints: [
          "Pick two dishes from the guide you know well, such as *la paella* (Valencia), *el gazpacho* (Andalusia), *la tortilla española*, *los churros* (Madrid), *los tacos* (Mexico) or *el ceviche* (Peru).",
          "Anchor your Preterite sentence with *El verano pasado* or *El año pasado*, and your Simple Future with *El año que viene*.",
          "Check written accents on *probé, comí, me encantó* and *probaré, comeré*.",
        ],
        commonError:
          "Forgetting written accents on Preterite/Simple Future *yo* verbs or using Immediate Future (*voy a probar*) instead of Simple Future (*probaré*).",
      },
      {
        id: "food-market-restaurant-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Convert irregular, -zar, sandal -ir and -gar verbs cleanly into the Preterite",
        question:
          "Rewrite this Present-tense diary entry completely in the **Preterite** (changing *Normalmente* to *Ayer* and conjugating every verb accurately):\n*Normalmente voy al mercado, almuerzo con mi hermana en un café, pido tortilla española, ella pide croquetas y yo pago dieciséis euros.*",
        marks: 5,
        modelAnswer:
          "Ayer fui al mercado, almorcé con mi hermana en un café, pedí tortilla española, ella pidió croquetas y yo pagué dieciséis euros.",
        markScheme: [
          {
            point: "Changes time marker to *Ayer* and conjugates *ir* as **fui**",
            keywords: ["fui"],
          },
          {
            point: "Conjugates *almorzar* in *yo* Preterite with *-zar → -cé* and NO stem change: **almorcé**",
            keywords: ["almorce"],
          },
          {
            point: "Conjugates *pedir* in *yo* Preterite with NO stem change and accent: **pedí**",
            keywords: ["pedi"],
          },
          {
            point: "Conjugates *pedir* in *ella* Preterite with sandal shift *e → i*: **pidió**",
            keywords: ["pidio"],
          },
          {
            point: "Conjugates *pagar* in *yo* Preterite with *-gar → -gué*: **pagué**",
            keywords: ["pague"],
          },
        ],
        hints: [
          "Check all five verbs one by one: *ir* (irregular), *almorzar* (*-zar*), *pedir* (*yo* vs *ella*), and *pagar* (*-gar*).",
          "Remember *-ar* verbs never stem-change (*o → ue*) in the Preterite, and *pedir* only shifts *e → i* in 3rd person!",
          "Double-check the spelling changes before *-é*: *z → c* (*almorcé*) and *g → gu* (*pagué*).",
        ],
        commonError:
          "Writing *almorzé / almuercé*, *pidí*, *pedió*, or *pagé* — missing the exact Preterite spelling and sandal rules.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Restaurant Complaints, Hispanic Cuisine & Multi-Tense Mastery
  // ===========================================================================
  {
    id: "food-market-restaurant-p4",
    title: "Written Paper 4 — Restaurant Complaints, Hispanic Cuisine & Multi-Tense Mastery",
    questions: [
      {
        id: "food-market-restaurant-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "ordering-in-restaurant",
        strategy: "Contrast inherent food qualities (ser) against temporary table problems (estar)",
        question:
          "Explain in English (giving one accurate Spanish example sentence for each) why a diner uses *ser* to describe gazpacho as cold, yet *estar* to complain that tomato soup has arrived cold.",
        marks: 2,
        modelAnswer:
          "Ser is used for permanent, inherent characteristics — gazpacho is supposed to be cold by nature, so we say: El gazpacho es una sopa fría. Estar is used for temporary conditions or restaurant complaints right now — tomato soup should be hot, so we complain: La sopa de tomate está fría.",
        markScheme: [
          {
            point: "Explains *ser* expresses a permanent/inherent characteristic and gives an accurate example (*es frío / es una sopa fría*)",
            keywords: ["es frio", "es una sopa fria", "permanent", "inherent"],
          },
          {
            point: "Explains *estar* expresses a temporary condition/complaint right now and gives an accurate example (*está fría*)",
            keywords: ["esta fria", "temporary", "complaint"],
          },
        ],
        hints: [
          "Think about which soup is meant to be served chilled and which soup is supposed to be hot.",
          "Include feminine agreement on *la sopa de tomate está fría*.",
        ],
        commonError:
          "Writing *La sopa de tomate es fría* as a complaint or forgetting feminine agreement (*fría*) with *la sopa*.",
      },
      {
        id: "food-market-restaurant-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "market-quantities",
        strategy: "Contrast cien (exact 100) with ciento (101–199) in market orders",
        question:
          "Write two polite Spanish market requests showing the exact difference between ordering **100 grams** of one food and **150 grams** of another food, following the zero-article rule after *de*.",
        marks: 2,
        modelAnswer:
          "Póngame cien gramos de jamón serrano, por favor. Además, quisiera ciento cincuenta gramos de queso.",
        markScheme: [
          {
            point: "Accurate 100-gram order using **cien gramos de** + bare noun",
            keywords: ["cien gramos de"],
          },
          {
            point: "Accurate 150-gram order using **ciento cincuenta gramos de** + bare noun",
            keywords: ["ciento cincuenta gramos de"],
          },
        ],
        hints: [
          "Use *cien* for exact 100, and *ciento* for 101–199 (*ciento cincuenta*).",
          "Keep the food noun bare directly after *de* (never write *del* or *de el*).",
        ],
        commonError:
          "Writing *ciento gramos* for 100 g or *cien cincuenta gramos* for 150 g.",
      },
      {
        id: "food-market-restaurant-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Combine 1st-person preferir, 3rd-person encantar and nosotros routines",
        question:
          "Write 3 sentences in Spanish comparing your eating preferences with those of a friend or sibling. Include:\n1. One food you prefer over another using *prefiero ... a ...* (keep both definite articles!)\n2. One food your friend or sibling loves using *le encanta* or *le encantan*\n3. What you both usually have for dinner using *solemos* or *cenamos*",
        marks: 3,
        modelAnswer:
          "Yo prefiero el pescado a la carne porque es más sano. En cambio, a mi hermano le encantan las gambas porque son deliciosas. Sin embargo, los viernes siempre cenamos pasta con verduras y solemos cenar a las nueve.",
        markScheme: [
          {
            point: "Accurate preference using **prefiero** + definite article + **a** + definite article",
            keywords: ["prefiero el", "prefiero la", "prefiero los", "prefiero las"],
          },
          {
            point: "3rd-person opinion using **le encanta** (singular) or **le encantan** (plural)",
            keywords: ["le encanta", "le encantan", "le gusta", "le gustan"],
          },
          {
            point: "Accurate *nosotros* dinner routine (*cenamos* or *solemos cenar*)",
            keywords: ["cenamos", "solemos cenar"],
          },
        ],
        hints: [
          "Connect the two foods after *prefiero* with **a** (not *que*) and include *el/la/los/las*.",
          "Switch *me* to *le* for 'he/she loves': *a mi amigo le encanta(n)...*.",
          "Remember *soler* does NOT stem-change in *nosotros* (*solemos cenar*, never *suelimos*).",
        ],
        commonError:
          "Writing *prefiero pescado que carne*, keeping *me* instead of *le* for a sibling, or writing *suelimos cenar*.",
      },
      {
        id: "food-market-restaurant-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Combine formal politeness, estar cleanliness complaints, plural faltar and asking for the bill",
        question:
          "You and a friend sit down at a busy café in Seville. Write 3 polite sentences in Spanish to the waitress:\n1. Open formally and report one dirty piece of tableware (using *estar*)\n2. Report two missing tableware items (using plural *faltan*)\n3. Ask politely for the bill at the end of your meal",
        marks: 3,
        modelAnswer:
          "Perdone, camarera, este vaso está sucio y la mesa también está sucia. Además, faltan dos cuchillos y dos servilletas. Al final de la comida, ¿nos trae la cuenta, por favor?",
        markScheme: [
          {
            point: "Formal opener (*perdone / camarera*) + dirty tableware complaint with **está sucio / está sucia**",
            keywords: ["esta sucio", "esta sucia", "estan sucios", "estan sucias"],
          },
          {
            point: "Plural missing tableware using **faltan** + accurate tableware nouns",
            keywords: ["faltan"],
          },
          {
            point: "Polite request for the bill (**la cuenta** + *por favor*)",
            keywords: ["la cuenta"],
          },
        ],
        hints: [
          "Open with *Perdone, camarera...* and use *está sucio/a* (matching masculine *vaso/plato/tenedor/cuchillo* or feminine *cuchara/mesa*).",
          "Pair plural missing items with *faltan* (not *falta*).",
          "Ask for the bill with *¿Nos trae la cuenta, por favor?* (never *la carta*!).",
        ],
        commonError:
          "Using *es sucio* instead of *está sucio*, singular *falta* with two items, or asking for *la carta* (menu) instead of *la cuenta* (bill).",
      },
      {
        id: "food-market-restaurant-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Demonstrate clean conjugation shifts across Present, Preterite, Immediate Future and Simple Future",
        question:
          "Translate these four mini-sentences into accurate Spanish:\n1. I always order salad. *(Present)*\n2. Yesterday my brother ordered roast chicken. *(Preterite)*\n3. Tomorrow we are going to try ceviche. *(Immediate Future)*\n4. Next summer I will eat churros in Madrid. *(Simple Future)*",
        marks: 4,
        modelAnswer:
          "1. Siempre pido ensalada.\n2. Ayer mi hermano pidió pollo asado.\n3. Mañana vamos a probar ceviche.\n4. El próximo verano comeré churros en Madrid.",
        markScheme: [
          {
            point: "Present *yo* of *pedir* (*e → i*): **pido**",
            keywords: ["pido"],
          },
          {
            point: "Preterite *él* of *pedir* (*e → i* sandal change): **pidió**",
            keywords: ["pidio"],
          },
          {
            point: "Immediate Future *nosotros* with mandatory *a*: **vamos a probar**",
            keywords: ["vamos a probar"],
          },
          {
            point: "Simple Future *yo* with accent on *-é*: **comeré**",
            keywords: ["comere"],
          },
        ],
        hints: [
          "Check *pedir* in both Present *yo* (*pido*) and Preterite *él* (*pidió*).",
          "Keep *a* between *vamos* and infinitive *probar*.",
          "Attach accented *-é* straight onto the full infinitive *comer*.",
        ],
        commonError:
          "Writing *pedo* or *pedió* for *pedir*, dropping *a* in *vamos a probar*, or missing the accent on *comeré*.",
      },
      {
        id: "food-market-restaurant-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Write an authentic fishmonger dialogue with queue etiquette and exact weights",
        question:
          "Write a 4-line Spanish dialogue at *la pescadería* inside a bustling market. Include:\n1. The customer checking who is at the back of the informal market queue\n2. The fishmonger greeting the customer formally and asking what they would like\n3. The customer ordering **half a kilo of prawns** and **200 grams of salmon** politely\n4. The fishmonger giving a euro price with *con* and the customer thanking them",
        marks: 4,
        modelAnswer:
          "Cliente: Perdón, ¿quién es el último?\nDependiente: Ahora le toca a usted. Buenos días, ¿qué le pongo?\nCliente: Póngame medio kilo de gambas y doscientos gramos de salmón, por favor. Nada más, gracias.\nDependiente: Son once euros con cuarenta. ¡Muchas gracias!",
        markScheme: [
          {
            point: "Authentic Spanish market queue question (*¿quién es el último / la última?*)",
            keywords: ["ultimo", "ultima"],
          },
          {
            point: "Formal shopkeeper prompt (*¿qué le pongo? / ¿qué desea?*)",
            keywords: ["que le pongo", "que desea"],
          },
          {
            point: "Accurate weights with zero articles after *de*: **medio kilo de gambas** and **doscientos gramos de salmón**",
            keywords: ["medio kilo de gambas", "doscientos gramos de salmon"],
          },
          {
            point: "Euro price using **euros con** plus polite thanks (*gracias*)",
            keywords: ["euros con"],
          },
        ],
        hints: [
          "Use *¿Quién es el último / la última?* to join the informal market queue authentically.",
          "Drop *un* before *medio kilo* and omit *las / el* after *de*.",
          "State the final price with *Son ... euros con ...*.",
        ],
        commonError:
          "Writing *un medio kilo de las gambas* or forgetting the accent on *salmón* and *último*.",
      },
      {
        id: "food-market-restaurant-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Contrast weekday and weekend eating routines in a friendly Spanish email",
        question:
          "Write a short Spanish email (45–60 words) to your Spanish exchange partner describing what you eat on school days compared with Sundays. Include:\n1. Breakfast and lunch on school days using dedicated meal verbs\n2. A contrast connective (*sin embargo / aunque / pero*) introducing Sundays\n3. One drink you love and one food you cannot stand, with agreeing adjectives\n4. A question asking what time they have dinner in Spain",
        marks: 4,
        modelAnswer:
          "¡Hola, Lucía! Durante la semana desayuno cereales a las siete y media y almuerzo pollo con arroz en el colegio. Sin embargo, los domingos desayuno tostadas con mermelada en casa. Me encanta el zumo de naranja porque es dulce y sano, pero no soporto los guisantes porque son asquerosos. ¿A qué hora cenas normalmente en España?",
        markScheme: [
          {
            point: "Uses dedicated meal verbs for weekday breakfast and lunch (*desayuno* + *almuerzo / como*)",
            keywords: ["desayuno", "almuerzo", "como"],
          },
          {
            point: "Uses a contrast connective (*sin embargo / pero / aunque*) to compare school days and Sundays",
            keywords: ["sin embargo", "pero", "aunque"],
          },
          {
            point: "Justified positive drink opinion and negative food opinion with articles and agreeing adjectives",
            keywords: ["me encanta", "me gusta", "odio", "no soporto", "no me gusta", "no me gustan"],
          },
          {
            point: "Direct question asking what time they have dinner (*¿a qué hora cenas / cenáis?*)",
            keywords: ["cenas", "cenais", "hora"],
          },
        ],
        hints: [
          "Start with *Durante la semana desayuno... y almuerzo...*, then pivot with *Sin embargo, los domingos...*.",
          "Keep definite articles (*el zumo, los guisantes*) in your opinion sentences.",
          "Finish with inverted question marks: *¿A qué hora cenas...?*",
        ],
        commonError:
          "Forgetting inverted *¿* at the start of the question, or using *tengo desayuno* instead of *desayuno*.",
      },
      {
        id: "food-market-restaurant-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "ordering-in-restaurant",
        strategy: "Narrate a past restaurant problem, resolution and future verdict smoothly",
        question:
          "Read this scenario and write a 50–65 word polite note to the restaurant manager in Spanish:\n*Last Friday you ordered the €14.50 menú del día with your cousin. Your soup arrived cold, your cousin's chicken was raw, and two knives were missing. However, the waiter changed the dishes quickly and gave you free desserts.*\nInclude:\n1. When you went and what you ordered (Preterite)\n2. At least two of the problems (accurate *estar* / *faltar*)\n3. How the waiter solved the issue (Preterite)\n4. Whether you will return in the future (Simple Future)",
        marks: 4,
        modelAnswer:
          "Estimado gerente: El viernes pasado fui a su restaurante con mi primo y pedimos el menú del día de catorce euros con cincuenta. Desafortunadamente, mi sopa estaba fría, el pollo de mi primo estaba crudo y faltaban dos cuchillos. Sin embargo, el camarero fue muy amable, cambió los platos enseguida y nos trajo postres gratis. Por eso volveremos el próximo mes.",
        markScheme: [
          {
            point: "Past visit and order in Preterite (*fui / fuimos* + *pedí / pedimos* + *menú del día*)",
            keywords: ["fui", "fuimos", "pedi", "pedimos"],
          },
          {
            point: "Reports at least two specific problems using *estar* (*estaba fría / estaba crudo*) and/or *faltar* (*faltaban dos cuchillos*)",
            keywords: ["estaba fria", "esta fria", "estaba crudo", "esta crudo", "faltaban", "faltan"],
          },
          {
            point: "Explains the waiter's quick solution in the Preterite (*cambió / trajo / fue amable*)",
            keywords: ["cambio", "trajo", "amable", "gratis", "postres"],
          },
          {
            point: "States a future verdict using Simple Future (*volveré / volveremos / iré / regresaré*)",
            keywords: ["volvere", "volveremos", "ire", "iremos", "regresare"],
          },
        ],
        hints: [
          "Use Preterite (*fui, pedimos, cambió, trajo*) for actions and *estaba / faltaban* (or *está / faltan*) for the table problems.",
          "Include *sin embargo* or *pero* to show the contrast between the problems and the great service.",
          "Close with a Simple Future verb like *volveremos* (remember: NO accent on *-emos*!).",
        ],
        commonError:
          "Using *era fría* instead of *estaba fría* for a cold dish complaint, or writing *volverémos* with an unwanted accent.",
      },
      {
        id: "food-market-restaurant-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Audit a multi-tense paragraph for boot, agreement, -gar, sandal and irregular Future traps",
        question:
          "Audit and rewrite this flawed 4-tense Spanish paragraph, correcting all **five** grammar and spelling mistakes:\n*Normalmente almorzo a las dos y me gusta las verduras. Ayer yo pagé veinte euros donde mis amigos pedieron paella. El próximo verano haceremos una tortilla española.*",
        marks: 5,
        modelAnswer:
          "Normalmente almuerzo a las dos y me gustan las verduras. Ayer yo pagué veinte euros donde mis amigos pidieron paella. El próximo verano haremos una tortilla española.",
        markScheme: [
          {
            point: "Fixes *almorzo* → **almuerzo** (Present *o → ue* stem change)",
            keywords: ["almuerzo"],
          },
          {
            point: "Fixes *me gusta las verduras* → **me gustan las verduras** (plural agreement with *gustar*)",
            keywords: ["me gustan"],
          },
          {
            point: "Fixes *pagé* → **pagué** (*-gar → -gué* in *yo* Preterite)",
            keywords: ["pague"],
          },
          {
            point: "Fixes *pedieron* → **pidieron** (3rd-person plural *e → i* sandal change)",
            keywords: ["pidieron"],
          },
          {
            point: "Fixes *haceremos* → **haremos** (irregular Simple Future stem *har-* + unaccented *-emos*)",
            keywords: ["haremos"],
          },
        ],
        hints: [
          "Sentence 1 has two Present-tense fixes: one boot meal verb and one plural *gustar* form.",
          "Sentence 2 has two Preterite fixes: one *-gar* *yo* spelling change and one *-ir* 3rd-person plural sandal verb.",
          "Sentence 3 tests the irregular Simple Future stem of *hacer* (*har-* + *-emos*, no accent!).",
        ],
        commonError:
          "Spotting *pagué* and *almuerzo* while overlooking irregular Simple Future **haremos** or 3rd-person plural **pidieron**.",
      },
      {
        id: "food-market-restaurant-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Synthesise market quantities, restaurant ordering, allergies and all four Year 9 tenses",
        question:
          "Write an extended Spanish blog post (80–100 words) titled *\"Un fin de semana gastronómico\"* bringing together market shopping, restaurant dining, dietary needs and **all four Year 9 tenses**. Include:\n1. Your normal eating routine and one justified food opinion *(Present)*\n2. A visit to a Spanish market yesterday with at least two exact weights or containers *(Preterite)*\n3. What you and a friend ordered at a restaurant, mentioning one dietary need or allergy *(Preterite: 1st & 3rd person of pedir)*\n4. How much you paid in total *(Preterite of pagar)*\n5. What traditional Hispanic dish you are going to cook tomorrow *(Immediate Future)*\n6. A Hispanic country or Spanish region you will visit next year and what dish you will try *(Simple Future)*",
        marks: 6,
        modelAnswer:
          "Normalmente desayuno tostadas con aceite y me encantan las frutas porque son dulces y sanas. Ayer fui al mercado central donde compré medio kilo de tomates y una docena de huevos. Después comimos en un restaurante español: como soy vegetariana, yo pedí tortilla sin cebolla y mi amigo pidió paella de mariscos. En total pagué veinticuatro euros con cincuenta. Mañana voy a cocinar empanadas de verduras en casa. Además, el año que viene visitaré Andalucía y probaré el gazpacho tradicional.",
        markScheme: [
          {
            point: "Habitual Present routine (*normalmente / desayuno / como / ceno*) plus justified food opinion (*me gusta/n / me encanta/n* + *porque*)",
            keywords: ["desayuno", "como", "almuerzo", "ceno", "me encanta", "me encantan", "me gusta", "me gustan"],
          },
          {
            point: "Market trip in Preterite (*fui / compré*) with exact weights/containers and zero-article *de* phrases",
            keywords: ["kilo de", "gramos de", "docena de", "barra de", "botella de", "litro de", "lata de", "paquete de"],
          },
          {
            point: "Restaurant orders using BOTH 1st-person **pedí** and 3rd-person **pidió**, plus a dietary need or allergy (*vegetariano/a, vegano/a, alergia*)",
            keywords: ["vegetariano", "vegetariana", "vegano", "vegana", "alergia"],
          },
          {
            point: "Accurate *yo* Preterite of *pagar* (**pagué**) with a euro amount",
            keywords: ["pague"],
          },
          {
            point: "Immediate Future cooking plan (*voy a cocinar / voy a preparar / voy a hacer* + Hispanic dish)",
            keywords: ["voy a", "vamos a"],
          },
          {
            point: "Simple Future travel and tasting plan (*visitaré / viajaré / iré* + *probaré / comeré / pediré*)",
            keywords: ["probare", "comere", "pedire", "visitare", "viajare", "ire"],
          },
        ],
        hints: [
          "Anchor each tense with a clear time marker: *Normalmente... Ayer... Mañana... El año que viene...*.",
          "Showcase both *yo pedí* (no stem change) and *mi amigo pidió* (*e → i* sandal change), plus *pagué* (*-gar → -gué*).",
          "Keep zero articles after *de* in market weights, drop *un/una* in *Soy vegetariano/a*, and check every written accent!",
        ],
        commonError:
          "Using Immediate Future twice instead of finishing with a genuine Simple Future verb (*probaré / visitaré*), or misspelling *pagué* and *pidió*.",
      },
    ],
  },
];
