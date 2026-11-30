import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1: Core Food Opinions, Mealtimes & Market Quantities
  // ===========================================================================
  {
    id: "food-market-restaurant-m1",
    title: "MCQ Paper 1 — Food Opinions, Mealtimes & Market Basics",
    questions: [
      {
        id: "food-market-restaurant-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Check Spanish meal verbs instead of literal English translations",
        question: "Which sentence correctly translates 'I have breakfast at eight o'clock' into natural Spanish?",
        options: [
          "Desayuno a las ocho.",
          "Tengo desayuno a las ocho.",
          "Hago desayuno a las ocho.",
          "Estoy desayunando las ocho.",
        ],
        answerIndex: 0,
        hints: [
          "Spanish has a dedicated verb meaning 'to have breakfast'.",
          "Avoid translating English 'have' literally with *tener*.",
        ],
        explanation:
          "Spanish uses the single verb **desayunar** (*desayuno* = I have breakfast). Saying *tengo desayuno* or *hago desayuno* is a literal English translation error.",
      },
      {
        id: "food-market-restaurant-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Run the 3-Check Agreement Scan (article, verb, adjective)",
        question: "Complete the sentence accurately: *Me ______ las fresas porque son muy ______.*",
        options: [
          "encanta / dulce",
          "encantan / dulces",
          "encanto / dulces",
          "encantan / dulzas",
        ],
        answerIndex: 1,
        hints: [
          "Check whether *las fresas* is singular or plural.",
          "Remember that adjectives ending in *-e* add *-s* in the plural.",
        ],
        explanation:
          "*Las fresas* is plural, so *encantar* takes the plural ending **encantan**, and *dulce* becomes plural **dulces**. *Encanto* would mean 'I charm', and *dulzas* is not a Spanish word.",
      },
      {
        id: "food-market-restaurant-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Match daily meals to authentic Spanish times",
        question: "In Spain, which meal is typically eaten around 17:30–18:30 as a light afternoon snack?",
        options: [
          "el desayuno",
          "el almuerzo",
          "la merienda",
          "la cena",
        ],
        answerIndex: 2,
        hints: [
          "Think about the meal between the big midday lunch and late evening dinner.",
          "Its matching verb is the stem-changer *merendar* (*meriendo*).",
        ],
        explanation:
          "**La merienda** is the traditional late-afternoon snack (often a *bocadillo* or fruit). *La cena* is eaten much later, around 21:00–22:00.",
      },
      {
        id: "food-market-restaurant-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Watch irregular feminine nouns starting with stressed a-",
        question: "Which phrase correctly means 'the cold water' in Spanish?",
        options: [
          "la agua fría",
          "el agua frío",
          "la agua frío",
          "el agua fría",
        ],
        answerIndex: 3,
        hints: [
          "Singular *agua* takes a masculine-looking article to avoid two stressed *a* sounds colliding.",
          "Despite that article, the noun itself stays feminine, so check the adjective ending!",
        ],
        explanation:
          "**El agua fría** is correct: *agua* is feminine (so the adjective is **fría**), but singular *agua* uses **el** for smooth pronunciation. Writing *el agua frío* forgets that *agua* is still feminine.",
      },
      {
        id: "food-market-restaurant-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Check definite articles with general food opinions",
        question: "Which sentence accurately says 'I hate peas, but I prefer fish'?",
        options: [
          "Odio guisantes, pero prefiero pez.",
          "Odio los guisantes, pero prefiero el pescado.",
          "Odio los guisantes, pero prefiero el pez.",
          "Odio las guisantes, pero prefiero la pescado.",
        ],
        answerIndex: 1,
        hints: [
          "Spanish requires a definite article before general foods after *odiar* and *preferir*.",
          "Distinguish between a living fish in water and fish prepared to eat.",
        ],
        explanation:
          "**Odio los guisantes, pero prefiero el pescado** keeps both mandatory definite articles and uses **el pescado** (fish as food), whereas *el pez* means a living fish.",
      },
      {
        id: "food-market-restaurant-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "market-quantities",
        strategy: "Apply the Market Zero-Article Rule after de",
        question: "How do you ask for 'a kilo of apples' at a Spanish market stall?",
        options: [
          "un kilo de las manzanas",
          "un kilo manzanas",
          "un kilo de manzanas",
          "una kilo de manzanas",
        ],
        answerIndex: 2,
        hints: [
          "Check the gender of *kilo* and whether an article belongs after *de*.",
          "Quantities follow the pattern: weight + *de* + bare food noun.",
        ],
        explanation:
          "**Un kilo de manzanas** follows the rule that no definite article (*las*) is placed after **de** in quantity expressions. *Un kilo de las manzanas* adds an unwanted article.",
      },
      {
        id: "food-market-restaurant-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Check half-measures without un/una",
        question: "Which Spanish phrase correctly translates 'half a kilo of tomatoes'?",
        options: [
          "un medio kilo de tomates",
          "media kilo de tomates",
          "medio kilo de los tomates",
          "medio kilo de tomates",
        ],
        answerIndex: 3,
        hints: [
          "Never place *un* before *medio* in Spanish half-measures.",
          "Check both the gender of *kilo* and the zero-article rule after *de*.",
        ],
        explanation:
          "**Medio kilo de tomates** drops *un* before *medio*, matches masculine *kilo*, and omits *los* after *de*. Writing *un medio kilo* is a common English interference slip.",
      },
      {
        id: "food-market-restaurant-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Match container nouns to food items",
        question: "At the bakery and grocer's, how do you ask for 'a loaf of bread and a dozen eggs'?",
        options: [
          "una barra de pan y una docena de huevos",
          "un barra de pan y una docena huevos",
          "una caja de pan y un docena de huevos",
          "una lata de pan y una docena de los huevos",
        ],
        answerIndex: 0,
        hints: [
          "Check the gender of *barra* and *docena* — both end in *-a*.",
          "Remember that Spanish requires *de* after *docena* even though English drops 'of'.",
        ],
        explanation:
          "**Una barra de pan y una docena de huevos** uses feminine *una* for both containers and includes the mandatory **de** before *huevos*.",
      },
      {
        id: "food-market-restaurant-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Distinguish cien vs ciento for exact hundreds",
        question: "You want to buy exactly 100 grams of cured ham. What do you say to the stallholder?",
        options: [
          "Póngame ciento gramos de jamón.",
          "Póngame cien gramos de el jamón.",
          "Póngame cien gramos de jamón.",
          "Póngame cien kilos de jamón.",
        ],
        answerIndex: 2,
        hints: [
          "Exactly 100 before a noun uses the shortened form without *-to*.",
          "Check that there is no article after *de*.",
        ],
        explanation:
          "Exactly 100 before a noun is **cien** (*cien gramos de jamón*); *ciento* is only used from 101 to 199 (e.g. *ciento cincuenta gramos*). *Cien kilos* would be an enormous 100 kg of ham!",
      },
      {
        id: "food-market-restaurant-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Match specialist Spanish food shops to products",
        question: "Where would you go in Spain to buy fresh prawns (*gambas*) and salmon?",
        options: [
          "a la carnicería",
          "a la panadería",
          "a la frutería",
          "a la pescadería",
        ],
        answerIndex: 3,
        hints: [
          "Look for the root word meaning fish (*pescado*) inside the shop name.",
          "Spanish shop names often end in *-ería*.",
        ],
        explanation:
          "**La pescadería** is the fishmonger's (from *pescado*). *La carnicería* sells meat, *la panadería* sells bread, and *la frutería* sells fruit and vegetables.",
      },
      {
        id: "food-market-restaurant-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ordering-in-restaurant",
        strategy: "Use the 3 De's and a Para rule for courses",
        question: "Which set of prepositions completes this restaurant order? *______ primer plato quiero sopa y ______ beber quiero agua.*",
        options: [
          "De / para",
          "A / con",
          "En / por",
          "Por / para",
        ],
        answerIndex: 0,
        hints: [
          "Starters, main courses and desserts all share one preposition.",
          "Drinks switch to the preposition meaning 'in order to'.",
        ],
        explanation:
          "This guide introduces courses with **de** (*de primer plato, de segundo plato, de postre*) and drinks with **para** (*para beber*; *de beber* is also common). Prepositions like *en*, *por*, *a* or *con* do not work here.",
      },
      {
        id: "food-market-restaurant-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Use estar for temporary restaurant complaints",
        question: "Your tomato soup arrives lukewarm and dirty cutlery is on the table. Which complaint is grammatically accurate?",
        options: [
          "La sopa es fría y el tenedor es sucio.",
          "La sopa está fría y el tenedor está sucio.",
          "La sopa está frío y el tenedor está sucia.",
          "La sopa son frías y el tenedor está sucio.",
        ],
        answerIndex: 1,
        hints: [
          "Temperature and dirtiness at a restaurant are temporary conditions, not permanent traits.",
          "Check gender agreement: *la sopa* is feminine and *el tenedor* is masculine.",
        ],
        explanation:
          "Restaurant complaints about temperature or cleanliness always use **estar**, with exact gender agreement: **La sopa está fría y el tenedor está sucio**. Using *es fría* implies the soup is supposed to be cold.",
      },
      {
        id: "food-market-restaurant-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Match faltar to singular or plural missing items",
        question: "How do you tell the waiter politely that a spoon is missing?",
        options: [
          "Perdone, faltan una cuchara.",
          "Perdone, falta un cuchara.",
          "Perdone, estoy sin una cuchara.",
          "Perdone, falta una cuchara.",
        ],
        answerIndex: 3,
        hints: [
          "Check whether one item or multiple items are missing to choose *falta* vs *faltan*.",
          "Check the gender of *cuchara*.",
        ],
        explanation:
          "**Perdone, falta una cuchara** uses singular **falta** for one missing item and feminine **una cuchara**. *Faltan* is only used for plural missing items (e.g. *faltan dos cucharas*).",
      },
      {
        id: "food-market-restaurant-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Recognise iconic Hispanic dishes from ingredients",
        question: "Which traditional Spanish dish is a chilled Andalusian soup blended from tomatoes, cucumber, pepper, garlic and olive oil?",
        options: [
          "el gazpacho",
          "la paella",
          "la tortilla española",
          "las croquetas",
        ],
        answerIndex: 0,
        hints: [
          "Think of a cold soup eaten during hot summers in southern Spain.",
          "Paella is a Valencian rice dish, and tortilla is a potato omelette.",
        ],
        explanation:
          "**El gazpacho** is Andalusia's famous cold tomato-and-vegetable soup. *La paella* is Valencian rice, *la tortilla española* is potato omelette, and *las croquetas* are fried béchamel bites.",
      },
      {
        id: "food-market-restaurant-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Apply -gar spelling change in yo preterite",
        question: "Choose the accurate translation of 'Yesterday I ordered paella and paid twenty euros.'",
        options: [
          "Ayer pregunté paella y pagé veinte euros.",
          "Ayer pedí paella y pagué veinte euros.",
          "Ayer pedí paella y pagé veinte euros.",
          "Ayer pidí paella y pagué veinte euros.",
        ],
        answerIndex: 1,
        hints: [
          "Remember *pedir* (to order) vs *preguntar* (to ask a question); *pedir* does not stem-change in the *yo* preterite.",
          "Verbs ending in *-gar* insert a silent *u* before *-é* in the *yo* preterite.",
        ],
        explanation:
          "**Ayer pedí paella y pagué veinte euros** correctly uses *pedí* (no stem change in *yo*) and **pagué** (*-gar* → *-gué* to preserve the hard *g* sound). *Pregunté* means 'asked a question' and *pagé* is misspelt.",
      },
      {
        id: "food-market-restaurant-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Match Spanish meal nouns to authentic daily times",
        question: "At what time of day do families in Spain typically eat *la cena* (dinner)?",
        options: [
          "07:30 – 08:30",
          "14:00 – 15:00",
          "21:00 – 22:00",
          "17:30 – 18:30",
        ],
        answerIndex: 2,
        hints: [
          "Spanish evening meals are eaten much later than in the UK.",
          "Remember that 14:00–15:00 is lunch (*la comida*) and 17:30–18:30 is the snack (*la merienda*).",
        ],
        explanation:
          "In Spain, **la cena** (dinner) is typically eaten late in the evening, between **21:00 and 22:00**. Confusing it with 17:30–18:30 mixes up dinner with *la merienda* (the afternoon snack).",
      },
      {
        id: "food-market-restaurant-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Apply cien vs ciento for numbers between 101 and 199",
        question: "You want to buy 150 grams of cheese at the market. Which polite request is 100% accurate?",
        options: [
          "Póngame ciento cincuenta gramos de queso.",
          "Póngame cien cincuenta gramos de queso.",
          "Póngame ciento cincuenta gramos del queso.",
          "Póngame ciento cinco gramos de queso.",
        ],
        answerIndex: 0,
        hints: [
          "Use *cien* only for exact 100; numbers from 101 to 199 use *ciento*.",
          "Check that there is no definite article after *de* in market weights.",
        ],
        explanation:
          "**Póngame ciento cincuenta gramos de queso** uses **ciento** (mandatory for 101–199) and drops the article after *de*. Writing *cien cincuenta* wrongly keeps the exact-100 form, and *del queso* breaks the zero-article rule.",
      },
      {
        id: "food-market-restaurant-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ordering-in-restaurant",
        strategy: "Pair para beber with accurate water vocabulary",
        question: "How do you politely order sparkling water to drink at a Spanish restaurant?",
        options: [
          "Por beber, agua con gas, por favor.",
          "Para beber, agua sin gas, por favor.",
          "De beber, agua sin gas, por favor.",
          "Para beber, agua con gas, por favor.",
        ],
        answerIndex: 3,
        hints: [
          "This guide orders drinks with *para beber*.",
          "Check *con gas* ('with fizz/sparkling') versus *sin gas* ('still').",
        ],
        explanation:
          "**Para beber, agua con gas, por favor** uses the drink preposition **para** and **con gas** (sparkling). *Por beber* uses the wrong preposition, while *sin gas* means still water (*de beber* is also heard in Spain).",
      },
      {
        id: "food-market-restaurant-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Identify classic Spanish dishes from their core ingredients",
        question: "Which traditional Spanish dish is a thick omelette made from eggs, potatoes and optionally onion?",
        options: [
          "la paella valenciana",
          "el ceviche peruano",
          "la tortilla española",
          "las empanadas",
        ],
        answerIndex: 2,
        hints: [
          "In Spain, people famously debate whether to make it *con cebolla* or *sin cebolla*.",
          "It is also known as *la tortilla de patatas*.",
        ],
        explanation:
          "**La tortilla española** (or *tortilla de patatas*) is Spain's iconic thick potato-and-egg omelette. *La paella* is a saffron rice dish, *el ceviche* is citrus-cured fish from Peru, and *las empanadas* are stuffed pastries.",
      },
      {
        id: "food-market-restaurant-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Contrast Present stem-changing probar with regular Preterite probar",
        question: "Complete both gaps accurately (*yo* form): *Normalmente ______ platos nuevos, y ayer ______ el ceviche.*",
        options: [
          "probo / probé",
          "pruebo / probé",
          "pruebo / pruebé",
          "pruebo / probó",
        ],
        answerIndex: 1,
        hints: [
          "*Probar* changes *o → ue* in the Present tense (*normalmente*), so check the first verb.",
          "*-ar* verbs NEVER stem-change in the Preterite (*ayer*).",
        ],
        explanation:
          "**Pruebo** (Present *o → ue*) and **probé** (Preterite *yo*, no stem change) match both time markers. Writing *pruebé* is a classic trap that wrongly carries the Present boot stem into the Preterite, while *probó* means 'he/she tried'.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2: Market Calculations, Restaurant Role-Play & Stem-Changers
  // ===========================================================================
  {
    id: "food-market-restaurant-m2",
    title: "MCQ Paper 2 — Market Maths, Restaurant Problems & Verbs",
    questions: [
      {
        id: "food-market-restaurant-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Decode Spanish weights and calculate totals accurately",
        question: "At *la frutería*, strawberries cost €4.80 per kilo and bananas cost €2.00 per kilo. Sofía asks: *Póngame un cuarto de kilo de fresas y medio kilo de plátanos.* How much does she pay in total?",
        options: [
          "€3.40",
          "€2.80",
          "€2.20",
          "€4.40",
        ],
        answerIndex: 2,
        hints: [
          "Work out what fraction of a kilo *un cuarto de kilo* and *medio kilo* represent.",
          "Quarter of €4.80 is €1.20; half of €2.00 is €1.00.",
        ],
        explanation:
          "*Un cuarto de kilo* (¼ kg) of strawberries = €4.80 ÷ 4 = €1.20; *medio kilo* (½ kg) of bananas = €2.00 ÷ 2 = €1.00. Total = **€2.20**. €3.40 mistakes *cuarto* for *medio* (€2.40 + €1.00).",
      },
      {
        id: "food-market-restaurant-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Match packaging containers to everyday supermarket goods",
        question: "Which shopping list pairs every Spanish container with the right item?",
        options: [
          "una lata de atún, un paquete de galletas, una botella de aceite",
          "una barra de atún, una lata de galletas, un trozo de aceite",
          "una docena de atún, una botella de galletas, una caja de aceite",
          "un litro de atún, una barra de galletas, una lata de aceite",
        ],
        answerIndex: 0,
        hints: [
          "Check which items come in tins (*lata*), packets (*paquete*) and bottles (*botella*).",
          "Eliminate impossible pairs such as a loaf (*barra*) of tuna or a slice (*trozo*) of oil.",
        ],
        explanation:
          "**Una lata de atún** (a tin of tuna), **un paquete de galletas** (a packet of biscuits) and **una botella de aceite** (a bottle of oil) are all authentic container pairings.",
      },
      {
        id: "food-market-restaurant-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "market-quantities",
        strategy: "Identify shopkeeper vs customer phrases",
        question: "A stallholder smiles and asks: *¿Algo más?* What is the most natural reply if you have finished shopping?",
        options: [
          "Póngame un kilo de peras.",
          "¿Qué me recomienda hoy?",
          "La carta, por favor.",
          "Nada más, gracias. ¿Cuánto es?",
        ],
        answerIndex: 3,
        hints: [
          "*¿Algo más?* asks whether you would like anything else.",
          "Look for the polite closing phrase meaning 'Nothing else, thanks.'",
        ],
        explanation:
          "**Nada más, gracias. ¿Cuánto es?** politely closes your market order and asks for the total. *Póngame un kilo* would add another item, and *la carta* is for a restaurant.",
      },
      {
        id: "food-market-restaurant-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Drop un/una before dietary identities after ser",
        question: "Elena wants to tell the waiter she is vegetarian and allergic to nuts. Which sentence is 100% accurate?",
        options: [
          "Soy una vegetariana y soy alergia a frutos secos.",
          "Soy vegetariana y tengo alergia a los frutos secos.",
          "Estoy vegetariana y tengo alergia de frutos secos.",
          "Soy vegetariano y tengo alergia a los frutos secos.",
        ],
        answerIndex: 1,
        hints: [
          "Spanish omits *un/una* after *ser* with diets/identities, and Elena is female.",
          "Allergies use *tener alergia a* + definite article.",
        ],
        explanation:
          "**Soy vegetariana y tengo alergia a los frutos secos** agrees with female speaker Elena, drops *una*, and uses **tener alergia a + los**. *Soy una vegetariana* adds an unnecessary article.",
      },
      {
        id: "food-market-restaurant-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Choose formal usted phrases with restaurant staff",
        question: "You are unsure which main course to pick and want to ask the waiter for a recommendation. What should you say?",
        options: [
          "¿Qué me recomienda de segundo plato?",
          "¿Qué te recomiendo de segundo plato?",
          "¿Qué me preguntas de segundo plato?",
          "¿Qué me faltas de segundo plato?",
        ],
        answerIndex: 0,
        hints: [
          "You are asking *usted* (the waiter) to recommend something to *me*.",
          "*Recomendar* is an *e → ie* stem-changer in the present tense.",
        ],
        explanation:
          "**¿Qué me recomienda de segundo plato?** uses formal *usted* (*recomienda*) and indirect pronoun *me* ('to me'). *¿Qué te recomiendo?* reverses the meaning to 'What do I recommend to you?'",
      },
      {
        id: "food-market-restaurant-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Watch plural agreement with faltar and tableware",
        question: "Four friends sit at a table with only two glasses and no napkins. Which sentence reports both problems accurately?",
        options: [
          "Falta dos vasos y faltan las servilletas.",
          "Faltan dos vasos y falta servilletas.",
          "Faltan dos vasos y faltan servilletas.",
          "Están faltando dos vasos y un servilleta.",
        ],
        answerIndex: 2,
        hints: [
          "Both *dos vasos* and *servilletas* are plural, so check the ending of *faltar*.",
          "Avoid adding *las* when saying 'napkins (in general) are missing'.",
        ],
        explanation:
          "Because both *dos vasos* and *servilletas* are plural, use **faltan** in both halves: **Faltan dos vasos y faltan servilletas**. Singular *falta* cannot pair with *dos vasos*.",
      },
      {
        id: "food-market-restaurant-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Conjugate stem-changing meal verbs in the present tense",
        question: "Which pair correctly fills the gaps? *Normalmente yo ______ a las dos y mi hermana ______ a las seis.*",
        options: [
          "almorzo / merenda",
          "almuerzo / merienda",
          "almuerza / meriendo",
          "almorcé / merienda",
        ],
        answerIndex: 1,
        hints: [
          "Check the time marker *normalmente* — both verbs must be Present tense.",
          "*Almorzar* changes *o → ue* and *merendar* changes *e → ie* inside the boot.",
        ],
        explanation:
          "**Almuerzo** (*yo*, *o → ue*) and **merienda** (*ella*, *e → ie*) are both accurate present-tense stem-changers. *Almorcé* is Preterite and clashes with *normalmente*.",
      },
      {
        id: "food-market-restaurant-m2-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Check 3rd-person stem changes in -ir preterite verbs",
        question: "Read the mini-story and pick the accurate preterite verb: *Anoche mi padre ______ cordero asado y mis primos ______ tortilla española.*",
        options: [
          "pedió / pedieron",
          "pidió / pedieron",
          "pedió / pidieron",
          "pidió / pidieron",
        ],
        answerIndex: 3,
        hints: [
          "*Pedir* is an *-ir* stem-changing verb, which makes a 'sandal/sole' change in the Preterite.",
          "Both 3rd-person singular (*él*) and 3rd-person plural (*ellos*) shift *e → i*.",
        ],
        explanation:
          "In the Preterite, *-ir* stem-changers like *pedir* shift **e → i** in both *él/ella* (**pidió**) and *ellos/ellas* (**pidieron**). *Pedió* and *pedieron* are classic traps.",
      },
      {
        id: "food-market-restaurant-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Match past opinion verbs to singular vs plural dishes",
        question: "Which sentence accurately says 'I loved the croquettes because they were very tasty'?",
        options: [
          "Me encantaron las croquetas porque fueron muy sabrosas.",
          "Me encantó las croquetas porque fue muy sabrosas.",
          "Me encantaron las croquetas porque fueron muy sabroso.",
          "Me encantan las croquetas porque fueron muy sabrosas.",
        ],
        answerIndex: 0,
        hints: [
          "Check both the tense (past!) and the gender/number of *las croquetas* (feminine plural).",
          "Every verb and adjective linked to *las croquetas* must be plural.",
        ],
        explanation:
          "**Me encantaron las croquetas porque fueron muy sabrosas** matches feminine plural *las croquetas* across **encantaron**, **fueron** and **sabrosas**. *Me encantó* and *fue* are singular.",
      },
      {
        id: "food-market-restaurant-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Apply -zar → -cé spelling change in yo preterite",
        question: "Translate 'Yesterday I had lunch with my friends in the town centre.'",
        options: [
          "Ayer almorzé con mis amigos en el centro.",
          "Ayer almorcé con mis amigos en el centro.",
          "Ayer almuercé con mis amigos en el centro.",
          "Ayer almorzó con mis amigos en el centro.",
        ],
        answerIndex: 1,
        hints: [
          "Wait — *-ar* verbs NEVER stem-change in the Preterite (*o* does not become *ue*).",
          "Before *-é*, Spanish spelling changes *z* into *c*.",
        ],
        explanation:
          "**Ayer almorcé con mis amigos en el centro** applies *-zar → -cé* without any *o → ue* stem change. *Almuercé* wrongly keeps the present boot stem, and *almorzó* means 'he/she had lunch'.",
      },
      {
        id: "food-market-restaurant-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Check accents in Simple Future endings",
        question: "Complete the future plan accurately: *El próximo verano nosotros ______ paella en Valencia y yo ______ gazpacho.*",
        options: [
          "comerémos / probaré",
          "comeremos / probare",
          "comeremos / probaré",
          "comemos / probaré",
        ],
        answerIndex: 2,
        hints: [
          "Simple Future adds endings directly to the full infinitive.",
          "Five of the six Simple Future endings carry a written accent — which ONE person does NOT?",
        ],
        explanation:
          "In the Simple Future, **nosotros** (*-emos*) is the ONLY form without a written accent (**comeremos**), while *yo* always carries an accent on *-é* (**probaré**). *Comemos* is Present tense (the -ER Preterite is *comimos*).",
      },
      {
        id: "food-market-restaurant-m2-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Match taste adjectives to food descriptions",
        question: "Which Spanish adjective best describes Mexican jalapeño chillies (*chiles*)?",
        options: [
          "dulces",
          "salados",
          "amargos",
          "picantes",
        ],
        answerIndex: 3,
        hints: [
          "Think of the word related to 'piquant' or 'spicy'.",
          "*Dulce* = sweet, *salado* = salty, *amargo* = bitter.",
        ],
        explanation:
          "**Picantes** means spicy/hot (in flavour). *Dulces* (sweet), *salados* (salty) and *amargos* (bitter) describe completely different tastes.",
      },
      {
        id: "food-market-restaurant-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-quantities",
        strategy: "Read a short Spanish market receipt carefully",
        question: "Read the receipt: *1 kg de patatas (1,60 €) · 200 g de queso (12,00 € / kg) · 2 barras de pan (0,90 € cada una)*. What is the exact total?",
        options: [
          "5,20 €",
          "4,90 €",
          "5,80 €",
          "6,40 €",
        ],
        answerIndex: 2,
        hints: [
          "200 g is one-fifth (0.2) of a kilo — divide €12.00 by 5.",
          "Add €1.60 + €2.40 + (2 × €0.90).",
        ],
        explanation:
          "Potatoes = €1.60; 200 g of cheese = €12.00 × 0.2 = €2.40; 2 loaves of bread = 2 × €0.90 = €1.80. Total = €1.60 + €2.40 + €1.80 = **5,80 €**. €4.90 forgets to double the bread.",
      },
      {
        id: "food-market-restaurant-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Distinguish ser vs estar with food descriptions",
        question: "Which sentence correctly contrasts a dish's normal nature with a complaint today? 'The soup is delicious normally, but today it is too salty.'",
        options: [
          "La sopa está deliciosa normalmente, pero hoy es demasiado salada.",
          "La sopa es deliciosa normalmente, pero hoy está demasiado salada.",
          "La sopa es delicioso normalmente, pero hoy está demasiado salado.",
          "La sopa está deliciosa normalmente, pero hoy está demasiado salado.",
        ],
        answerIndex: 1,
        hints: [
          "Use *ser* for a general permanent trait and *estar* for how the food tastes right now.",
          "Check feminine agreement with *la sopa* in both adjectives.",
        ],
        explanation:
          "**Es deliciosa** describes the soup's usual quality, while **está demasiado salada** expresses the problem with today's bowl — and both adjectives agree with feminine *la sopa*.",
      },
      {
        id: "food-market-restaurant-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Check irregular verb forms in Immediate Future vs Simple Future",
        question: "Read this sentence: *El sábado voy a ir a un mercado y ______ muchos platos nuevos.* Which Simple Future verb fits best?",
        options: [
          "probaré",
          "probé",
          "pruebo",
          "probaría",
        ],
        answerIndex: 0,
        hints: [
          "Look at the time frame: *El sábado* + *voy a ir* points to the future.",
          "Identify the Simple Future *yo* ending (*-é* attached to the full infinitive).",
        ],
        explanation:
          "**Probaré** ('I will try') matches the future time frame (*el sábado*). *Probé* is Preterite ('I tried'), *pruebo* is Present ('I try'), and *probaría* is Conditional ('I would try').",
      },
      {
        id: "food-market-restaurant-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Keep the unshifted stem in nosotros for boot meal verbs",
        question: "Which sentence accurately translates 'We have lunch at half past two'?",
        options: [
          "Almuerzamos a las dos y media.",
          "Tenemos almuerzo a las dos y media.",
          "Almorcemos a las dos y media.",
          "Almorzamos a las dos y media.",
        ],
        answerIndex: 3,
        hints: [
          "Use the dedicated verb *almorzar* rather than *tener almuerzo*.",
          "Remember that *nosotros* sits outside the stem-changing boot in the Present tense.",
        ],
        explanation:
          "**Almorzamos a las dos y media** keeps the unshifted stem *almorz-* in *nosotros*. *Almuerzamos* wrongly applies the *o → ue* boot change to *nosotros*, and *tenemos almuerzo* translates English 'have' literally.",
      },
      {
        id: "food-market-restaurant-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Match container articles to the packaging noun, not the food inside",
        question: "Why do we say ***un** paquete de galletas* (masculine *un*) even though *las galletas* is feminine?",
        options: [
          "Because Spanish packaging phrases always take masculine *un* regardless of the noun.",
          "Because the article agrees with the masculine container *paquete*, not *galletas*.",
          "Because *galletas* becomes masculine whenever it follows the preposition *de*.",
          "Because *un* is required before every plural food noun in market shopping.",
        ],
        answerIndex: 1,
        hints: [
          "Compare *una barra de pan* (*el pan* is masculine) and *media docena de huevos* (*los huevos* are masculine).",
          "Ask yourself which noun directly follows *un/una*.",
        ],
        explanation:
          "In Spanish quantity phrases, the article always agrees with the **container or measure** (**el paquete** → *un paquete*), never with the food inside. Saying *una paquete* because *galletas* is feminine is a frequent agreement error.",
      },
      {
        id: "food-market-restaurant-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Contract a + el into al when stating food allergies",
        question: "How do you accurately tell a Spanish waiter 'I am allergic to gluten'?",
        options: [
          "Tengo alergia al gluten.",
          "Tengo alergia a el gluten.",
          "Soy alergia al gluten.",
          "Tengo alergia del gluten.",
        ],
        answerIndex: 0,
        hints: [
          "Allergies use *tener alergia a* + definite article.",
          "Remember what happens in Spanish whenever *a* sits right next to *el*.",
        ],
        explanation:
          "**Tengo alergia al gluten** uses *tener alergia a* and contracts **a + el → al**. Writing *a el gluten* misses the mandatory contraction, and *soy alergia* wrongly uses *ser* instead of *tener*.",
      },
      {
        id: "food-market-restaurant-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ordering-in-restaurant",
        strategy: "Match estar and gender endings for dirty restaurant items",
        question: "Your plate has grease on it and your table has not been wiped. Which complaint is 100% accurate?",
        options: [
          "Perdone, el plato es sucio y la mesa es sucia.",
          "Perdone, el plato está sucia y la mesa está sucio.",
          "Perdone, el plato están sucio y la mesa están sucia.",
          "Perdone, el plato está sucio y la mesa está sucia.",
        ],
        answerIndex: 3,
        hints: [
          "Dirtiness is a temporary condition at the table, so choose between *ser* and *estar*.",
          "Match *sucio* to masculine *el plato* and *sucia* to feminine *la mesa*.",
        ],
        explanation:
          "**Perdone, el plato está sucio y la mesa está sucia** uses **estar** for temporary cleanliness complaints and matches both genders accurately. Using *es sucio / es sucia* wrongly implies the plate and table are permanently dirty.",
      },
      {
        id: "food-market-restaurant-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Apply -gar spelling change ONLY in the yo Preterite form",
        question: "Complete both Preterite gaps of *pagar*: *Ayer yo ______ el café y mi tío ______ la cena.*",
        options: [
          "pagé / pagó",
          "pagué / paguó",
          "pagué / pagó",
          "pagué / paga",
        ],
        answerIndex: 2,
        hints: [
          "The silent *u* is only needed before *-é* to preserve the hard *g* sound.",
          "Before *-ó* (*él/ella*), *g* is already hard, so no *u* is inserted.",
        ],
        explanation:
          "**Pagué** (*yo*) inserts *u* before *-é*, while **pagó** (*él*) keeps the regular stem because *go* already has a hard *g* sound. Writing *paguó* over-applies the *-gar* spelling change to third person, and *pagé* drops the needed *u*.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3: Reading Comprehension, Nuance & Multi-Tense Mastery
  // ===========================================================================
  {
    id: "food-market-restaurant-m3",
    title: "MCQ Paper 3 — Authentic Texts, Traps & Multi-Tense Mastery",
    questions: [
      {
        id: "food-market-restaurant-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Read Spanish texts for contrasting opinions with sin embargo",
        question: "Read Mateo's blog: *En casa desayunamos fruta y yogur, aunque los domingos vamos a una cafetería para comer churros. Sin embargo, no soporto el café porque es demasiado amargo.* Which statement is TRUE?",
        options: [
          "Mateo eats churros at home every morning.",
          "Mateo loves drinking bitter coffee on Sundays.",
          "Mateo never eats fruit or yoghurt at home.",
          "Mateo dislikes coffee because of its bitter taste.",
        ],
        answerIndex: 3,
        hints: [
          "Translate *no soporto* ('I can't stand') and *amargo* ('bitter').",
          "Watch the contrast words *aunque* ('although') and *sin embargo* ('however').",
        ],
        explanation:
          "*No soporto el café porque es demasiado amargo* means Mateo can't stand coffee because it is too bitter. He only has churros on Sundays at a café, not daily at home.",
      },
      {
        id: "food-market-restaurant-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Check gender agreement of media vs medio",
        question: "You only need six eggs and 500 grams of cheese. Which order is completely accurate?",
        options: [
          "Quisiera medio docena de huevos y media kilo de queso.",
          "Quisiera media docena de huevos y medio kilos de queso.",
          "Quisiera media docena de huevos y medio kilo de queso.",
          "Quisiera media docena huevos y medio kilo de queso.",
        ],
        answerIndex: 2,
        hints: [
          "*Docena* is feminine and *kilo* is masculine, so *medio/a* must agree with each.",
          "Remember: drop *un/una* before *medio/media*, and keep *de* before *huevos*.",
        ],
        explanation:
          "**Media docena de huevos** (feminine *docena*, no *una*, mandatory *de*) and **medio kilo de queso** (masculine *kilo*) are both 100% accurate.",
      },
      {
        id: "food-market-restaurant-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Read a Spanish menú del día carefully for inclusions",
        question: "A café sign reads: *Menú del día: 13,50 € — Primer plato, segundo plato, pan, bebida y postre o café. IVA incluido.* What is INCLUDED in the €13.50 price?",
        options: [
          "Starter, main, bread, drink and either dessert or coffee",
          "Starter, main, bread, drink, dessert and also a tip",
          "Two starters, bread, sparkling water and two coffees",
          "Main course, dessert and coffee, but drinks cost extra",
        ],
        answerIndex: 0,
        hints: [
          "Look closely at the word *o* between *postre* and *café*.",
          "*IVA incluido* means VAT/tax is included, not a tip (*propina*).",
        ],
        explanation:
          "The sign offers starter, main, bread, drink, and **postre o café** (either dessert OR coffee), with tax (*IVA*) included. A tip (*la propina*) is never automatically included.",
      },
      {
        id: "food-market-restaurant-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ordering-in-restaurant",
        strategy: "Decode waiter responses to restaurant complaints",
        question: "Customer: *Perdone, el pollo está crudo y no tengo cuchillo.* Waiter: *Lo siento muchísimo, ahora mismo le traigo otro plato y un cuchillo limpio.* What is the waiter going to do?",
        options: [
          "Bring the bill immediately and apologise for the wait",
          "Bring a replacement dish and a clean knife right away",
          "Warm up the soup and bring a clean fork right away",
          "Offer a free dessert because the chicken is sold out",
        ],
        answerIndex: 1,
        hints: [
          "Translate *ahora mismo* ('right away') and *le traigo* ('I'll bring you').",
          "Check *otro plato* and *un cuchillo limpio*.",
        ],
        explanation:
          "*Ahora mismo le traigo otro plato y un cuchillo limpio* means 'Right away I'll bring you another dish and a clean knife.' The chicken was raw (*crudo*), not sold out.",
      },
      {
        id: "food-market-restaurant-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Identify the tense of irregular preterite vs present forms",
        question: "Read Lucía's review: *El viernes fuimos a un restaurante mexicano. Comimos tacos picantes y el servicio fue excelente, así que volveremos pronto.* How many tenses appear in her review?",
        options: [
          "Only one tense (Present)",
          "Two tenses (Present and Preterite)",
          "Two tenses (Present and Simple Future)",
          "Two tenses (Preterite and Simple Future)",
        ],
        answerIndex: 3,
        hints: [
          "Check the time markers *El viernes* (past) and *pronto* ('soon').",
          "Classify *fuimos, comimos, fue* and *volveremos*.",
        ],
        explanation:
          "*Fuimos*, *comimos* and *fue* are **Preterite** (completed past visit on Friday), and *volveremos* ('we will return') is **Simple Future**. No Present tense verb appears.",
      },
      {
        id: "food-market-restaurant-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Catch the subtle accent difference between Present yo and Preterite él",
        question: "Compare: (1) *Siempre **ceno** a las nueve.* vs (2) *Ayer **cenó** a las once.* What is the subject and tense of *cenó*?",
        options: [
          "he / she / you (formal) — Preterite",
          "I — Preterite",
          "he / she / you (formal) — Present",
          "I — Simple Future",
        ],
        answerIndex: 0,
        hints: [
          "In *-ar* verbs, unaccented *-o* is Present *yo*, while accented *-ó* belongs to another person in the past.",
          "Compare *cené* (I had dinner) with *cenó*.",
        ],
        explanation:
          "Unaccented *ceno* = 'I have dinner' (Present *yo*), whereas accented **cenó** = 'he/she/usted had dinner' (Preterite 3rd-person singular). Missing or misplacing that accent changes both person and tense!",
      },
      {
        id: "food-market-restaurant-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Avoid false friends and gender traps in food nouns",
        question: "Which group contains ONLY **feminine** Spanish food nouns?",
        options: [
          "sal, carne, leche, arroz",
          "agua, pan, miel, ensalada",
          "sal, carne, leche, cebolla",
          "fruta, sopa, queso, verdura",
        ],
        answerIndex: 2,
        hints: [
          "Test each noun with *el* or *la* — watch out for nouns ending in consonants or *-e*!",
          "*La sal*, *la carne* and *la leche* are all feminine; check *arroz*, *pan* and *queso*.",
        ],
        explanation:
          "**La sal**, **la carne**, **la leche** and **la cebolla** are all feminine. *El arroz*, *el pan* and *el queso* are masculine.",
      },
      {
        id: "food-market-restaurant-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Understand colloquial Spanish market expressions",
        question: "At a Madrid market stall, a vendor calls out: *¿Quién es el último?* Why is the vendor asking this?",
        options: [
          "To ask who wants to buy the last loaf of bread",
          "To find out who is at the back of the queue",
          "To ask who paid with a twenty-euro note",
          "To check who is closing the stall at midday",
        ],
        answerIndex: 1,
        hints: [
          "In Spanish markets, customers often stand loosely around the counter rather than in a straight line.",
          "*El último* means 'the last person'.",
        ],
        explanation:
          "In Spain, shoppers ask **¿Quién es el último / la última?** ('Who is last?') to identify who is at the back of the informal queue so everyone is served in fair order!",
      },
      {
        id: "food-market-restaurant-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ordering-in-restaurant",
        strategy: "Check indirect object pronouns with traer and recomendar",
        question: "How do you politely ask a waiter: 'Could you bring us the bill, please?'",
        options: [
          "¿Puede traer la cuenta a nosotros, por favor?",
          "¿Nos puedes traes la cuenta, por favor?",
          "¿Nos traen la carta, por favor?",
          "¿Nos puede traer la cuenta, por favor?",
        ],
        answerIndex: 3,
        hints: [
          "Use formal *usted* (*puede*) followed by an infinitive (*traer*).",
          "Place the indirect object pronoun *nos* ('to us') directly before *puede*.",
        ],
        explanation:
          "**¿Nos puede traer la cuenta, por favor?** places *nos* before formal *puede* + infinitive *traer*. *Puedes traes* conjugates two verbs in a row, and *la carta* means the menu.",
      },
      {
        id: "food-market-restaurant-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Match Spanish dishes with their origins",
        question: "Which pairing matches each Hispanic dish to the place most famous for it?",
        options: [
          "paella — Mexico; tacos — Valencia; ceviche — Madrid",
          "gazpacho — Peru; churros — Argentina; empanadas — Valencia",
          "paella — Valencia; gazpacho — Andalusia; ceviche — Peru",
          "tortilla española — Peru; tacos — Andalusia; paella — Madrid",
        ],
        answerIndex: 2,
        hints: [
          "Think of Valencia's rice fields, Andalusia's hot summers and Peru's Pacific coast.",
          "Tacos are iconic in Mexico, not Valencia.",
        ],
        explanation:
          "**Paella** originates in Valencia, **gazpacho** in Andalusia (southern Spain), and **ceviche** (citrus-cured fish) is Peru's national dish.",
      },
      {
        id: "food-market-restaurant-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Spot irregular Simple Future stems in context",
        question: "Choose the correct Simple Future form of *poner* and *hacer*: *Mañana yo ______ la mesa y mi madre ______ una tortilla.*",
        options: [
          "poneré / hacerá",
          "pondré / hará",
          "puse / hizo",
          "pondré / hacerá",
        ],
        answerIndex: 1,
        hints: [
          "Both *poner* and *hacer* have irregular stems in the Simple Future.",
          "*Poner* → *pondr-* and *hacer* → *har-*.",
        ],
        explanation:
          "**Pondré** (*poner* → *pondr- + -é*) and **hará** (*hacer* → *har- + -á*) are the accurate irregular Simple Future forms. *Poneré* and *hacerá* wrongly use regular infinitive stems; *puse / hizo* are Preterite.",
      },
      {
        id: "food-market-restaurant-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Use soler + infinitive for habitual routines",
        question: "Which sentence accurately says 'We usually have dinner at nine o'clock'?",
        options: [
          "Solemos cenar a las nueve.",
          "Suelimos cenar a las nueve.",
          "Solemos cenamos a las nueve.",
          "Suelen cenar a las nueve.",
        ],
        answerIndex: 0,
        hints: [
          "*Soler* (*o → ue*) does NOT stem-change in *nosotros* (outside the boot!).",
          "Follow *soler* directly with an infinitive, never a second conjugated verb.",
        ],
        explanation:
          "**Solemos cenar a las nueve** keeps the unshifted stem *sol-* in *nosotros* and follows it with infinitive **cenar**. *Suelen* means 'they usually', and *solemos cenamos* double-conjugates.",
      },
      {
        id: "food-market-restaurant-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Read euro decimals spoken with con",
        question: "The baker says: *Son siete euros con cuarenta y cinco.* Which price appears on the till?",
        options: [
          "7,54 €",
          "7,45 €",
          "6,45 €",
          "7,15 €",
        ],
        answerIndex: 1,
        hints: [
          "Translate *siete* (7) and *cuarenta y cinco* (45).",
          "*Con* separates euros from cents.",
        ],
        explanation:
          "*Siete euros con cuarenta y cinco* = **7,45 €**. Watch the order of digits: *cuarenta y cinco* is 45, not 54 (*cincuenta y cuatro*).",
      },
      {
        id: "food-market-restaurant-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ordering-in-restaurant",
        strategy: "Interpret implied problems in a realistic restaurant review",
        question: "Read Carlos's 2-star review: *La comida estaba riquísima y el camarero fue muy amable, pero esperamos cuarenta minutos por el primer plato y la cuenta tenía un error de diez euros.* Why did Carlos only give two stars?",
        options: [
          "The food tasted awful and the waiter was rude.",
          "He was allergic to the starter and left early.",
          "The dishes arrived cold and the glasses were dirty.",
          "The service was very slow and the bill was wrong.",
        ],
        answerIndex: 3,
        hints: [
          "Notice the word *pero* — everything before *pero* was positive!",
          "Translate *esperamos cuarenta minutos* and *la cuenta tenía un error*.",
        ],
        explanation:
          "Carlos praised both the delicious food (*riquísima*) and friendly waiter (*muy amable*), but complained about a **40-minute wait** and a **€10 mistake on the bill**.",
      },
      {
        id: "food-market-restaurant-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Combine three tenses cleanly in one sentence",
        question: "Which sentence correctly uses Present, Preterite AND Immediate Future in sequence?",
        options: [
          "Suelo comer pasta, ayer comí paella y mañana comeré tacos.",
          "Normalmente comí pasta, ayer como paella y mañana voy a comer tacos.",
          "Normalmente como pasta, ayer comí paella y mañana voy a comer tacos.",
          "Normalmente como pasta, ayer comía paella y mañana comeré tacos.",
        ],
        answerIndex: 2,
        hints: [
          "Check that each verb matches its time marker (*normalmente*, *ayer*, *mañana*).",
          "Distinguish Immediate Future (*voy a + infinitive*) from Simple Future (*comeré*).",
        ],
        explanation:
          "**Normalmente como pasta** (Present), **ayer comí paella** (Preterite) and **mañana voy a comer tacos** (Immediate Future) hits all three requested tenses accurately. *Comeré* is Simple Future, not Immediate Future.",
      },
      {
        id: "food-market-restaurant-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "food-opinions-mealtimes",
        strategy: "Distinguish general food categories from unspecified eating quantities",
        question: "Why does Spanish include *el* in *Me gusta **el** chocolate*, yet omit *el* in *Como chocolate*?",
        options: [
          "Opinions refer to the whole food category, whereas *como chocolate* means an unspecified amount.",
          "Opinions use masculine articles only, whereas *comer* drops articles only before sweet foods.",
          "*Gustar* requires an article before singular nouns, whereas *comer* requires one only before plurals.",
          "*El* is optional after *gustar* and only added when you give a reason with *porque*.",
        ],
        answerIndex: 0,
        hints: [
          "Think about the difference between talking about chocolate as a whole category versus eating some chocolate.",
          "Remember that Spanish requires *el/la/los/las* for general likes and dislikes.",
        ],
        explanation:
          "Expressing a general opinion (*Me gusta **el** chocolate*) treats chocolate as a whole category and requires the definite article, whereas *Como chocolate* refers to eating some unspecified quantity. Dropping *el* after *gustar* is a frequent exam error.",
      },
      {
        id: "food-market-restaurant-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-quantities",
        strategy: "Convert Spanish fractions and quantities into accurate euro totals",
        question: "At the market, bread costs €1.10 per loaf, tomatoes cost €3.20 per kilo, and milk costs €1.30 per litre. Ana buys *dos barras de pan*, *un cuarto de kilo de tomates* and *un litro de leche*. What is her exact total?",
        options: [
          "€3.20",
          "€5.10",
          "€4.90",
          "€4.30",
        ],
        answerIndex: 3,
        hints: [
          "Calculate each item separately: 2 loaves, ¼ kg of tomatoes (€3.20 ÷ 4) and 1 litre of milk.",
          "Add €2.20 + €0.80 + €1.30 carefully.",
        ],
        explanation:
          "Two loaves = 2 × €1.10 = €2.20; *un cuarto de kilo* (¼ kg) of tomatoes = €3.20 ÷ 4 = €0.80; *un litro* of milk = €1.30. Total = **€4.30**. Choosing €5.10 mistakes *un cuarto* (¼ kg) for *medio* (½ kg = €1.60), and €3.20 forgets to double the bread.",
      },
      {
        id: "food-market-restaurant-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Separate lookalike Spanish restaurant nouns accurately",
        question: "Which set correctly matches the three Spanish restaurant nouns *la carta*, *la cuenta* and *la propina*?",
        options: [
          "*la carta* = the bill; *la cuenta* = the menu; *la propina* = the starter",
          "*la carta* = the à la carte menu; *la cuenta* = the bill; *la propina* = the tip",
          "*la carta* = the tip; *la cuenta* = the set lunch; *la propina* = the bill",
          "*la carta* = the set menu; *la cuenta* = the tip; *la propina* = the waiter",
        ],
        answerIndex: 1,
        hints: [
          "Think of English 'à la carte' and the phrase *La cuenta, por favor* at the end of a meal.",
          "*La propina* is extra money you may leave for great service.",
        ],
        explanation:
          "**La carta** is the à la carte menu, **la cuenta** is the bill, and **la propina** is the tip. Students frequently mix up *la carta* and *la cuenta* because both start with *c-*.",
      },
      {
        id: "food-market-restaurant-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Extract accurate details from a short past-tense food diary",
        question: "Read Diego's travel note: *El mes pasado fuimos a Madrid y comimos churros con chocolate en una cafetería histórica. ¡Nos encantaron porque estaban crujientes y el chocolate era muy espeso!* Which statement is TRUE?",
        options: [
          "Diego and his companions loved the crisp churros and thick chocolate in Madrid.",
          "Diego disliked the churros in Madrid because the chocolate was too cold.",
          "Diego plans to visit Madrid next month to cook churros with his family.",
          "Diego went alone to Valencia last week and ordered savoury pastries.",
        ],
        answerIndex: 0,
        hints: [
          "Check the subject of *fuimos*, *comimos* and *nos encantaron* ('we' / 'to us').",
          "Translate *el mes pasado* ('last month') and *crujientes* ('crisp').",
        ],
        explanation:
          "*Fuimos* and *comimos* show Diego went with others last month to Madrid, and *nos encantaron* means they loved the crisp churros and thick (*espeso*) hot chocolate. Confusing *el mes pasado* with next month is a classic time-marker slip.",
      },
      {
        id: "food-market-restaurant-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Distinguish pedir (order/ask for) from preguntar (ask a question)",
        question: "Complete both Preterite gaps accurately (*yo* form): *Anoche ______ la paella al camarero y le ______ si llevaba mariscos.*",
        options: [
          "pregunté / pedí",
          "pidí / pregunté",
          "pedí / pregunté",
          "pedí / preguntué",
        ],
        answerIndex: 2,
        hints: [
          "Ordering a dish uses *pedir*, whereas asking a question ('whether it contained seafood') uses *preguntar*.",
          "Check that *pedir* does NOT stem-change in *yo* Preterite, and *preguntar* ends in *-tar*, not *-gar*.",
        ],
        explanation:
          "**Pedí** ('I ordered') pairs with ordering paella and **pregunté** ('I asked') introduces the question *si llevaba mariscos*. Swapping them (*pregunté / pedí*) confuses ordering with asking a question, while *pidí* wrongly stem-changes *pedir* in the *yo* Preterite.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4: Meal Verbs, Taste Nuances & Market Fluency
  // ===========================================================================
  {
    id: "food-market-restaurant-m4",
    title: "MCQ Paper 4 — Meal Verbs, Taste Nuances & Market Fluency",
    questions: [
      {
        id: "food-market-restaurant-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Match Spain's main midday meal to its typical time slot",
        question: "When is Spain's main midday hot meal (*el almuerzo / la comida*) typically eaten?",
        options: [
          "11:30 – 12:30",
          "14:00 – 15:00",
          "17:30 – 18:30",
          "20:30 – 21:30",
        ],
        answerIndex: 1,
        hints: [
          "Spanish lunch starts later than a typical British school lunch.",
          "Remember 17:30–18:30 is *la merienda* and 21:00–22:00 is *la cena*.",
        ],
        explanation:
          "In Spain, **el almuerzo / la comida** (the main midday meal) is typically eaten between **14:00 and 15:00**. Picking 11:30–12:30 transfers British lunch hours onto Spain.",
      },
      {
        id: "food-market-restaurant-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Use written accents to distinguish Spanish homographs",
        question: "Which sentence accurately says 'I always drink tea at breakfast'?",
        options: [
          "Siempre bebo te en el desayuno.",
          "Siempre bebo la té en el desayuno.",
          "Siempre bebo el te en el desayuno.",
          "Siempre bebo té en el desayuno.",
        ],
        answerIndex: 3,
        hints: [
          "Without a written accent, *te* is the object pronoun meaning 'you'!",
          "Drinking an unspecified amount of tea needs no definite article.",
        ],
        explanation:
          "**Té** carries a written accent to distinguish the drink ('tea') from the pronoun *te* ('you'), and *el té* is masculine. Writing *bebo te* omits the essential diacritical accent, while *la té* uses the wrong gender.",
      },
      {
        id: "food-market-restaurant-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Pair preferir with preposition a and definite articles",
        question: "Which sentence accurately translates 'I prefer fish to meat'?",
        options: [
          "Prefiero el pescado a la carne.",
          "Prefiero el pescado que la carne.",
          "Prefiero el pez a la carne.",
          "Prefiero el pescado de la carne.",
        ],
        answerIndex: 0,
        hints: [
          "In Spanish, *preferir* connects two nouns with the preposition *a*, not *que*.",
          "Keep both definite articles and choose the word for fish prepared as food.",
        ],
        explanation:
          "**Prefiero el pescado a la carne** uses **a** ('to') after *preferir*, keeps both articles, as usual for general food preferences, and picks **el pescado** (food). Writing *que* instead of *a* or *el pez* (living fish) are common traps.",
      },
      {
        id: "food-market-restaurant-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Restore the feminine article las when pluralising el agua",
        question: "You know 'the cold water' is *el agua fría*. How do you say 'the cold waters' in the plural?",
        options: [
          "los aguas fríos",
          "los aguas frías",
          "las aguas frías",
          "el aguas frías",
        ],
        answerIndex: 2,
        hints: [
          "Singular *agua* only borrows *el* to stop *la* and stressed *a-* colliding.",
          "Once *las* ends in *-s*, there is no vowel clash — so restore full feminine agreement!",
        ],
        explanation:
          "**Las aguas frías** restores feminine plural **las** because the *-s* separates the vowels, and *agua* has always been feminine. Writing *los aguas* wrongly assumes *agua* is masculine just because singular takes *el*.",
      },
      {
        id: "food-market-restaurant-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Check plural agreement with no me gustan nada",
        question: "Which sentence accurately says 'I don't like peppers at all because they are bitter'?",
        options: [
          "No me gustan nada los pimientos porque son amargos.",
          "No me gusta nada los pimientos porque son amargos.",
          "No me gustan nada pimientos porque son amargas.",
          "No me gustan nada las pimientos porque son amargos.",
        ],
        answerIndex: 0,
        hints: [
          "*Los pimientos* is masculine plural — check *gustar*, the article and the adjective.",
          "Remember *nada* stays directly after *gusta/gustan* to mean 'at all'.",
        ],
        explanation:
          "**No me gustan nada los pimientos porque son amargos** locks plural **gustan**, masculine plural **los**, and masculine plural **amargos** onto *pimientos*. Leaving *gusta* singular or dropping *los* loses accuracy marks.",
      },
      {
        id: "food-market-restaurant-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Recognise Peninsular Spanish vs Latin American food equivalents",
        question: "Which pair accurately shows the **Spain** word first and the **Latin America** equivalent second for 'orange juice' and 'potato'?",
        options: [
          "el jugo / el zumo · la papa / la patata",
          "el zumo / el té · la patata / la pasta",
          "el zumo / el jugo · la patata / la papa",
          "la leche / el zumo · la patata / la pera",
        ],
        answerIndex: 2,
        hints: [
          "Spain says *zumo de naranja* and *tortilla de patatas*.",
          "Latin American menus typically list *jugo* and *papa*.",
        ],
        explanation:
          "In Spain people say **el zumo** (juice) and **la patata** (potato), whereas across Latin America **el jugo** and **la papa** are standard. Reversing the order confuses which regional variety uses which term.",
      },
      {
        id: "food-market-restaurant-m4-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "food-opinions-mealtimes",
        strategy: "Keep the unshifted stem in nosotros for e→ie meal verbs",
        question: "Complete the sentence accurately: *Normalmente nosotros ______ un bocadillo de queso o fruta a las seis.*",
        options: [
          "meriendamos",
          "merendamos",
          "merendemos",
          "meriendan",
        ],
        answerIndex: 1,
        hints: [
          "*Merendar* (*e → ie*) is a boot verb — check whether *nosotros* is inside or outside the boot.",
          "Keep the Present indicative *-amos* ending for *-ar* verbs.",
        ],
        explanation:
          "**Merendamos** keeps the stem *merend-* because *nosotros* never takes the *e → ie* boot change. Writing *meriendamos* over-applies the stem change, and *merendemos* is the wrong mood/ending.",
      },
      {
        id: "food-market-restaurant-m4-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "market-quantities",
        strategy: "Match Spanish specialist food shops to their goods",
        question: "Where would you go in a Spanish town to buy a freshly baked birthday cake (*una tarta*) and sweet pastries?",
        options: [
          "a la carnicería",
          "a la pescadería",
          "a la frutería",
          "a la pastelería",
        ],
        answerIndex: 3,
        hints: [
          "Look for the shop linked to *pasteles* (cakes/pastries).",
          "Eliminate meat (*carne*), fish (*pescado*) and fruit (*fruta*).",
        ],
        explanation:
          "**La pastelería** is the cake shop or patisserie. *La carnicería* sells meat, *la pescadería* sells fish, and *la frutería* sells fruit and vegetables.",
      },
      {
        id: "food-market-restaurant-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "market-quantities",
        strategy: "Recognise authentic formal shopkeeper prompts",
        question: "When you step up to a Spanish market counter and the vendor smiles and says *¿Qué le pongo?*, what are they asking?",
        options: [
          "How much did you pay yesterday?",
          "Where did you put your shopping bag?",
          "What can I get you today?",
          "Do you prefer paying by card?",
        ],
        answerIndex: 2,
        hints: [
          "Connect *¿Qué le pongo?* with the customer's matching reply *Póngame...* ('Give me...').",
          "In market Spanish, *poner* means to serve or bag up an item for a customer.",
        ],
        explanation:
          "**¿Qué le pongo?** literally asks 'What shall I put/bag up for you?' — the natural Spanish equivalent of **'What can I get you?'**. Translating *poner* literally as 'Where did you put...' misses the market idiom.",
      },
      {
        id: "food-market-restaurant-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Combine exact container genders with the zero-article rule",
        question: "How do you accurately ask for 'a piece of cheese and a litre of milk' at a Spanish market?",
        options: [
          "Quisiera un trozo de queso y un litro de leche.",
          "Quisiera una trozo de queso y un litro de la leche.",
          "Quisiera un trozo del queso y una litro de leche.",
          "Quisiera un trozo queso y un litro de leche.",
        ],
        answerIndex: 0,
        hints: [
          "Both *trozo* (piece/slice) and *litro* (litre) are masculine nouns.",
          "Keep *de* + bare food noun with no *el* or *la* after *de*.",
        ],
        explanation:
          "**Quisiera un trozo de queso y un litro de leche** matches masculine *un* to both *trozo* and *litro* and keeps *de* + bare noun. Adding *la* (*de la leche*) or dropping *de* (*trozo queso*) breaks the quantity formula.",
      },
      {
        id: "food-market-restaurant-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Pluralise Spanish measure nouns while keeping mandatory de",
        question: "A recipe needs 24 eggs. Which market order asks for the exact right amount accurately?",
        options: [
          "Póngame dos docenas huevos.",
          "Póngame dos docena de huevos.",
          "Póngame dos docenas de los huevos.",
          "Póngame dos docenas de huevos.",
        ],
        answerIndex: 3,
        hints: [
          "One dozen (*una docena*) = 12 eggs, so 24 eggs = two dozens (*dos docenas*).",
          "Keep *de* and omit *los* after *de*.",
        ],
        explanation:
          "**Póngame dos docenas de huevos** pluralises *docenas* (2 × 12 = 24), keeps compulsory **de**, and drops *los*. Writing *dos docenas huevos* drops *de* through English interference, and *de los huevos* breaks the zero-article rule.",
      },
      {
        id: "food-market-restaurant-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Convert euro prices accurately using con and exact tens",
        question: "The till at *la frutería* displays **5,60 €**. How does the shopkeeper say this total naturally?",
        options: [
          "Son cinco euros con setenta.",
          "Son cinco euros con sesenta.",
          "Es cinco euros con sesenta.",
          "Son quince euros con sesenta.",
        ],
        answerIndex: 1,
        hints: [
          "Use plural *Son* for amounts greater than one euro, plus *con* for the cents.",
          "Carefully separate *sesenta* (60) from *setenta* (70).",
        ],
        explanation:
          "€5.60 is spoken as **Son cinco euros con sesenta**. Confusing *sesenta* (60) with *setenta* (70) is a classic listening trap, and using singular *Es* clashes with plural *cinco euros*.",
      },
      {
        id: "food-market-restaurant-m4-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-quantities",
        strategy: "Calculate multi-item market costs from Spanish weights",
        question: "At a covered market, cheese costs €16.00 per kilo and olives cost €8.00 per kilo. Pablo asks: *Póngame doscientos gramos de queso y un cuarto de kilo de aceitunas.* How much does he pay?",
        options: [
          "€5.20",
          "€7.20",
          "€6.00",
          "€4.80",
        ],
        answerIndex: 0,
        hints: [
          "200 grams is one-fifth (0.2) of a kilo: €16.00 ÷ 5 = €3.20.",
          "*Un cuarto de kilo* is one-quarter (0.25) of a kilo: €8.00 ÷ 4 = €2.00.",
        ],
        explanation:
          "200 g of cheese = €16.00 × 0.2 = €3.20; ¼ kg of olives = €8.00 ÷ 4 = €2.00. Total = **€5.20**. Getting €7.20 mistakes *un cuarto de kilo* (¼ kg) for *medio kilo* (½ kg = €4.00).",
      },
      {
        id: "food-market-restaurant-m4-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ordering-in-restaurant",
        strategy: "Use de segundo plato and para mí accurately",
        question: "How do you say 'For the main course, I'll have the roast chicken with potatoes' using *para mí*?",
        options: [
          "En segundo plato, para mí el pollo asado con patatas.",
          "De primer plato, para mí el pollo asado con patatas.",
          "De segundo plato, para yo el pollo asado con patatas.",
          "De segundo plato, para mí el pollo asado con patatas.",
        ],
        answerIndex: 3,
        hints: [
          "All three courses take *de* (*de segundo plato* = main course).",
          "After the preposition *para*, use the pronoun *mí* (with an accent), not *yo*.",
        ],
        explanation:
          "**De segundo plato, para mí el pollo asado con patatas** uses **de** for the main course and accented **mí** after *para*. Writing *en segundo plato* uses the wrong preposition, and *para yo* uses the wrong pronoun form.",
      },
      {
        id: "food-market-restaurant-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "State veganism and dairy allergy without English article errors",
        question: "Sofía wants to inform her waitress that she is vegan and allergic to dairy products. Which sentence is completely accurate?",
        options: [
          "Soy una vegana y tengo alergia a los lácteos.",
          "Soy vegano y tengo alergia a los lácteos.",
          "Soy vegana y tengo alergia a los lácteos.",
          "Estoy vegana y soy alergia a los lácteos.",
        ],
        answerIndex: 2,
        hints: [
          "Omit *un/una* after *ser* with dietary identities, and match feminine gender for Sofía.",
          "Allergies always use *tener alergia a* + definite article.",
        ],
        explanation:
          "**Soy vegana y tengo alergia a los lácteos** matches female speaker Sofía, drops *una* after *ser*, and uses *tener alergia a + los*. Writing *Soy una vegana* inserts an English-style indefinite article, and *Estoy vegana* picks the wrong verb.",
      },
      {
        id: "food-market-restaurant-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Apply ser vs estar to contrast inherent coldness with a complaint",
        question: "Compare *El helado **es** frío* with *La paella **está** fría*. Why do the two sentences use different verbs for 'is'?",
        options: [
          "*Es* is used for masculine foods, whereas *está* is used for feminine foods.",
          "*Es* describes ice cream's inherent cold nature, whereas *está* reports a problem right now.",
          "*Es* is informal Spanish for desserts, whereas *está* is formal Spanish for waiters.",
          "*Es* means the dish is freshly made, whereas *está* means it is sold out.",
        ],
        answerIndex: 1,
        hints: [
          "Ask yourself whether ice cream is supposed to be cold, and whether paella is supposed to be cold.",
          "Connect permanent characteristics (*ser*) versus temporary table emergencies (*estar*).",
        ],
        explanation:
          "Ice cream is inherently cold (**ser** → *es frío*), whereas hot paella arriving cold is an unexpected condition right now (**estar** → *está fría*). Swapping *ser* and *estar* makes a complaint sound as if the dish is meant to be cold.",
      },
      {
        id: "food-market-restaurant-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Combine plural faltar and feminine estar in one polite complaint",
        question: "How do you tell a waiter politely: 'Excuse me, three forks are missing and the table is dirty'?",
        options: [
          "Perdone, falta tres tenedores y la mesa está sucia.",
          "Perdone, faltan tres tenedores y la mesa es sucia.",
          "Perdone, faltan tres tenedores y la mesa está sucio.",
          "Perdone, faltan tres tenedores y la mesa está sucia.",
        ],
        answerIndex: 3,
        hints: [
          "Three forks are plural, so check whether *faltar* takes *-a* or *-an*.",
          "Dirtiness uses *estar* and must agree with feminine *la mesa*.",
        ],
        explanation:
          "**Perdone, faltan tres tenedores y la mesa está sucia** uses plural **faltan** for three missing forks and feminine **está sucia** for the table's current state. Writing *falta tres tenedores* forgets plural agreement, and *es sucia* wrongly uses *ser*.",
      },
      {
        id: "food-market-restaurant-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Connect iconic Spanish dishes to their region and ingredients",
        question: "Which famous Valencian dish is made with saffron rice cooked in a wide pan with chicken, rabbit or seafood?",
        options: [
          "la paella",
          "el gazpacho",
          "la tortilla española",
          "los churros",
        ],
        answerIndex: 0,
        hints: [
          "Think of Valencia's rice-growing region on Spain's Mediterranean coast.",
          "Its seafood version is called *paella de mariscos*.",
        ],
        explanation:
          "**La paella** originates in Valencia and combines saffron rice with chicken, rabbit or seafood (*paella de mariscos*). *El gazpacho* is chilled Andalusian soup, *la tortilla* is a potato omelette, and *los churros* are fried dough sticks.",
      },
      {
        id: "food-market-restaurant-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Switch cleanly between Preterite and Immediate Future",
        question: "Complete the sentence accurately (*yo* form): *Ayer ______ agua sin gas, pero mañana ______ zumo de naranja.*",
        options: [
          "bebo / voy a beber",
          "bebí / voy a beber",
          "bebí / voy beber",
          "bebió / voy a beber",
        ],
        answerIndex: 1,
        hints: [
          "*Ayer* triggers the *yo* Preterite of *-er* verb *beber* (remember the accent!).",
          "*Mañana* triggers the Immediate Future: *voy* + *a* + infinitive.",
        ],
        explanation:
          "**Bebí** (Preterite *yo* with accent) and **voy a beber** (Immediate Future with mandatory **a**) match *ayer* and *mañana*. Omitting *a* (*voy beber*) is a frequent slip, and *bebió* means 'he/she drank'.",
      },
      {
        id: "food-market-restaurant-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Combine irregular, sandal and -gar Preterite verbs in 3rd-person singular",
        question: "Complete Marta's story in the Preterite: *Ayer Marta ______ a un restaurante, ______ gazpacho y ______ la cuenta.*",
        options: [
          "fui / pidió / pagó",
          "fue / pedió / pagó",
          "fue / pidió / pagó",
          "fue / pidió / paguó",
        ],
        answerIndex: 2,
        hints: [
          "Match every verb to 3rd-person singular (*ella*): *ir → fue*.",
          "Remember *pedir* shifts *e → i* in *él/ella*, while *pagar* only adds *u* in *yo* (*pagué*), NOT in *él/ella*.",
        ],
        explanation:
          "**Fue** (*ir*), **pidió** (*pedir* sandal shift *e → i*) and **pagó** (regular 3rd-person *-ó* with no *u*) are all accurate for *ella*. *Pedió* misses the stem change, *paguó* wrongly keeps *u*, and *fui* means 'I went'.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5: Restaurant Role-Play, Allergies & Tense Shifts
  // ===========================================================================
  {
    id: "food-market-restaurant-m5",
    title: "MCQ Paper 5 — Restaurant Role-Play, Allergies & Tense Shifts",
    questions: [
      {
        id: "food-market-restaurant-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Apply Spanish plural accent rules to nouns ending in -ón",
        question: "The singular Spanish word for lemon is *el limón*. How do you spell 'the lemons' accurately in the plural?",
        options: [
          "los limónes",
          "las limones",
          "los limones",
          "los limons",
        ],
        answerIndex: 2,
        hints: [
          "Nouns ending in a consonant add *-es* in the plural.",
          "Once *-es* is added, the natural stress falls on the second-to-last syllable, so check whether the accent is still needed!",
        ],
        explanation:
          "**Los limones** adds *-es* and drops the written accent because the word now ends in *-s* and is naturally stressed on *-mo-*. Keeping the accent (*limónes*) is a common spelling error, and *limón* is masculine (*los*, not *las*).",
      },
      {
        id: "food-market-restaurant-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Decode everyday Spanish breakfast vocabulary",
        question: "Read this sentence: *Todos los días desayuno tostadas con mantequilla y mermelada.* What does this person eat for breakfast?",
        options: [
          "Toast with butter and jam",
          "Cereal with milk and honey",
          "Toast with olive oil and ham",
          "Yoghurt with butter and strawberries",
        ],
        answerIndex: 0,
        hints: [
          "Focus on the three food nouns: *tostadas*, *mantequilla* and *mermelada*.",
          "Notice *mermelada* is a near-cognate for 'marmalade / jam'.",
        ],
        explanation:
          "*Tostadas* = slices of toast, *mantequilla* = butter, and *mermelada* = jam. Mixing up *mantequilla* (butter) with *aceite de oliva* (olive oil) or *leche* (milk) changes the breakfast completely.",
      },
      {
        id: "food-market-restaurant-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Check grammatical gender on high-frequency consonant-ending food nouns",
        question: "A student labels four kitchen jars in Spanish: *el azúcar*, *el sal*, *el arroz* and *el yogur*. Which label uses the WRONG grammatical gender?",
        options: [
          "*el azúcar* — it should be *la azúcar*",
          "*el arroz* — it should be *la arroz*",
          "*el yogur* — it should be *la yogur*",
          "*el sal* — it should be *la sal*",
        ],
        answerIndex: 3,
        hints: [
          "Test each consonant-ending food noun carefully — one of these four is a famous feminine exception.",
          "Remember *el azúcar*, *el arroz* and *el yogur* are all masculine singular.",
        ],
        explanation:
          "Salt is feminine in Spanish (**la sal**), so *el sal* is the incorrect label. *El azúcar*, *el arroz* and *el yogur* are all masculine nouns — students often mislabel *la sal* as masculine because it ends in *-l*.",
      },
      {
        id: "food-market-restaurant-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Track gender and number across two contrasting clauses",
        question: "Complete all three gaps accurately: *Me gusta ______ ensalada porque es ______, pero odio ______ guisantes.*",
        options: [
          "el / sano / los",
          "la / sana / los",
          "la / sano / las",
          "la / sanas / los",
        ],
        answerIndex: 1,
        hints: [
          "Check the gender and number of *ensalada* (feminine singular) for the first two gaps.",
          "Remember *guisantes* (peas) is masculine plural and requires its definite article after *odio*.",
        ],
        explanation:
          "**La** ensalada is feminine singular, so the adjective is **sana**, and masculine plural *guisantes* takes **los**. Writing *sano* fails to agree with *ensalada*, and *las guisantes* gets the gender of peas wrong.",
      },
      {
        id: "food-market-restaurant-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "market-quantities",
        strategy: "Pair Spanish containers with accurate feminine articles",
        question: "How do you translate 'a box of cereal and a tin of tuna' into accurate Spanish?",
        options: [
          "un caja de cereales y una lata de atún",
          "una caja de los cereales y una lata del atún",
          "una barra de cereales y una botella de atún",
          "una caja de cereales y una lata de atún",
        ],
        answerIndex: 3,
        hints: [
          "Both *caja* (box) and *lata* (tin/can) are feminine nouns ending in *-a*.",
          "Apply the zero-article rule after *de*.",
        ],
        explanation:
          "**Una caja de cereales y una lata de atún** matches feminine *una* to both containers and omits articles after *de*. Writing *de los cereales / del atún* breaks the market zero-article rule, and *un caja* gets the gender wrong.",
      },
      {
        id: "food-market-restaurant-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Separate cuarto (quarter) from cuatro (four) in weight orders",
        question: "At *la frutería*, a customer asks for *un cuarto de kilo de uvas*. Exactly how many grams of grapes is that?",
        options: [
          "250 grams",
          "400 grams",
          "500 grams",
          "4,000 grams",
        ],
        answerIndex: 0,
        hints: [
          "Watch the letter order: *cuarto* = quarter (¼), NOT *cuatro* (4).",
          "Divide 1,000 grams (1 kg) by 4.",
        ],
        explanation:
          "**Un cuarto de kilo** is a quarter of 1,000 grams, which equals **250 grams**. Picking 4,000 grams (4 kg) confuses *cuarto* (quarter) with *cuatro* (four), and 500 grams is *medio kilo*.",
      },
      {
        id: "food-market-restaurant-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Follow the sequence of turns in a Spanish market dialogue",
        question: "Read the market exchange:\n- *Dependiente:* *Buenos días, ¿qué le pongo?*\n- *Cliente:* *Quisiera doscientos gramos de jamón serrano y una barra de pan.*\n- *Dependiente:* *¿Algo más?*\n- *Cliente:* *Sí, medio kilo de peras. ¿Cuánto es en total?*\n- *Dependiente:* *Son seis euros con ochenta.*\n\nWhich item did the customer add AFTER the shopkeeper asked *¿Algo más?*?",
        options: [
          "200 grams of cured ham",
          "One loaf of bread",
          "Half a kilo of pears",
          "A dozen fresh eggs",
        ],
        answerIndex: 2,
        hints: [
          "Locate the line *¿Algo más?* ('Anything else?') in the middle of the dialogue.",
          "Translate the food named right after *Sí,* on the next line.",
        ],
        explanation:
          "After *¿Algo más?*, the customer replies *Sí, medio kilo de peras* — adding **half a kilo of pears**. The ham and loaf of bread were already requested in the opening turn.",
      },
      {
        id: "food-market-restaurant-m5-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-quantities",
        strategy: "Decode compound weights like un kilo y medio accurately",
        question: "At the market, oranges cost €2.40 per kilo and bread costs €1.10 per loaf. Luis asks: *Póngame un kilo y medio de naranjas y una barra de pan.* What is his exact total?",
        options: [
          "€3.50",
          "€4.70",
          "€5.80",
          "€6.20",
        ],
        answerIndex: 1,
        hints: [
          "*Un kilo y medio* means 1.5 kilos (1 kg + ½ kg).",
          "Calculate €2.40 + €1.20 for the oranges, then add €1.10 for the loaf.",
        ],
        explanation:
          "1.5 kg of oranges = €2.40 + €1.20 = €3.60, plus 1 loaf of bread = €1.10 → **€4.70**. Choosing €3.50 forgets the *y medio* (extra half kilo = €1.20), and €5.80 wrongly charges for two loaves.",
      },
      {
        id: "food-market-restaurant-m5-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ordering-in-restaurant",
        strategy: "Use formal usted register when addressing restaurant staff",
        question: "You need to get your waitress's attention politely in a Spanish restaurant. Which opener uses the appropriate formal *usted* form?",
        options: [
          "Perdone, camarera...",
          "Perdona tú, camarera...",
          "Escucha, camarero...",
          "Lo siento mucho, cocina...",
        ],
        answerIndex: 0,
        hints: [
          "Waiters and shopkeepers are addressed formally with *usted* in Year 9 role-plays.",
          "Check the formal *usted* command of *perdonar* (*-ar* → *-e*).",
        ],
        explanation:
          "**Perdone, camarera...** uses the polite formal *usted* imperative (*perdone*) and matches feminine *camarera* for a waitress. *Perdona tú* is too informal for restaurant staff, and *Escucha* sounds brusque.",
      },
      {
        id: "food-market-restaurant-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Combine de postre with voy a tomar in restaurant orders",
        question: "Which sentence accurately translates 'For dessert, I am going to have flan'?",
        options: [
          "En postre, voy a tomar flan.",
          "De postre, voy tomar flan.",
          "De segundo plato, voy a tomar flan.",
          "De postre, voy a tomar flan.",
        ],
        answerIndex: 3,
        hints: [
          "Check the course preposition for dessert (*de*, not *en*).",
          "Remember Immediate Future requires *a* between *voy* and the infinitive *tomar*.",
        ],
        explanation:
          "**De postre, voy a tomar flan** uses **de** for the dessert course and includes mandatory **a** in *voy a tomar*. Writing *en postre* uses the wrong preposition, and *voy tomar* drops *a*.",
      },
      {
        id: "food-market-restaurant-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Match dietary restrictions and allergies to authentic Spanish dishes",
        question: "Before ordering, Clara tells the waiter: *Mi hermana es vegana y mi padre tiene alergia a los mariscos.* Which dish can BOTH her sister and her father safely share?",
        options: [
          "la paella de mariscos",
          "la ensalada de tomate y lechuga",
          "la tortilla española con cebolla",
          "el pollo asado con queso",
        ],
        answerIndex: 1,
        hints: [
          "Check what a vegan avoids: meat, fish, seafood, eggs and dairy products.",
          "Check what *la tortilla española* contains (eggs!) and what *paella de mariscos* contains (seafood!).",
        ],
        explanation:
          "**La ensalada de tomate y lechuga** is completely plant-based and seafood-free, so both a vegan (*vegana*) and someone allergic to shellfish (*mariscos*) can share it. Choosing *la tortilla española* forgets that Spanish omelette is made with eggs.",
      },
      {
        id: "food-market-restaurant-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Use estar with raw food and dirty glassware complaints",
        question: "Your roast chicken arrives undercooked and your water glass is dirty. Which polite complaint is completely accurate?",
        options: [
          "Perdone, el pollo es crudo y el vaso es sucio.",
          "Perdone, el pollo está cruda y el vaso está sucia.",
          "Perdone, el pollo está crudo y el vaso está sucio.",
          "Perdone, el pollo están crudo y el vaso está sucio.",
        ],
        answerIndex: 2,
        hints: [
          "Both complaints describe temporary states right now, so use *estar*.",
          "Both *el pollo* and *el vaso* are masculine singular nouns.",
        ],
        explanation:
          "**Perdone, el pollo está crudo y el vaso está sucio** pairs singular **está** with masculine adjectives **crudo** (raw) and **sucio** (dirty). Using *es crudo / es sucio* wrongly employs *ser* for a temporary complaint.",
      },
      {
        id: "food-market-restaurant-m5-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ordering-in-restaurant",
        strategy: "Audit a restaurant complaint for ser/estar and faltar agreement errors",
        question: "A student wrote: *Perdone, camarero, la ensalada está muy rica, pero las patatas son frías y falta dos servilletas.* Which two fixes make the complaint 100% accurate?",
        options: [
          "Change *está rica* → *es rica* and change *dos servilletas* → *dos servilletos*",
          "Change *Perdone* → *Perdona* and change *la ensalada* → *el ensalada*",
          "Change *son frías* → *son fríos* and change *falta* → *faltó*",
          "Change *son frías* → *están frías* and change *falta* → *faltan*",
        ],
        answerIndex: 3,
        hints: [
          "Notice *la ensalada está muy rica* is already natural Spanish ('tastes delicious').",
          "Inspect the verb before *frías* (complaint!) and the verb before plural *dos servilletas*.",
        ],
        explanation:
          "Cold chips are a temporary complaint requiring **están frías** (not *son frías*), and two missing napkins require plural **faltan** (not *falta*). Changing *está rica* to *es rica* would wrongly replace the natural taste idiom.",
      },
      {
        id: "food-market-restaurant-m5-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Recognise iconic Spanish café treats from descriptions",
        question: "Which famous Madrid treat consists of crisp fried dough ridges dipped in thick hot chocolate?",
        options: [
          "las croquetas",
          "los churros con chocolate",
          "el gazpacho",
          "el flan de vainilla",
        ],
        answerIndex: 1,
        hints: [
          "This sweet treat is traditionally eaten in Madrid cafés for breakfast or *la merienda*.",
          "*Las croquetas* are savoury béchamel bites, and *el gazpacho* is cold tomato soup.",
        ],
        explanation:
          "**Los churros con chocolate** are Madrid's signature crisp fried dough ridges served with thick hot chocolate. *Las croquetas* are savoury fried bites and *el flan* is caramel custard.",
      },
      {
        id: "food-market-restaurant-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Conjugate e→i stem-changer pedir in the Present tense",
        question: "Complete both Present-tense gaps of *pedir*: *Cuando vamos a un restaurante español, yo siempre ______ gazpacho y mi madre ______ pescado.*",
        options: [
          "pido / pide",
          "pedo / pede",
          "piedo / piede",
          "pedí / pidió",
        ],
        answerIndex: 0,
        hints: [
          "Look at the time marker *siempre* + *cuando vamos* — both gaps require the Present tense.",
          "*Pedir* is an *e → i* boot verb (NOT *e → ie*!).",
        ],
        explanation:
          "**Pido** (*yo*) and **pide** (*ella*) apply the Present **e → i** stem change accurately. Writing *piedo / piede* confuses *pedir* with *e → ie* verbs like *merendar*, while *pedí / pidió* are Preterite.",
      },
      {
        id: "food-market-restaurant-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Match singular past opinions with me encantó and fue",
        question: "Which sentence accurately translates 'I loved the paella because it was delicious'?",
        options: [
          "Me encantaron la paella porque fueron deliciosa.",
          "Me encanta la paella porque fue deliciosa.",
          "Me encantó la paella porque fue deliciosa.",
          "Me encantó la paella porque fue delicioso.",
        ],
        answerIndex: 2,
        hints: [
          "*La paella* is feminine singular — check every verb and adjective.",
          "Keep both clauses in the past tense (*me encantó* and *fue*).",
        ],
        explanation:
          "**Me encantó la paella porque fue deliciosa** matches feminine singular *la paella* across singular **encantó**, singular **fue**, and feminine **deliciosa**. Writing *me encanta* slips back into the Present tense, and *delicioso* misses feminine agreement.",
      },
      {
        id: "food-market-restaurant-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Form Immediate Future in nosotros with vamos a + infinitive",
        question: "Which sentence accurately translates 'Tonight we are going to cook tacos'?",
        options: [
          "Esta noche vamos a cocinar tacos.",
          "Esta noche vamos cocinar tacos.",
          "Esta noche vamos a cocinamos tacos.",
          "Esta noche fuimos a cocinar tacos.",
        ],
        answerIndex: 0,
        hints: [
          "Immediate Future follows the strict 3-part formula: *ir* (Present) + *a* + infinitive.",
          "Never conjugate the second verb after *vamos a*.",
        ],
        explanation:
          "**Esta noche vamos a cocinar tacos** includes mandatory **a** and keeps **cocinar** in the infinitive. Dropping *a* (*vamos cocinar*) or double-conjugating (*vamos a cocinamos*) are classic Immediate Future mistakes, while *fuimos* is past.",
      },
      {
        id: "food-market-restaurant-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Contrast Present boot stem and Preterite 3rd-person of almorzar",
        question: "Complete both gaps with *almorzar*: *Normalmente yo ______ a las dos, pero ayer mi abuelo ______ a las tres y media.*",
        options: [
          "almorzo / almorzó",
          "almuerzo / almuercó",
          "almuerzo / almorcó",
          "almuerzo / almorzó",
        ],
        answerIndex: 3,
        hints: [
          "Present *yo* (*normalmente*) takes the *o → ue* stem change.",
          "Preterite *él* (*ayer*) has NO *o → ue* stem change and keeps *z* before *-ó* (*z → c* only happens before *-é*!).",
        ],
        explanation:
          "**Almuerzo** (Present *o → ue*) and **almorzó** (Preterite *él*, unshifted stem and *z* preserved before *-ó*) are both exact. Writing *almorcó* over-applies the *-zar → -cé* rule to third person, and *almuercó* wrongly puts *ue* into the Preterite.",
      },
      {
        id: "food-market-restaurant-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Apply accented Simple Future endings for tú and ellos",
        question: "Complete both Simple Future gaps accurately: *El próximo mes tú ______ ceviche en Lima y tus padres ______ empanadas.*",
        options: [
          "probas / comeran",
          "probaras / comerán",
          "probarás / comerán",
          "probarás / comieron",
        ],
        answerIndex: 2,
        hints: [
          "Attach *-ás* (*tú*) and *-án* (*ellos*) directly to the full infinitives *probar* and *comer*.",
          "Remember EVERY Simple Future ending carries a written accent except *nosotros* (*-emos*)!",
        ],
        explanation:
          "**Probarás** (*tú*) and **comerán** (*ellos*) add accented Simple Future endings straight onto the full infinitives. Dropping the written accent (*probaras / comeran*) loses accuracy, and *comieron* is Preterite.",
      },
      {
        id: "food-market-restaurant-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Identify Preterite verbs inside a multi-tense Spanish paragraph",
        question: "Read this short blog post: *Normalmente ceno pescado con verduras en casa. El domingo pasado fui a casa de mi tía, donde probé gazpacho casero, y el mes que viene voy a prepararlo para mis amigos.* Which pair of verbs in the text is in the **Preterite**?",
        options: [
          "*ceno* and *probé*",
          "*fui* and *probé*",
          "*fui* and *voy a prepararlo*",
          "*ceno* and *voy a prepararlo*",
        ],
        answerIndex: 1,
        hints: [
          "Find the past time marker *El domingo pasado* ('last Sunday').",
          "Identify which verbs narrate completed actions on that Sunday, as opposed to routine (*normalmente*) or future (*el mes que viene*).",
        ],
        explanation:
          "**Fui** ('I went') and **probé** ('I tried') are the two Preterite verbs anchored to *el domingo pasado*. *Ceno* is Present tense (*normalmente*), and *voy a prepararlo* is Immediate Future (*el mes que viene*).",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6: Authentic Reading, Grammar Audits & Exam Mastery
  // ===========================================================================
  {
    id: "food-market-restaurant-m6",
    title: "MCQ Paper 6 — Authentic Reading, Grammar Audits & Exam Mastery",
    questions: [
      {
        id: "food-market-restaurant-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "food-opinions-mealtimes",
        strategy: "Understand the double meaning of la comida in Spain",
        question: "In Spain, what TWO meanings does the noun *la comida* carry?",
        options: [
          "Breakfast and the kitchen",
          "Afternoon snack and dessert",
          "Evening dinner and the bill",
          "Food in general and the main midday lunch",
        ],
        answerIndex: 3,
        hints: [
          "Look at the topic title (*La comida*) and Spain's 14:00–15:00 meal.",
          "*La cena* is dinner and *la merienda* is the afternoon snack.",
        ],
        explanation:
          "In Spain, **la comida** means both **food in general** and **the main midday lunch** (typically eaten around 14:00–15:00). Translating *la comida* as 'dinner' confuses Spain's main midday meal with *la cena*.",
      },
      {
        id: "food-market-restaurant-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Extract exact meal times from a short Spanish family routine",
        question: "Read about Alba's household: *En la familia de Alba, desayunan a las siete y media, comen a las dos y media, los niños meriendan a las seis y todos cenan a las nueve y media.* At what time do the children have their afternoon snack?",
        options: [
          "14:30",
          "18:00",
          "21:30",
          "07:30",
        ],
        answerIndex: 1,
        hints: [
          "Look for the verb meaning 'to have an afternoon snack' (*merendar* → *meriendan*).",
          "Match *a las seis* in the afternoon to 24-hour time.",
        ],
        explanation:
          "*Los niños meriendan a las seis* means the children have their afternoon snack at **18:00** (6:00 p.m.). Picking 14:30 matches *comen* (lunch), and 21:30 matches *cenan* (dinner).",
      },
      {
        id: "food-market-restaurant-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "food-opinions-mealtimes",
        strategy: "Separate 4-form (-o) adjectives from 2-form (-e) taste adjectives",
        question: "Which sentence has 100% accurate taste-adjective agreement?",
        options: [
          "Las naranjas son dulzas y las patatas son saladas.",
          "Las naranjas son dulces y las patatas son salados.",
          "Las naranjas son dulces y las patatas son saladas.",
          "Las naranjas son dulce y las patatas son saladas.",
        ],
        answerIndex: 2,
        hints: [
          "Adjectives ending in *-e* (*dulce, picante*) NEVER change to *-a*; they simply add *-s* in the plural.",
          "Adjectives ending in *-o* (*salado*) have four forms — match feminine plural *las patatas*.",
        ],
        explanation:
          "**Las naranjas son dulces y las patatas son saladas** correctly keeps *-e* adjective **dulces** and uses feminine plural **saladas** for *las patatas*. Writing *dulzas* invents a non-existent feminine ending, and *salados* ignores feminine *patatas*.",
      },
      {
        id: "food-market-restaurant-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "food-opinions-mealtimes",
        strategy: "Audit a food opinion paragraph for el pescado vs el pez",
        question: "Read this student's sentence carefully: *Me encantan los mariscos porque son sabrosos, pero odio las cebollas y no me gusta el pez frito.* Which single correction fixes the vocabulary error?",
        options: [
          "Replace *el pez* with *el pescado*, because *pez* means a living fish.",
          "Replace *los mariscos* with *las mariscos*, because seafood is feminine.",
          "Replace *me encantan* with *me encanta*, because *mariscos* is singular.",
          "Replace *odio las cebollas* with *odio cebollas*, because *odio* drops articles.",
        ],
        answerIndex: 0,
        hints: [
          "Check *me encantan los mariscos*, *odio las cebollas*, and the noun used for 'fried fish'.",
          "Remember Spanish uses different words for a fish swimming in water versus fish on a plate!",
        ],
        explanation:
          "Fish cooked to eat is **el pescado** (*el pescado frito*), whereas *el pez* is a living fish in water. Keeping *el pez frito* is a classic dictionary trap, while *los mariscos* and *las cebollas* are already accurate.",
      },
      {
        id: "food-market-restaurant-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "market-quantities",
        strategy: "Sequence specialist Spanish food shops from a shopping list",
        question: "Your shopping list says: (1) *una barra de pan*, (2) *un kilo de zanahorias*, (3) *medio kilo de pollo*. Which three specialist shops do you visit in that exact order?",
        options: [
          "la carnicería, la frutería, la panadería",
          "la panadería, la frutería, la carnicería",
          "la panadería, la pescadería, la carnicería",
          "la pastelería, la frutería, la pescadería",
        ],
        answerIndex: 1,
        hints: [
          "Match each item to its root word: *pan* (bread), *zanahorias* (vegetables/fruit shop), *pollo* (meat).",
          "Check the exact order: 1 → 2 → 3.",
        ],
        explanation:
          "Bread comes from **la panadería**, carrots from **la frutería**, and chicken from **la carnicería**. Choosing *la pescadería* for carrots or chicken mixes up the fishmonger's with the greengrocer's or butcher's.",
      },
      {
        id: "food-market-restaurant-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Apply container genders and zero-article rule to drinks",
        question: "How do you ask for 'a bottle of water and a can of soft drink' at a Spanish kiosk?",
        options: [
          "una botella del agua y una lata del refresco",
          "un botella de agua y un lata de refresco",
          "una botella de el agua y una lata de refresco",
          "una botella de agua y una lata de refresco",
        ],
        answerIndex: 3,
        hints: [
          "Both *botella* and *lata* are feminine (*una*).",
          "Keep *de* + bare noun — never insert *el* or *del* after *de* in containers!",
        ],
        explanation:
          "**Una botella de agua y una lata de refresco** matches feminine *una* to both containers and follows the zero-article rule (*de agua*, *de refresco*). Writing *del agua* or *de el agua* breaks the quantity formula.",
      },
      {
        id: "food-market-restaurant-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "market-quantities",
        strategy: "Decode spoken euro prices with con and calculate change",
        question: "The market stallholder says: *Son doce euros con noventa y cinco.* You pay with a €20 note. How much change should you receive?",
        options: [
          "€7.05",
          "€8.05",
          "€7.15",
          "€6.05",
        ],
        answerIndex: 0,
        hints: [
          "Convert *doce euros con noventa y cinco* into digits: €12.95.",
          "Count up from €12.95 to €13.00 (€0.05), then from €13.00 to €20.00 (€7.00).",
        ],
        explanation:
          "*Doce euros con noventa y cinco* is **€12.95**, and €20.00 − €12.95 = **€7.05**. Answering €8.05 subtracts 20 − 12 = 8 without accounting for the 95 cents carrying up to €13.00.",
      },
      {
        id: "food-market-restaurant-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-quantities",
        strategy: "Compare unit prices per kilo across two Spanish market stalls",
        question: "At the market, Stall A sells strawberries at *4,40 € / kg*. Stall B sells *un cuarto de kilo de fresas* for *1,25 €*. Which stall offers the cheaper price per kilo, and by how much?",
        options: [
          "Stall B is cheaper by €0.60 per kilo.",
          "Stall B is cheaper by €1.90 per kilo.",
          "Stall A is cheaper by €0.60 per kilo.",
          "Both stalls charge the exact same price per kilo.",
        ],
        answerIndex: 2,
        hints: [
          "Convert Stall B's price for *un cuarto de kilo* (¼ kg) into the price for 1 full kilo by multiplying by 4.",
          "Compare Stall A (€4.40/kg) with Stall B (4 × €1.25 = €5.00/kg).",
        ],
        explanation:
          "At Stall B, ¼ kg costs €1.25, so 1 full kilo costs 4 × €1.25 = €5.00. Therefore **Stall A (€4.40/kg) is cheaper by €0.60 per kilo**. Thinking Stall B is cheaper by €1.90 mistakes *un cuarto* (¼ kg) for *medio* (½ kg → €2.50/kg).",
      },
      {
        id: "food-market-restaurant-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "market-quantities",
        strategy: "Understand why Spanish omits the article after de in quantities",
        question: "Why does *Quisiera un litro de **la** leche* sound unnatural to a Spanish shopkeeper compared to *Quisiera un litro de leche*?",
        options: [
          "Because *leche* is a masculine noun that can never take the article *la*.",
          "Because *litro* is only used for water and oil, never for dairy drinks.",
          "Because Spanish bans definite articles anywhere after the verb *quisiera*.",
          "Because adding *la* implies milk from one specific container rather than milk as a substance.",
        ],
        answerIndex: 3,
        hints: [
          "Think about the difference between specifying a general substance ('a litre of milk') versus pointing to one specific jug ('from that milk over there').",
          "Remember *la leche* IS feminine, and *un litro de leche* is completely standard.",
        ],
        explanation:
          "In Spanish, *de* + bare noun names the **substance or contents** (*un litro de leche*), whereas inserting *la* (*de la leche*) sounds like 'a litre from that specific milk already mentioned'. *Leche* is feminine, so gender is not the reason.",
      },
      {
        id: "food-market-restaurant-m6-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ordering-in-restaurant",
        strategy: "Identify essential Spanish tableware nouns accurately",
        question: "The waiter sets your place with *un cuchillo, una cuchara y una servilleta*. Which main piece of cutlery is still missing?",
        options: [
          "el vaso",
          "el tenedor",
          "el plato",
          "la cuenta",
        ],
        answerIndex: 1,
        hints: [
          "Translate the three items already on the table: knife, spoon and napkin.",
          "Find the Spanish noun meaning 'fork'.",
        ],
        explanation:
          "*Un cuchillo* (knife), *una cuchara* (spoon) and *una servilleta* (napkin) are already there, so **el tenedor** (the fork) is missing. *El vaso* is a glass and *el plato* is a plate.",
      },
      {
        id: "food-market-restaurant-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Track multiple diners' courses in an authentic restaurant dialogue",
        question: "Read the restaurant dialogue:\n- *Camarero:* *¿Qué desean tomar?*\n- *Diego:* *De primer plato, ensalada mixta. De segundo, pescado a la plancha. Para beber, agua con gas.*\n- *Sofía:* *Para mí gazpacho de primero y tortilla sin cebolla de segundo. De postre compartiré un flan con Diego.*\n\nWhat do Diego and Sofía plan to share?",
        options: [
          "A flan for dessert",
          "A bottle of sparkling water",
          "A Spanish omelette without onion",
          "A mixed salad as a starter",
        ],
        answerIndex: 0,
        hints: [
          "Look for the Simple Future verb *compartiré* ('I will share') in Sofía's line.",
          "Check which course *de postre* refers to.",
        ],
        explanation:
          "Sofía says *De postre compartiré un flan con Diego* — meaning they will share **a flan for dessert**. Diego ordered the mixed salad and sparkling water for himself, and Sofía ordered the tortilla without onion as her own main course.",
      },
      {
        id: "food-market-restaurant-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ordering-in-restaurant",
        strategy: "Combine formal traer requests with estar complaints",
        question: "Complete the polite request accurately: *Perdone, camarero, ¿______ trae otro vaso? Este ______ sucio.*",
        options: [
          "te / está",
          "me / es",
          "me / está",
          "mi / está",
        ],
        answerIndex: 2,
        hints: [
          "You are asking the waiter to bring another glass 'to me' (*me*, not *te* or possessive *mi*).",
          "A dirty glass is a temporary state, so pick *estar*.",
        ],
        explanation:
          "**Me** ('to me') precedes formal *trae* ('will you bring'), and **está** describes the glass's dirty condition right now. Using *es* wrongly treats dirtiness as permanent, and *mi* means 'my', not 'to me'.",
      },
      {
        id: "food-market-restaurant-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ordering-in-restaurant",
        strategy: "Combine singular estar and plural faltar in one restaurant complaint",
        question: "Choose the accurate pair of verbs: *La sopa de verduras ______ fría y ______ dos cucharas en nuestra mesa.*",
        options: [
          "es / faltan",
          "está / faltan",
          "está / falta",
          "están / faltan",
        ],
        answerIndex: 1,
        hints: [
          "First gap: *la sopa* is singular and the cold temperature is a complaint (*estar*).",
          "Second gap: *dos cucharas* is plural, so *faltar* must agree in the plural.",
        ],
        explanation:
          "Singular **está** reports that the vegetable soup is cold right now, and plural **faltan** agrees with *dos cucharas*. Writing *es* wrongly uses *ser* for a temperature complaint, while *están* wrongly agrees with *verduras* instead of *la sopa*.",
      },
      {
        id: "food-market-restaurant-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ordering-in-restaurant",
        strategy: "Interpret conditions on a Spanish restaurant sign accurately",
        question: "A Spanish café window displays this sign: *Menú del día (lunes a viernes): 14,00 €. Los fines de semana solo servimos a la carta.* If Elena visits on Saturday afternoon, what applies?",
        options: [
          "She cannot order the €14 set lunch and must order from the à la carte menu.",
          "She gets the €14 set lunch plus free desserts because it is the weekend.",
          "The café is completely closed on Saturdays and Sundays.",
          "She pays €14 for starters only and drinks are included on weekends.",
        ],
        answerIndex: 0,
        hints: [
          "Translate *lunes a viernes* ('Monday to Friday') and *los fines de semana* ('at weekends').",
          "Translate *solo servimos a la carta* ('we only serve from the à la carte menu').",
        ],
        explanation:
          "*El menú del día* is a weekday set lunch (*lunes a viernes*), and at weekends (*los fines de semana*) the café only serves from *la carta*. Assuming the café is closed misreads *solo servimos a la carta*.",
      },
      {
        id: "food-market-restaurant-m6-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Match Latin American and Spanish dishes to their descriptions",
        question: "Which popular dish in Argentina, Chile and Spain consists of stuffed savoury pastries?",
        options: [
          "el ceviche",
          "los churros",
          "el gazpacho",
          "las empanadas",
        ],
        answerIndex: 3,
        hints: [
          "Think of folded pastry parcels baked or fried with meat, cheese or vegetable fillings.",
          "*El ceviche* is Peruvian citrus-cured fish, and *los churros* are sweet fried dough sticks.",
        ],
        explanation:
          "**Las empanadas** are stuffed savoury pastries beloved in Argentina, Chile and Spain. *El ceviche* is citrus-cured fish from Peru, *el gazpacho* is chilled Andalusian soup, and *los churros* are sweet fried dough.",
      },
      {
        id: "food-market-restaurant-m6-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Track irregular verb ir across all four Year 9 tenses",
        question: "Which row lists the *yo* forms of **ir** accurately in order: **Present · Preterite · Immediate Future · Simple Future**?",
        options: [
          "voy · fui · voy ir · iré",
          "voy · fue · voy a ir · iré",
          "voy · fui · voy a ir · iré",
          "fui · voy · voy a ir · ire",
        ],
        answerIndex: 2,
        hints: [
          "Check *yo* Preterite (*fui*, NOT *fue*) and Immediate Future (must include *a*!).",
          "Check the written accent on *yo* Simple Future (*iré*).",
        ],
        explanation:
          "**Voy · fui · voy a ir · iré** gives all four *yo* forms accurately. *Voy ir* omits the mandatory *a*, *fue* is 3rd-person ('he/she went'), and *ire* misses the essential final accent.",
      },
      {
        id: "food-market-restaurant-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Combine regular -er and sandal -ir verbs in 3rd-person plural Preterite",
        question: "Which sentence accurately translates 'Last night they drank orange juice and ordered croquettes'?",
        options: [
          "Anoche bebieron zumo de naranja y pedieron croquetas.",
          "Anoche bebieron zumo de naranja y pidieron croquetas.",
          "Anoche bebió zumo de naranja y pidió croquetas.",
          "Anoche bebimos zumo de naranja y pidimos croquetas.",
        ],
        answerIndex: 1,
        hints: [
          "Check the subject 'they' (*ellos/ellas* → *-ieron*).",
          "Remember *pedir* shifts *e → i* in 3rd-person plural Preterite!",
        ],
        explanation:
          "**Anoche bebieron zumo de naranja y pidieron croquetas** uses *ellos* Preterite endings and applies the *e → i* sandal change in **pidieron**. Writing *pedieron* misses that stem change, and *bebió / pidió* means 'he/she'.",
      },
      {
        id: "food-market-restaurant-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Form nosotros Simple Future without adding an accent on -emos",
        question: "Which sentence accurately translates 'Next year we will go to Peru and we will order ceviche'?",
        options: [
          "El año que viene irémos a Perú y pedirémos ceviche.",
          "El año que viene vamos a Perú y pedimos ceviche.",
          "El año que viene fuimos a Perú y pedimos ceviche.",
          "El año que viene iremos a Perú y pediremos ceviche.",
        ],
        answerIndex: 3,
        hints: [
          "Attach *-emos* directly to the infinitives *ir* and *pedir*.",
          "Remember *nosotros* is the ONE person in Simple Future that carries NO written accent!",
        ],
        explanation:
          "**El año que viene iremos a Perú y pediremos ceviche** forms Simple Future *nosotros* with unaccented **-emos**. Adding accents (*irémos / pedirémos*) is a classic trap, and *fuimos* is past tense.",
      },
      {
        id: "food-market-restaurant-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Audit a 4-tense paragraph for -zar Preterite spelling errors",
        question: "Read this 4-tense exam paragraph: *Normalmente desayuno cereales. Ayer almorzé con mis amigos, mañana voy a cocinar paella y el año que viene probaré tacos en México.* Which ONE verb contains a spelling mistake?",
        options: [
          "*almorzé* — it must be spelt *almorcé* (*-zar → -cé* in *yo* Preterite)",
          "*probaré* — it must be spelt *pruebaré* (*o → ue* in Simple Future)",
          "*desayuno* — it must be spelt *tengo desayuno* in Present tense",
          "*voy a cocinar* — it must drop *a* and be spelt *voy cocinar*",
        ],
        answerIndex: 0,
        hints: [
          "Check every verb against its spelling rule: Present *desayuno*, Preterite *-zar*, Immediate Future *voy a*, Simple Future *probaré*.",
          "In Spanish, *z* never appears directly before *-é* in verb endings!",
        ],
        explanation:
          "Verbs ending in *-zar* change **z → c** before *-é* in the *yo* Preterite, so *almorzé* must be **almorcé**. *Probaré* never stem-changes in Simple Future, *desayuno* is correct, and *voy a cocinar* requires *a*.",
      },
      {
        id: "food-market-restaurant-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hispanic-cuisine-tenses",
        strategy: "Synthesise balanced positive and negative details in a restaurant review",
        question: "Read this review of a Valencian restaurant: *Visitamos el restaurante el jueves y pedimos la paella tradicional. Aunque el servicio fue lento y faltaba una servilleta, el arroz estaba sabrosísimo y el precio fue razonable. Volveremos el mes próximo para probar el gazpacho.* Which statement best summarises the review?",
        options: [
          "The rice was undercooked and overpriced, so the diners refused to return.",
          "The service was fast and spotless, though they disliked the salty gazpacho.",
          "Despite slow service and a missing napkin, tasty paella and fair prices mean they will return.",
          "They visited last month for gazpacho and plan to buy ingredients at a market next Thursday.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the balancing connective *Aunque* ('Although') before the two drawbacks.",
          "Translate *sabrosísimo* ('super flavourful'), *razonable* ('fair/reasonable') and *volveremos* ('we will return').",
        ],
        explanation:
          "The diners mention two drawbacks (*servicio lento* and *faltaba una servilleta*), yet praise the delicious paella (*el arroz estaba sabrosísimo*) and fair price (*precio razonable*), concluding **volveremos** ('we will return'). Confusing *el mes próximo* with last month misreads the future plan.",
      },
    ],
  },
];
