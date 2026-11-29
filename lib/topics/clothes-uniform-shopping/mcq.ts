import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "clothes-uniform-shopping-m1",
    title: "MCQ Paper 1 — Clothes, Colours, Uniform & Demonstratives",
    questions: [
      {
        id: "clothes-uniform-shopping-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothes-colours-agreement",
        question: "How do you say **'a red T-shirt'** with accurate Spanish word order and agreement?",
        options: [
          "una camiseta roja",
          "una roja camiseta",
          "un camiseta rojo",
          "una camiseta rojo",
        ],
        answerIndex: 0,
        hints: [
          "In Spanish, colours follow the garment noun rather than coming before it.",
          "*La camiseta* is feminine singular, so adjust the ending of *rojo*.",
        ],
        explanation:
          "**Una camiseta roja** places the colour AFTER the noun and agrees *rojo → roja* with feminine singular *camiseta*.",
      },
      {
        id: "clothes-uniform-shopping-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothes-colours-agreement",
        question: "Which Spanish phrase accurately translates **'a black dress'**?",
        options: [
          "una vestido negra",
          "un vestido negro",
          "una vestida negra",
          "un vestido negra",
        ],
        answerIndex: 1,
        hints: [
          "Watch the classic Year 9 gender trap: *vestido* ends in *-o* and keeps masculine agreement!",
          "Match BOTH the article and the colour adjective to masculine singular.",
        ],
        explanation:
          "**Un vestido negro** is correct because **el vestido** is grammatically masculine even though dresses are usually worn by women.",
      },
      {
        id: "clothes-uniform-shopping-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothes-colours-agreement",
        question: "Choose the Spain-standard Spanish translation of **'blue jeans and white trainers'**.",
        options: [
          "unos vaqueros azul y unas zapatillas blanco",
          "unas vaqueras azules y unos zapatos blancos",
          "unos vaqueros azules y unas zapatillas blancas",
          "unos azules vaqueros y unas blancas zapatillas",
        ],
        answerIndex: 2,
        hints: [
          "Both garments are plural (*vaqueros* = m.pl., *zapatillas* = f.pl.), and colours sit AFTER each noun.",
          "*Azul* adds *-es* in the plural, while *blanco* changes to *-as* for feminine plural.",
        ],
        explanation:
          "**Unos vaqueros azules y unas zapatillas blancas** puts colours after the nouns and agrees *azul → azules* (m.pl.) and *blanco → blancas* (f.pl.).",
      },
      {
        id: "clothes-uniform-shopping-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "How do you say **'a striped cotton shirt'** accurately in Spanish?",
        options: [
          "una camisa rayada de algodona",
          "una de rayas camisa de algodón",
          "una camisa de rayo de algodón",
          "una camisa de rayas de algodón",
        ],
        answerIndex: 3,
        hints: [
          "Pattern and material phrases introduced by *de* sit AFTER the noun and NEVER change their ending.",
          "Remember plural *rayas* and the written accent on *algodón*.",
        ],
        explanation:
          "**Una camisa de rayas de algodón** uses the invariable pattern **de rayas** and material **de algodón** after the noun *camisa*.",
      },
      {
        id: "clothes-uniform-shopping-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "Which sentence uses the noun **la ropa** (*clothes*) with 100% accurate grammar?",
        options: [
          "La ropa de marca es muy cara.",
          "Las ropas de marca son muy caras.",
          "La ropa de marca son muy caras.",
          "El ropa de marca es muy caro.",
        ],
        answerIndex: 0,
        hints: [
          "Unlike English 'clothes', *la ropa* is ALWAYS singular in Spanish!",
          "Keep the article, verb and adjective feminine singular.",
        ],
        explanation:
          "**La ropa de marca es muy cara** treats **la ropa** as feminine singular (verb **es**, adjective **cara**).",
      },
      {
        id: "clothes-uniform-shopping-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-uniform-debate",
        question: "What does the uniform argument **'El uniforme ahorra tiempo por la mañana'** mean?",
        options: [
          "Uniform looks old-fashioned in winter.",
          "Uniform saves time in the morning.",
          "Uniform costs families too much money.",
          "Uniform stops pupils showing creativity.",
        ],
        answerIndex: 1,
        hints: [
          "Look at the verb *ahorrar* (to save) and *tiempo* (time).",
          "*Por la mañana* tells you when the benefit happens.",
        ],
        explanation:
          "**Ahorra tiempo por la mañana** means *'saves time in the morning'* because you do not need to decide what to wear.",
      },
      {
        id: "clothes-uniform-shopping-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Which sentence accurately states a school rule: **'It is forbidden to wear jewellery'**?",
        options: [
          "Es prohibido llevar joyas.",
          "Está prohibido llevo joyas.",
          "Está prohibido llevar joyas.",
          "Está prohibida llevar joyas.",
        ],
        answerIndex: 2,
        hints: [
          "Impersonal bans use **estar** (*está prohibido*, invariable masculine) + an **infinitive**.",
          "Never conjugate *llevar* straight after *está prohibido*.",
        ],
        explanation:
          "**Está prohibido llevar joyas** uses impersonal **está prohibido** followed directly by the infinitive **llevar**.",
      },
      {
        id: "clothes-uniform-shopping-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Choose the sentence that accurately agrees every adjective with **el uniforme**.",
        options: [
          "El uniforme escolar es práctica y incómoda.",
          "El uniforme escolar es cómoda pero aburrida.",
          "La uniforme escolar es práctico y elegante.",
          "El uniforme escolar es práctico pero incómodo.",
        ],
        answerIndex: 3,
        hints: [
          "*El uniforme* is masculine singular, so both adjectives must end in *-o* (or *-e*).",
          "Check the written accents on *práctico* and *incómodo*.",
        ],
        explanation:
          "**El uniforme escolar es práctico pero incómodo** keeps masculine singular **el**, **práctico** and **incómodo** throughout.",
      },
      {
        id: "clothes-uniform-shopping-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shopping-demonstratives",
        question: "Choose the correct demonstrative for **'this coat'** (*el abrigo*, near the speaker).",
        options: [
          "este abrigo",
          "esto abrigo",
          "ese abrigo",
          "esta abrigo",
        ],
        answerIndex: 0,
        hints: [
          "Near speaker ('this') keeps the letter *t*.",
          "Before a masculine singular noun, NEVER use neuter *esto* — use the *-e* ending!",
        ],
        explanation:
          "**Este abrigo** is correct: masculine singular near demonstrative is **este** (*esto* is a neuter pronoun and never precedes a noun).",
      },
      {
        id: "clothes-uniform-shopping-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "Pointing across the shop, how do you ask **'How much do those boots cost?'** (*las botas*)?",
        options: [
          "¿Cuánto cuesta esas botas?",
          "¿Cuánto cuestan esas botas?",
          "¿Cuánto cuestan estas botas?",
          "¿Cuánto cuestan esos botas?",
        ],
        answerIndex: 1,
        hints: [
          "'Those' (further away) drops the *t* and matches feminine plural *las botas*.",
          "Plural garments require plural *costar* (**cuestan**).",
        ],
        explanation:
          "**¿Cuánto cuestan esas botas?** uses feminine plural far demonstrative **esas** and plural **cuestan** to match *las botas*.",
      },
      {
        id: "clothes-uniform-shopping-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "A customer tries on jeans (*los vaqueros*) and says they fit well. Which sentence is right?",
        options: [
          "Estos vaqueros me queda muy bien.",
          "Estos vaqueros me quedo muy bien.",
          "Estos vaqueros me quedan muy bien.",
          "Estas vaqueros me quedan muy bien.",
        ],
        answerIndex: 2,
        hints: [
          "*Quedar* agrees with the garment just like *gustar*: plural garment → *-an*.",
          "*Los vaqueros* is masculine plural (*estos*).",
        ],
        explanation:
          "**Estos vaqueros me quedan muy bien** matches masculine plural **estos** and plural **quedan** to *los vaqueros*.",
      },
      {
        id: "clothes-uniform-shopping-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shopping-demonstratives",
        question: "A shop assistant asks **'¿Qué talla usa?'** What are they asking you?",
        options: [
          "What colour jacket you prefer.",
          "Whether you are paying by card.",
          "Where you bought your trainers.",
          "What clothes size you wear.",
        ],
        answerIndex: 3,
        hints: [
          "*La talla* is the standard Spanish noun for clothes sizing (S, M, L or 36, 38, 40).",
          "Notice *usa* is polite *usted* of *usar*.",
        ],
        explanation:
          "**¿Qué talla usa?** means *'What clothes size do you wear?'* (For shoes, Spanish asks *¿Qué número calza?*).",
      },
      {
        id: "clothes-uniform-shopping-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Choose the accurate Preterite sentence for **'Last Saturday I bought a green hoodie.'**",
        options: [
          "El sábado pasado compré una sudadera verde.",
          "El sábado pasado compro una sudadera verde.",
          "El sábado pasado compró una sudadera verde.",
          "El sábado pasado compraré una sudadera verde.",
        ],
        answerIndex: 0,
        hints: [
          "*El sábado pasado* requires *yo* Preterite of *comprar*.",
          "Watch the written accent: *-o* = Present *yo*, *-ó* = Preterite *él/ella*, *-é* = Preterite *yo*.",
        ],
        explanation:
          "**Compré** is the *yo* Preterite of *comprar* (accent on **é**). *Compro* is present, *compró* is *he/she bought*, and *compraré* is future.",
      },
      {
        id: "clothes-uniform-shopping-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Complete the Immediate Future sentence: **'Para la fiesta ___ un vestido azul.'** (*I am going to wear…*)",
        options: [
          "voy llevar",
          "voy a llevar",
          "fui a llevar",
          "voy a llevo",
        ],
        answerIndex: 1,
        hints: [
          "Immediate Future ALWAYS requires three pieces: *ir* (Present) + *a* + infinitive.",
          "Never drop *a* or conjugate the second verb.",
        ],
        explanation:
          "**Voy a llevar** is the exact Immediate Future formula (*voy + a + infinitive*).",
      },
      {
        id: "clothes-uniform-shopping-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "What does **'El vestido costó veinticinco euros — ¡fue una ganga!'** mean?",
        options: [
          "The suit cost twenty euros — it was too tight!",
          "The skirt costs twenty euros — it is on display!",
          "The dress cost twenty-five euros — it was a bargain!",
          "The dress will cost fifty euros — it is expensive!",
        ],
        answerIndex: 2,
        hints: [
          "Check the tense of *costó* and *fue* (Preterite) and the meaning of *una ganga*.",
          "*Veinticinco* = 25, *el vestido* = the dress.",
        ],
        explanation:
          "**Costó** (*cost*, Preterite), **veinticinco** (25) and **una ganga** (*a bargain*) give *'The dress cost twenty-five euros — it was a bargain!'*",
      },
      {
        id: "clothes-uniform-shopping-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothes-colours-agreement",
        question: "You are packing for a freezing ski trip. Which Spanish phrase means **'a woollen hat / beanie'** (rather than a baseball cap)?",
        options: [
          "una gorra de algodón",
          "una corbata de lana",
          "un cinturón de lana",
          "un gorro de lana",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish feminine *la gorra* (peaked cap) from masculine *el gorro* (beanie / woollen hat).",
          "Material phrase *de lana* means *woollen / made of wool*.",
        ],
        explanation:
          "**Un gorro de lana** means *a woollen hat / beanie*. A common student trap is picking *una gorra*, which is a baseball or peaked cap rather than a winter beanie.",
      },
      {
        id: "clothes-uniform-shopping-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "Which phrase accurately translates **'a plain purple sweatshirt'** (*la sudadera*)?",
        options: [
          "una sudadera morada lisa",
          "una sudadera morado liso",
          "una sudadera de lisa morada",
          "una morada sudadera lisa",
        ],
        answerIndex: 0,
        hints: [
          "Unlike *de rayas* or *de cuadros*, **liso/a** (*plain*) is a 4-form adjective and MUST agree with *la sudadera*.",
          "Place BOTH colour and style adjectives AFTER the garment noun.",
        ],
        explanation:
          "**Una sudadera morada lisa** agrees both 4-form adjectives (*morada*, *lisa*) with feminine singular *la sudadera*. A common trap is adding *de* (*de lisa*) or leaving *morado liso* masculine by treating *liso* like an invariable pattern.",
      },
      {
        id: "clothes-uniform-shopping-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "How do you say **'For PE we wear a tracksuit and trainers'** in Spain-standard Spanish?",
        options: [
          "Para educación física llevamos un chandal y zapatos.",
          "Para educación física llevo una chándal y zapatillas.",
          "Para educación física llevamos un chándal y zapatillas de deporte.",
          "Para educación física llevar un chándal y zapatillas de deporte.",
        ],
        answerIndex: 2,
        hints: [
          "Check the *nosotros* verb ending (*we wear* = *llevamos*) and the written accent on *chándal*.",
          "*El chándal* is masculine singular, and trainers in Spain are *zapatillas de deporte*.",
        ],
        explanation:
          "**Para educación física llevamos un chándal y zapatillas de deporte** conjugates *llevar* for *nosotros* (**llevamos**), keeps masculine **un chándal** with its accent on **á**, and uses Spain-standard **zapatillas de deporte**. Common traps are dropping the accent (*chandal*), using *zapatos* (*shoes*), or leaving *llevar* unconjugated.",
      },
      {
        id: "clothes-uniform-shopping-m1-q19",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shopping-demonstratives",
        question: "As you enter a clothes shop in Madrid, the assistant smiles and asks **'Buenos días, ¿en qué puedo ayudarle?'** What are they saying?",
        options: [
          "Good morning, where are the changing rooms?",
          "Good morning, would you like to pay by card?",
          "Good morning, do you have the original receipt?",
          "Good morning, how can I help you?",
        ],
        answerIndex: 3,
        hints: [
          "Look at the verb *ayudar* (*to help*) with polite *usted* pronoun *-le*.",
          "*¿En qué puedo…?* literally asks *'In what can I…?'*.",
        ],
        explanation:
          "**Buenos días, ¿en qué puedo ayudarle?** is the standard polite shop greeting meaning *'Good morning, how can I help you?'*. Students sometimes confuse *ayudarle* (*help you*) with checkout questions about receipts (*el recibo*) or paying by card (*pagar con tarjeta*).",
      },
      {
        id: "clothes-uniform-shopping-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Complete the habitual Present sentence: **'Cuando hace calor ___ unos pantalones cortos.'** (*I put on…*)",
        options: [
          "me pono",
          "me pongo",
          "me puse",
          "me pondré",
        ],
        answerIndex: 1,
        hints: [
          "*Cuando hace calor* signals a regular habit in the Present tense.",
          "*Ponerse* is a *yo-go* verb in the *yo* Present form!",
        ],
        explanation:
          "**Me pongo** is the *yo-go* Present form of *ponerse* matching the habit marker *cuando hace calor*. The classic trap is regularising it to fake *me pono* or confusing it with Preterite *me puse* or Simple Future *me pondré*.",
      },
    ],
  },
  {
    id: "clothes-uniform-shopping-m2",
    title: "MCQ Paper 2 — Agreement Traps, Shop Role-Play & Uniform Debate",
    questions: [
      {
        id: "clothes-uniform-shopping-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "Which phrase spells the plural of **marrón** (*brown*) with 100% accuracy?",
        options: [
          "unos zapatos marrón",
          "unos zapatos marrónes",
          "unos zapatos marronas",
          "unos zapatos marrones",
        ],
        answerIndex: 3,
        hints: [
          "*Marrón* belongs to the consonant-ending 2-form group (adds *-es* for plural).",
          "When *-es* is added, stress naturally lands on the second-to-last syllable, so the accent drops!",
        ],
        explanation:
          "**Unos zapatos marrones** is correct: the plural of *marrón* adds *-es* and DROPS the written accent.",
      },
      {
        id: "clothes-uniform-shopping-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "Select the accurate translation of **'a navy blue skirt and grey socks'**.",
        options: [
          "una falda azul marino y unos calcetines grises",
          "una falda azula marina y unos calcetines gris",
          "una falda azul marino y unas calcetines grisas",
          "una falda azul marinas y unos calcetines grises",
        ],
        answerIndex: 0,
        hints: [
          "Two-word colour shades (*azul marino*) stay completely invariable!",
          "*Los calcetines* is masculine plural, so *gris* becomes *grises*.",
        ],
        explanation:
          "**Una falda azul marino y unos calcetines grises** keeps compound **azul marino** invariable and agrees *gris → grises* with masculine plural *calcetines*.",
      },
      {
        id: "clothes-uniform-shopping-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "What is the correct Spanish plural of **el jersey** (*the jumper*)?",
        options: [
          "los jerseys",
          "los jerséis",
          "las jerséis",
          "los jerseyes",
        ],
        answerIndex: 1,
        hints: [
          "*Jersey* is a loanword whose final *-y* turns into *-is* with an accent on *é* in Spain!",
          "Keep the masculine plural article *los*.",
        ],
        explanation:
          "In Spain-standard Spanish, the official RAE plural of *el jersey* is **los jerséis**.",
      },
      {
        id: "clothes-uniform-shopping-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Which sentence applies BOTH the **y → e** rule and the **personal a** rule accurately?",
        options: [
          "El uniforme ahorra tiempo y iguala los alumnos.",
          "El uniforme ahorra tiempo e iguala los alumnos.",
          "El uniforme ahorra tiempo e iguala a los alumnos.",
          "El uniforme ahorra tiempo y iguala a los alumnos.",
        ],
        answerIndex: 2,
        hints: [
          "Before a word starting with the sound *i-* (*iguala*), *y* changes to *e*.",
          "Because *los alumnos* are people (direct object), insert the personal *a* after *iguala*.",
        ],
        explanation:
          "**El uniforme ahorra tiempo e iguala a los alumnos** smoothly changes *y → e* before *iguala* and includes the personal **a** before *los alumnos*.",
      },
      {
        id: "clothes-uniform-shopping-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Read Lucía’s opinion: *'Aunque el uniforme evita la presión de las marcas, estoy en contra porque no nos deja mostrar nuestro estilo personal.'* What is Lucía’s overall stance?",
        options: [
          "She strongly supports keeping school uniform.",
          "She only dislikes the school tie in winter.",
          "She wants more expensive designer uniforms.",
          "She is against uniform despite admitting one pro.",
        ],
        answerIndex: 3,
        hints: [
          "Spot the main clause after *Aunque…*: *estoy en contra porque…*.",
          "Notice she concedes one pro (*evita la presión de las marcas*) before stating her own verdict.",
        ],
        explanation:
          "Lucía acknowledges one advantage (*avoids brand pressure*) with *Aunque*, but concludes **estoy en contra** (*I am against it*) because it stops students showing personal style.",
      },
      {
        id: "clothes-uniform-shopping-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Which Spanish phrase translates **'I would like to wear my own clothes'**?",
        options: [
          "Me gustaría llevar mi propia ropa.",
          "Me gusta llevar mi propias ropas.",
          "Me gustaría llevo mi propia ropa.",
          "Me gustaría llevar mi propio ropa.",
        ],
        answerIndex: 0,
        hints: [
          "Follow *Me gustaría* directly with an infinitive (*llevar*).",
          "Remember *la ropa* is feminine singular → *mi propia ropa*.",
        ],
        explanation:
          "**Me gustaría llevar mi propia ropa** pairs *me gustaría* + infinitive **llevar** and feminine singular **propia ropa**.",
      },
      {
        id: "clothes-uniform-shopping-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "You hold up **a leather jacket** (*la chaqueta de cuero*) and ask **'Can I try it on?'** Choose the accurate question.",
        options: [
          "¿Puedo probármelo?",
          "¿Puedo probármela?",
          "¿Puedo probarla me?",
          "¿Puedo probármelas?",
        ],
        answerIndex: 1,
        hints: [
          "Match the direct object pronoun (*-lo / -la / -los / -las*) to feminine singular *la chaqueta*.",
          "Reflexive *me* always precedes direct object *la*, and the verb takes an accent on *á*.",
        ],
        explanation:
          "**¿Puedo probármela?** attaches reflexive **me** + feminine singular **la** (*la chaqueta*) to *probar* with the required accent on **á**.",
      },
      {
        id: "clothes-uniform-shopping-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "A shopper tries on a pair of shoes (*los zapatos*) and says **'They are too tight on me.'** Which sentence is right?",
        options: [
          "Me queda demasiado estrecho.",
          "Me quedan demasiado estrecha.",
          "Me quedan demasiado estrechos.",
          "Me quedan demasiados estrechos.",
        ],
        answerIndex: 2,
        hints: [
          "Match BOTH *quedar* (*quedan*) and *estrecho* (*estrechos*) to masculine plural *los zapatos*.",
          "Before an adjective, the adverb *demasiado* ('too') NEVER changes to plural!",
        ],
        explanation:
          "**Me quedan demasiado estrechos** agrees plural **quedan** and masculine plural **estrechos** with *los zapatos*, while adverb **demasiado** stays invariable.",
      },
      {
        id: "clothes-uniform-shopping-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "You decide to buy **a silk scarf** (*la bufanda de seda*). How do you say **'I’ll take it'**?",
        options: [
          "Me lo llevo.",
          "Me los llevo.",
          "Me las llevo.",
          "Me la llevo.",
        ],
        answerIndex: 3,
        hints: [
          "Check the gender and number of *la bufanda*.",
          "Replace *la bufanda* with the matching direct object pronoun before *llevo*.",
        ],
        explanation:
          "**Me la llevo** uses feminine singular direct object pronoun **la** to refer back to *la bufanda*.",
      },
      {
        id: "clothes-uniform-shopping-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "In a shoe shop, the assistant asks **'¿Qué número calza?'** What is the most logical reply?",
        options: [
          "Calzo el cuarenta, por favor.",
          "Llevo la talla mediana, gracias.",
          "Prefiero pagar en efectivo hoy.",
          "Los probadores están al fondo.",
        ],
        answerIndex: 0,
        hints: [
          "*Calzar* means to wear on your feet / take a shoe size.",
          "European shoe sizes are numbers such as 38, 39, 40, 41.",
        ],
        explanation:
          "**Calzo el cuarenta, por favor** (*I take a size 40*) directly answers *¿Qué número calza?* (shoe size).",
      },
      {
        id: "clothes-uniform-shopping-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Choose the accurate *yo* Preterite of **pagar** and **buscar**: *'Yesterday I looked for a coat and paid fifty euros.'*",
        options: [
          "Ayer buscé un abrigo y pagé cincuenta euros.",
          "Ayer busqué un abrigo y pagué cincuenta euros.",
          "Ayer busqué un abrigo y pagó cincuenta euros.",
          "Ayer buscó un abrigo y pagué cincuenta euros.",
        ],
        answerIndex: 1,
        hints: [
          "Both verbs undergo a *yo* Preterite spelling change: *-car → -qué* and *-gar → -gué*.",
          "Check that BOTH verbs are in the *yo* form (not *él/ella* *-ó*).",
        ],
        explanation:
          "**Busqué** (*-car → -qué*) and **pagué** (*-gar → -gué*) preserve the hard *k* and *g* sounds in the *yo* Preterite.",
      },
      {
        id: "clothes-uniform-shopping-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Complete the Preterite sentence with the irregular *yo* form of **ponerse**: *'Anoche ___ una camisa blanca.'*",
        options: [
          "me pongo",
          "me poní",
          "me puse",
          "me puso",
        ],
        answerIndex: 2,
        hints: [
          "*Ponerse* uses the irregular Preterite stem *pus-* with NO written accent.",
          "Match the ending to *yo* (*-e*, whereas *él/ella* ends in *-o*).",
        ],
        explanation:
          "**Me puse** is the *yo* Preterite of *ponerse* (irregular stem *pus-*, ending *-e*, NO accent). *Me puso* means *he/she put on me*.",
      },
      {
        id: "clothes-uniform-shopping-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Complete the Preterite sentence: **'Compré dos camisetas en las rebajas y solo ___ veinte euros.'** (*they only cost 20 euros*)",
        options: [
          "cuestan",
          "costó",
          "costé",
          "costaron",
        ],
        answerIndex: 3,
        hints: [
          "What is the subject of *costar*? *Dos camisetas* (plural!) in the past (*compré*).",
          "Choose the third-person plural Preterite of *costar*.",
        ],
        explanation:
          "**Costaron** is the third-person plural Preterite of *costar*, matching plural *dos camisetas*.",
      },
      {
        id: "clothes-uniform-shopping-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Choose the accurate **Simple Future** (*yo*) sentence for **'For the wedding I will put on a smart suit.'**",
        options: [
          "Para la boda me pondré un traje elegante.",
          "Para la boda me poneré un traje elegante.",
          "Para la boda me pondre un traje elegante.",
          "Para la boda me puse un traje elegante.",
        ],
        answerIndex: 0,
        hints: [
          "*Poner* has an irregular Simple Future stem: *pondr-*.",
          "Simple Future *yo* ALWAYS takes a written accent on *-é*.",
        ],
        explanation:
          "**Me pondré** uses the irregular Simple Future stem **pondr-** + accented **-é** (*me poneré* does not exist, and *me pondre* is missing the accent).",
      },
      {
        id: "clothes-uniform-shopping-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "Read the receipt note: *'Tiene treinta días para cambiar o devolver la ropa con el recibo original.'* What does this mean?",
        options: [
          "You get thirty percent off all coats today.",
          "You have thirty days to exchange or return items with the receipt.",
          "You must pay in cash during the winter sales.",
          "You cannot try on jackets in the changing rooms.",
        ],
        answerIndex: 1,
        hints: [
          "Check *cambiar* (exchange), *devolver* (return) and *el recibo* (receipt).",
          "*Treinta días* = 30 days (not 30% discount).",
        ],
        explanation:
          "*Cambiar* = exchange, *devolver* = return, and *con el recibo original* = with the original receipt within thirty days.",
      },
      {
        id: "clothes-uniform-shopping-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "Which pair of clothing nouns are BOTH **masculine singular** in Spain-standard Spanish?",
        options: [
          "la falda y el vestido",
          "la blusa y el pijama",
          "el pijama y el bañador",
          "la gorra y el cinturón",
        ],
        answerIndex: 2,
        hints: [
          "Watch out for nouns ending in *-a* that are actually masculine in Spanish (*el pijama*!).",
          "Check the definite article (*el* vs *la*) in front of both items in each pair.",
        ],
        explanation:
          "**El pijama y el bañador** are both masculine singular (*el pijama* is a Greek-origin *-ma* masculine noun and stays singular in Spain, unlike plural English *pyjamas*). Students often get tricked by *la falda* or *la blusa* paired with a masculine noun.",
      },
      {
        id: "clothes-uniform-shopping-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "What does **'Desde mi punto de vista, el uniforme fomenta la disciplina y el orgullo escolar'** mean?",
        options: [
          "In my opinion, uniform stops students from showing their style.",
          "On the other hand, uniform is too expensive for large families.",
          "Although uniform looks smart, it makes lessons feel very boring.",
          "From my point of view, uniform promotes discipline and school pride.",
        ],
        answerIndex: 3,
        hints: [
          "Decode the opener *Desde mi punto de vista* (*From my point of view*) and the verb *fomentar* (*to promote / foster*).",
          "*La disciplina* is a cognate and *el orgullo escolar* means *school pride*.",
        ],
        explanation:
          "**Desde mi punto de vista, el uniforme fomenta la disciplina y el orgullo escolar** means *'From my point of view, uniform promotes discipline and school pride.'* A common trap is confusing *fomenta* (*promotes*, a pro) with negative debate points like *no permite* or *es demasiado caro*.",
      },
      {
        id: "clothes-uniform-shopping-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "Pointing at a leather belt (*el cinturón*) across the counter, how do you ask **'How much does that belt cost?'**",
        options: [
          "¿Cuánto cuesta ese cinturón?",
          "¿Cuánto cuesta eso cinturón?",
          "¿Cuánto cuestan ese cinturón?",
          "¿Cuánto cuesta este cinturon?",
        ],
        answerIndex: 0,
        hints: [
          "'That' (further away, masc. sg.) drops the *t* and NEVER uses neuter *eso* before a noun!",
          "Keep *costar* singular (**cuesta**) and include the written accent on *cinturón*.",
        ],
        explanation:
          "**¿Cuánto cuesta ese cinturón?** pairs singular **cuesta** with masculine singular far demonstrative **ese** and the required accent on **cinturón**. Classic traps are writing neuter *eso* before a noun, using near *este* (and dropping the accent), or choosing plural *cuestan*.",
      },
      {
        id: "clothes-uniform-shopping-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "At the checkout (*la caja*), you only have bank notes and coins. How do you ask **'Can I pay in cash?'**",
        options: [
          "¿Puedo pagar con efectivo?",
          "¿Puedo pagar en tarjeta?",
          "¿Puedo pagar en efectivo?",
          "¿Puedo pagar por efectivo?",
        ],
        answerIndex: 2,
        hints: [
          "Spanish pairs **con** with card (*con tarjeta*) and a different preposition with cash (*___ efectivo*).",
          "Think of the literal English phrase *in cash*.",
        ],
        explanation:
          "**¿Puedo pagar en efectivo?** uses the exact Spanish preposition **en** (*in cash*), contrasted with **con tarjeta** (*by card*). Students frequently swap the prepositions and write *con efectivo* or *en tarjeta*.",
      },
      {
        id: "clothes-uniform-shopping-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Choose the accurate *yo* Preterite of **probarse**: **'Yesterday I tried on a pink blouse.'**",
        options: [
          "Ayer me pruebé una blusa rosa.",
          "Ayer me probé una blusa rosa.",
          "Ayer me pruebo una blusa rosa.",
          "Ayer me probó una blusa rosa.",
        ],
        answerIndex: 1,
        hints: [
          "*-ar* stem-changing verbs like *probarse* (*o → ue* in Present) do **NOT** stem-change in the Preterite!",
          "Match the Preterite ending to *yo* (**-é**, not *él/ella* **-ó**).",
        ],
        explanation:
          "**Ayer me probé una blusa rosa** keeps the regular stem *prob-* (no *o → ue* change in the Preterite!) + *yo* ending **-é**. Common traps are falsely importing the Present stem into fake *me pruebé* or slipping into *él/ella* *me probó*.",
      },
    ],
  },
  {
    id: "clothes-uniform-shopping-m3",
    title: "MCQ Paper 3 — Higher Reading, Pronouns & 4-Tense Mastery",
    questions: [
      {
        id: "clothes-uniform-shopping-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothes-colours-agreement",
        question: "Spot the ONLY outfit description with **zero** gender, number, word-order or accent errors.",
        options: [
          "Llevo un chandal gris, unas zapatillas blanco y una gorra negra.",
          "Llevo una chaqueta de cuero negro, unos vaqueros azul y un cinturon.",
          "Llevo un chándal azul marino, unas zapatillas blancas y una gorra verde.",
          "Llevo un vestido roja de lunares, una bufanda larga y unos zapatos marrónes.",
        ],
        answerIndex: 2,
        hints: [
          "Check EVERY sentence for sneaky flaws: accents (*chándal, cinturón, marrones*), gender (*vestido roja*), and plurals (*zapatillas blanco, vaqueros azul*).",
          "Verify whether *azul marino* stays invariable and *blancas / verde* agree accurately.",
        ],
        explanation:
          "**Llevo un chándal azul marino, unas zapatillas blancas y una gorra verde** is completely spotless. The others fail on *chandal/blanco*, *azul/cinturon*, and *roja/marrónes*.",
      },
      {
        id: "clothes-uniform-shopping-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothes-colours-agreement",
        question: "Why does **'una blusa de lunares verde oscuro'** keep **verde oscuro** unchanged even though *blusa* is feminine?",
        options: [
          "Because *blusa* is actually a masculine noun.",
          "Because *verde* only ever appears after plural nouns.",
          "Because Spanish colours never agree with any clothing nouns.",
          "Because compound two-word colours stay invariable in Spanish.",
        ],
        answerIndex: 3,
        hints: [
          "Compare *una blusa oscura* (single adjective: agrees!) with *una blusa verde oscuro* (two-word colour phrase).",
          "Think of *azul marino*, *verde claro* and *rojo oscuro*.",
        ],
        explanation:
          "In Spanish, **two-word compound colour expressions** (*verde oscuro, azul marino, rojo claro*) function as invariable colour phrases and do not change for gender or number.",
      },
      {
        id: "clothes-uniform-shopping-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-uniform-debate",
        question: "Read Mateo’s essay extract: *'Por un lado, el uniforme fomenta el sentido de pertenencia y reduce el acoso escolar. Sin embargo, en verano pasamos demasiado calor con la chaqueta y la corbata.'* Which summary is **MOST accurate**?",
        options: [
          "He praises community and anti-bullying benefits, yet finds it too hot in summer.",
          "He says uniform causes bullying and costs parents too much money every summer.",
          "He refuses to wear a school tie because he prefers fashionable designer hoodies.",
          "He argues that every Spanish state school should ban ties and blazers immediately.",
        ],
        answerIndex: 0,
        hints: [
          "Decode *fomenta el sentido de pertenencia* (fosters belonging), *reduce el acoso escolar* (reduces bullying) and *pasamos demasiado calor* (we get too hot).",
          "Check which summary faithfully matches BOTH sides Mateo wrote.",
        ],
        explanation:
          "Mateo highlights belonging and reduced bullying (*acoso escolar*), then contrasts them with *Sin embargo* because the blazer and tie are too hot (*demasiado calor*) in summer.",
      },
      {
        id: "clothes-uniform-shopping-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-uniform-debate",
        question: "Which sentence accurately translates **'The blazer is old-fashioned and the skirts are uncomfortable'**?",
        options: [
          "La chaqueta es pasado de moda y las faldas son incómodo.",
          "La chaqueta está pasada de moda y las faldas son incómodas.",
          "La chaqueta es pasados de moda y las faldas son incómodos.",
          "El chaqueta está pasada de moda y las faldas son incómodas.",
        ],
        answerIndex: 1,
        hints: [
          "*La chaqueta* is feminine singular (*pasada de moda*) and *las faldas* is feminine plural (*incómodas*).",
          "Check the written accent on *incómodas*.",
        ],
        explanation:
          "**La chaqueta está pasada de moda y las faldas son incómodas** agrees feminine singular **pasada** with *la chaqueta* and feminine plural **incómodas** with *las faldas*.",
      },
      {
        id: "clothes-uniform-shopping-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shopping-demonstratives",
        question: "Choose the sentence where **demonstrative, pronoun AND fit adjective** ALL agree accurately with *la falda*.",
        options: [
          "Este falda me queda demasiado largo, así que no me lo llevo.",
          "Esa falda me quedan demasiado larga, así que no me la llevo.",
          "Esta falda me queda demasiado larga, así que no me la llevo.",
          "Esta falda me queda demasiado largo, así que no me la llevo.",
        ],
        answerIndex: 2,
        hints: [
          "*La falda* is feminine singular: check *esta*, *queda*, *larga*, and *me la llevo*!",
          "Remember the fit adjective after *quedar* agrees with the garment (*falda → larga*).",
        ],
        explanation:
          "**Esta falda me queda demasiado larga, así que no me la llevo** matches feminine singular across **esta**, **queda**, **larga**, and **la**.",
      },
      {
        id: "clothes-uniform-shopping-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shopping-demonstratives",
        question: "Why is **'¿Te gusta esto jersey?'** wrong, while **'¿Qué es esto?'** is 100% right?",
        options: [
          "Because *esto* is only used in Spain for feminine plural items.",
          "Because *esto* is a verb form rather than a demonstrative word.",
          "Because *jersey* is feminine and therefore requires *esta*.",
          "Because *esto* is a neuter pronoun that never goes before a noun.",
        ],
        answerIndex: 3,
        hints: [
          "Ask whether there is a noun right after *esto* in *¿Qué es esto?* vs *esto jersey*.",
          "Before a masculine singular noun, Spanish always uses *este*, NEVER *esto*.",
        ],
        explanation:
          "**Esto** (*this thing/idea*) is a neuter pronoun used ONLY on its own without a noun (*¿Qué es esto?*). Before masculine singular *jersey*, you must use **este jersey**.",
      },
      {
        id: "clothes-uniform-shopping-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shopping-demonstratives",
        question: "You hold two pairs of trousers (*unos pantalones*) and ask **'Can I try them on?'** Choose the accurate Spanish.",
        options: [
          "¿Puedo probármelos?",
          "¿Puedo probármelas?",
          "¿Puedo probármelo?",
          "¿Puedo probarlosme?",
        ],
        answerIndex: 0,
        hints: [
          "*Unos pantalones* is masculine plural → direct object pronoun *-los*.",
          "Order of attached pronouns is ALWAYS reflexive (*me*) first, then direct object (*los*), with an accent on *á*.",
        ],
        explanation:
          "**¿Puedo probármelos?** places reflexive **me** before masculine plural **los** (*unos pantalones*) and marks the stress with **á**.",
      },
      {
        id: "clothes-uniform-shopping-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Which sequence lists **ponerse** (*yo*) in **Present → Preterite → Near Future → Simple Future** order?",
        options: [
          "me puse → me pongo → me pondré → voy a ponerme",
          "me pongo → me puse → voy a ponerme → me pondré",
          "me pongo → me poní → voy a ponerme → me poneré",
          "me pongo → me puso → voy a poner → me pondré",
        ],
        answerIndex: 1,
        hints: [
          "Check all four forms: *yo-go* Present, irregular *pus-* Preterite, *voy a + inf.*, and irregular *pondr-* Simple Future.",
          "Eliminate fake regularised forms like *poní* and *poneré*.",
        ],
        explanation:
          "**Me pongo** (Present) → **me puse** (Preterite) → **voy a ponerme** (Near Future) → **me pondré** (Simple Future) is the exact four-tense sequence.",
      },
      {
        id: "clothes-uniform-shopping-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Read the dialogue: *'El domingo me probé tres abrigos, pero ninguno me quedó bien, así que este sábado volveré al centro comercial y compraré una chaqueta.'* Which statement is **TRUE**?",
        options: [
          "The speaker bought three coats on Sunday.",
          "One coat fitted well so they paid by card.",
          "None of the coats fitted, so they will return on Saturday.",
          "They plan to return a faulty jacket they bought last week.",
        ],
        answerIndex: 2,
        hints: [
          "Translate *ninguno me quedó bien* (none fitted me well) and *volveré… y compraré…* (Simple Future).",
          "Check whether the speaker actually bought anything on Sunday.",
        ],
        explanation:
          "*Ninguno me quedó bien* means none of the three coats fitted well, so on Saturday they will go back (*volveré*) and buy a jacket (*compraré una chaqueta*).",
      },
      {
        id: "clothes-uniform-shopping-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Which sentence accurately uses **elegir** (*to choose*) in the *yo* Preterite and **costar** in the Preterite?",
        options: [
          "Ayer elijo una bufanda de lana que cuesta quince euros.",
          "Ayer elegió una bufanda de lana que costaron quince euros.",
          "Ayer eligí una bufanda de lana que costó quince euros.",
          "Ayer elegí una bufanda de lana que costó quince euros.",
        ],
        answerIndex: 3,
        hints: [
          "*Elegir* is a regular *-ir* verb in the *yo* Preterite (*elegí* — sandal change *e → i* ONLY happens in *él / ellos*: *eligió / eligieron*!).",
          "*Una bufanda* is singular → singular Preterite **costó**.",
        ],
        explanation:
          "**Ayer elegí una bufanda de lana que costó quince euros** uses regular *yo* Preterite **elegí** and singular **costó**.",
      },
      {
        id: "clothes-uniform-shopping-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "In *'En las rebajas de enero mi madre ___ unos zapatos de cuero y ___ con tarjeta'*, choose the accurate *ella* Preterite pair.",
        options: [
          "compró / pagó",
          "compré / pagué",
          "compró / pagué",
          "compro / pago",
        ],
        answerIndex: 0,
        hints: [
          "The subject is *mi madre* (*ella*), NOT *yo*!",
          "In *ella* Preterite, *-gar* does NOT change to *-gu-* because the ending starts with *-ó*, not *-é*!",
        ],
        explanation:
          "**Compró / pagó** are the *ella* Preterite forms for *mi madre*. Notice *pagó* needs NO *u* because *g* is already hard before *ó*!",
      },
      {
        id: "clothes-uniform-shopping-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "A customer says **'Esta camisa es demasiado ancha; ¿tiene una talla más pequeña?'** Why won’t they buy the shirt they tried on?",
        options: [
          "It is far too expensive for their budget.",
          "It is too baggy and they need a smaller size.",
          "It is too tight around the neck and sleeves.",
          "It is the wrong colour for their uniform.",
        ],
        answerIndex: 1,
        hints: [
          "Contrast *ancho/a* (wide/baggy) with *estrecho/a* (tight/narrow).",
          "*Una talla más pequeña* confirms the current shirt is too big.",
        ],
        explanation:
          "**Demasiado ancha** means *too baggy/wide*, which is why the customer asks for a smaller size (*una talla más pequeña*).",
      },
      {
        id: "clothes-uniform-shopping-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Choose the sentence that accurately uses **soler + infinitive** (habitual present) contrasted with **Simple Future**.",
        options: [
          "Normalmente solo llevar ropa cómoda, pero mañana llevaré un traje.",
          "Normalmente suelo llevo ropa cómoda, pero mañana llevaré un traje.",
          "Normalmente suelo llevar ropa cómoda, pero mañana llevaré un traje.",
          "Normalmente suelo llevar ropa cómoda, pero mañana llevé un traje.",
        ],
        answerIndex: 2,
        hints: [
          "*Soler* is an *o → ue* stem-changer (*suelo*) followed directly by an infinitive (*llevar*).",
          "*Mañana* requires the Simple Future (**llevaré**), not Preterite (*llevé*).",
        ],
        explanation:
          "**Normalmente suelo llevar ropa cómoda, pero mañana llevaré un traje** correctly uses *o → ue* **suelo** + infinitive **llevar** contrasted with Simple Future **llevaré**.",
      },
      {
        id: "clothes-uniform-shopping-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-uniform-debate",
        question: "Read the school notice: *'A partir del lunes, los alumnos de Year 9 podrán llevar pantalones cortos en lugar de pantalones largos por el calor.'* What has changed?",
        options: [
          "Year 9 pupils must buy a new winter coat by Monday.",
          "Year 9 pupils are banned from wearing shorts at school.",
          "Year 9 pupils will no longer wear any school uniform.",
          "Year 9 pupils will be allowed to wear shorts due to the heat.",
        ],
        answerIndex: 3,
        hints: [
          "Decode *podrán* (Simple Future of *poder*: will be able to), *en lugar de* (instead of) and *por el calor* (because of the heat).",
          "*Pantalones cortos* = shorts.",
        ],
        explanation:
          "*Podrán llevar pantalones cortos en lugar de pantalones largos por el calor* means pupils will be allowed to wear shorts instead of long trousers because of the heat.",
      },
      {
        id: "clothes-uniform-shopping-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Which sentence accurately translates **'Next weekend we will go shopping and I will buy those leather boots'**?",
        options: [
          "El próximo fin de semana iremos de compras y compraré esas botas de cuero.",
          "El próximo fin de semana fuimos de compras y compré esas botas de cuero.",
          "El próximo fin de semana iremos de compras y compraré esos botas de cuero.",
          "El próximo fin de semana irémos de compras y compraré esas botas de cuero.",
        ],
        answerIndex: 0,
        hints: [
          "In Simple Future, **nosotros (-emos)** is the ONLY ending with NO written accent (*iremos*, NOT *irémos*!).",
          "*Las botas* is feminine plural → far demonstrative **esas botas**.",
        ],
        explanation:
          "**Iremos** (no accent on *-emos*!), **compraré** (accent on *-é*) and feminine plural **esas botas de cuero** are 100% accurate.",
      },
      {
        id: "clothes-uniform-shopping-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothes-colours-agreement",
        question: "Which explanation accurately contrasts **llevar** and **vestirse** in Spanish?",
        options: [
          "*Llevar* only means to try clothes on in a shop, while *vestirse* means to pay at the till.",
          "*Llevar* means to wear specific clothes, while *vestirse* means to get dressed.",
          "*Vestirse* must always precede garments, while *llevar* only describes school uniform.",
          "Both verbs work identically before any garment and can freely swap in every sentence.",
        ],
        answerIndex: 1,
        hints: [
          "Check which verb translates *'I wear a blue shirt'* vs *'I get dressed at seven'*.",
          "Notice the reflexive pronoun *-se* on *vestirse* (doing an action to yourself).",
        ],
        explanation:
          "**Llevar** means *to wear* specific items (*llevo unos vaqueros*), whereas reflexive **vestirse** means *to get dressed* (*me visto rápido*). A frequent exam trap is using *vestir* directly before garments to translate English *'to wear'*.",
      },
      {
        id: "clothes-uniform-shopping-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-uniform-debate",
        question: "Which sentence accurately translates the top-band wish **'If I could change my uniform, I would wear a dark green hoodie'**?",
        options: [
          "Si puedo cambiar mi uniforme, llevaré una sudadera verde oscura.",
          "Si pudiera cambiar mi uniforme, llevo una sudadera verde oscuro.",
          "Si pudiera cambiar mi uniforme, llevaría una sudadera oscura verde.",
          "Si pudiera cambiar mi uniforme, llevaría una sudadera verde oscuro.",
        ],
        answerIndex: 3,
        hints: [
          "Pair the hypothetical *Si pudiera…* clause with conditional *llevaría* (*I would wear*).",
          "Keep the two-word shade **verde oscuro** completely invariable after *una sudadera*!",
        ],
        explanation:
          "**Si pudiera cambiar mi uniforme, llevaría una sudadera verde oscuro** combines conditional **llevaría** with invariable two-word colour **verde oscuro**. Common traps are over-agreeing to *verde oscura*, putting *oscura* before *verde*, or slipping into Present *llevo*.",
      },
      {
        id: "clothes-uniform-shopping-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shopping-demonstratives",
        question: "Read the boutique sign: *'Aquellas bufandas de seda tienen un descuento del veinte por ciento solo hoy.'* Which statement is **TRUE**?",
        options: [
          "These silk scarves near the checkout are twenty euros each all week.",
          "Those woollen scarves way over there cannot be exchanged today.",
          "Those silk scarves way over there have a 20% discount today only.",
          "Every silk scarf in the shopping centre is reduced by twenty euros.",
        ],
        answerIndex: 2,
        hints: [
          "Recall that *aquel / aquella / aquellos / aquellas* points to items *way over there*.",
          "Decode *de seda* (silk), *descuento del veinte por ciento* (20% discount), and *solo hoy* (today only).",
        ],
        explanation:
          "**Aquellas** = *those way over there*, **bufandas de seda** = *silk scarves*, **un descuento del veinte por ciento** = *a 20% discount*, and **solo hoy** = *today only*. A classic reading trap is confusing *veinte por ciento* (20%) with *veinte euros* (€20) or *seda* (silk) with *lana* (wool).",
      },
      {
        id: "clothes-uniform-shopping-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Read carefully: *'Mi hermano compró un abrigo de lana el mes pasado, pero yo nunca compro ropa cara.'* Who bought the wool coat?",
        options: [
          "The speaker bought it during the January sales.",
          "The speaker's brother bought it last month.",
          "Both the speaker and their brother bought coats.",
          "Nobody bought it because wool coats are too expensive.",
        ],
        answerIndex: 1,
        hints: [
          "Compare accented **compró** (Preterite *él/ella*) with unaccented **compro** (Present *yo*).",
          "Check the subject right in front of *compró* (*Mi hermano*).",
        ],
        explanation:
          "**Mi hermano compró** uses accented *-ó* (third-person singular Preterite: *he bought*), while **yo nunca compro** is unaccented Present (*I never buy*). Students often misread the written accent and think *compró* means *I buy* or *I bought*.",
      },
      {
        id: "clothes-uniform-shopping-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Choose the sentence that accurately uses **costar** in BOTH Preterite (past) and Simple Future (future) with plural items.",
        options: [
          "El año pasado unos vaqueros costaron treinta euros, pero el próximo año costarán más.",
          "El año pasado unos vaqueros cuestaron treinta euros, pero el próximo año costarán más.",
          "El año pasado unos vaqueros costó treinta euros, pero el próximo año costará más.",
          "El año pasado unos vaqueros costaron treinta euros, pero el próximo año costaran más.",
        ],
        answerIndex: 0,
        hints: [
          "*Costar* (*o → ue* in Present) has **NO** stem change in the Preterite or Simple Future!",
          "Match plural *unos vaqueros* with plural endings (**-aron** and accented **-arán**).",
        ],
        explanation:
          "**Costaron** (plural Preterite, no *o → ue* change) and **costarán** (plural Simple Future with accent on **á**) both agree with plural *unos vaqueros*. Common traps are inventing *cuestaron*, dropping the accent on *costarán*, or using singular *costó / costará*.",
      },
    ],
  },
  {
    id: "clothes-uniform-shopping-m4",
    title: "MCQ Paper 4 — Fabrics, Colour Shades, Uniform Rules & Shop Essentials",
    questions: [
      {
        id: "clothes-uniform-shopping-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothes-colours-agreement",
        question: "It is pouring with rain and freezing outside. Which Spain-standard phrase translates **'a yellow raincoat and black gloves'**?",
        options: [
          "una chubasquera amarilla y unas guantas negras",
          "un chubasquero amarillo y unos guantes negro",
          "un chubasquero amarillo y unos guantes negros",
          "un amarillo chubasquero y unos negros guantes",
        ],
        answerIndex: 2,
        hints: [
          "Both *el chubasquero* (raincoat) and *los guantes* (gloves) are masculine nouns.",
          "Place colour adjectives AFTER each noun and match singular vs plural.",
        ],
        explanation:
          "**Un chubasquero amarillo y unos guantes negros** keeps masculine singular *amarillo* and masculine plural *negros* after the nouns. Common traps are placing colours before the noun like English or forgetting plural *-s* on *negros*.",
      },
      {
        id: "clothes-uniform-shopping-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothes-colours-agreement",
        question: "Which phrase accurately translates **'an orange T-shirt and a pink shirt'**?",
        options: [
          "una camiseta naranja y una camisa rosa",
          "una camiseta naranjo y una camisa roso",
          "un camiseta naranja y un camisa rosa",
          "una naranja camiseta y una rosa camisa",
        ],
        answerIndex: 0,
        hints: [
          "*Naranja* and *rosa* stay invariable after feminine singular nouns (*una camiseta, una camisa*).",
          "Keep *la camiseta* (T-shirt) distinct from *la camisa* (shirt), both feminine.",
        ],
        explanation:
          "**Una camiseta naranja y una camisa rosa** places invariable **naranja** and **rosa** after feminine *camiseta* and *camisa*. Students sometimes alter them to fake *naranjo / roso* or put colours before the noun.",
      },
      {
        id: "clothes-uniform-shopping-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "How do you say **'a long-sleeved floral dress'** with accurate masculine agreement and invariable phrases?",
        options: [
          "una vestido de flor de manga largo",
          "un vestido de flores de manga largas",
          "un vestido de flora de manga larga",
          "un vestido de flores de manga larga",
        ],
        answerIndex: 3,
        hints: [
          "Remember the classic gender trap: **el vestido** is masculine (*un vestido*).",
          "Both *de flores* (*floral*) and *de manga larga* (*long-sleeved*) stay completely fixed!",
        ],
        explanation:
          "**Un vestido de flores de manga larga** matches masculine **un** to *el vestido* and freezes both **de flores** and **de manga larga** (*manga* is feminine, so *larga* stays feminine even for masculine *vestido*!). A common trap is changing *larga* to *largo* or using feminine *una vestido*.",
      },
      {
        id: "clothes-uniform-shopping-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "Which Spain-standard phrase translates **'sunglasses and blue flip-flops'**?",
        options: [
          "los gafas de sol y los chanclas azules",
          "las gafas de sol y las chanclas azules",
          "las gafas de sol y las chanclas azul",
          "las gafas de soles y las chanclas azulas",
        ],
        answerIndex: 1,
        hints: [
          "Both *las gafas de sol* and *las chanclas* are feminine plural!",
          "*Azul* belongs to the 2-form consonant group: plural is **azules** (never *azulas*).",
        ],
        explanation:
          "**Las gafas de sol y las chanclas azules** uses feminine plural articles for both items and agrees 2-form *azul → azules*. Common traps are writing fake *azulas*, leaving *azul* singular, or using masculine *los*.",
      },
      {
        id: "clothes-uniform-shopping-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "How do you translate **'a brown leather handbag'** accurately into Spanish?",
        options: [
          "un bolso marrón de cuero",
          "una bolso marrona de cuero",
          "un bolso marron de cueros",
          "un marrón bolso de cuero",
        ],
        answerIndex: 0,
        hints: [
          "*El bolso* (*handbag*) is masculine singular, and singular *marrón* KEEPS its written accent!",
          "Material phrase *de cuero* stays singular and invariable.",
        ],
        explanation:
          "**Un bolso marrón de cuero** uses masculine *un bolso*, keeps the written accent on singular **marrón**, and adds invariable **de cuero**. Students often drop the accent (*marron*) by confusing it with plural *marrones*, or pluralise *de cueros*.",
      },
      {
        id: "clothes-uniform-shopping-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-uniform-debate",
        question: "Which sentence accurately translates **'You have to wear black shoes at school'** using the impersonal obligation phrase **hay que**?",
        options: [
          "Hay que llevo zapatos negros en el colegio.",
          "Hay llevar zapatos negros en el colegio.",
          "Hay que llevar zapatos negros en el colegio.",
          "Hay que llevar negras zapatos en el colegio.",
        ],
        answerIndex: 2,
        hints: [
          "The fixed impersonal obligation structure is **hay que + infinitive**.",
          "Agree *negro* with masculine plural *zapatos* after the noun.",
        ],
        explanation:
          "**Hay que llevar zapatos negros en el colegio** follows **hay que** directly with infinitive **llevar** and places masculine plural **negros** after *zapatos*. Common traps are dropping *que* (*hay llevar*) or conjugating the second verb (*hay que llevo*).",
      },
      {
        id: "clothes-uniform-shopping-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Read the school handbook line: *'En este instituto está prohibido llevar maquillaje o vaqueros.'* What is banned?",
        options: [
          "Tracksuits and school blazers.",
          "Make-up and jeans.",
          "Jewellery and woollen hats.",
          "Trainers and checked ties.",
        ],
        answerIndex: 1,
        hints: [
          "Decode the two nouns after *llevar*: *maquillaje* and *vaqueros*.",
          "Remember *los vaqueros* is Spain-standard Spanish for a popular casual trouser.",
        ],
        explanation:
          "**Maquillaje** means *make-up* and **vaqueros** means *jeans*, so the rule forbids wearing make-up or jeans. Students sometimes confuse *maquillaje* with *joyas* (*jewellery*) or *vaqueros* with *chándal* (*tracksuit*).",
      },
      {
        id: "clothes-uniform-shopping-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Which opinion applies the **y → e** conjunction rule and masculine agreement accurately?",
        options: [
          "El uniforme escolar es elegante y incómodo.",
          "El uniforme escolar es elegante y incomodo.",
          "El uniforme escolar es eleganta e incómoda.",
          "El uniforme escolar es elegante e incómodo.",
        ],
        answerIndex: 3,
        hints: [
          "Before a word beginning with the *i-* sound (*incómodo*), *y* changes to **e**!",
          "Keep masculine singular agreement on *el uniforme* and the accent on *incómodo*.",
        ],
        explanation:
          "**El uniforme escolar es elegante e incómodo** smoothly switches *y → e* before *incómodo*, keeps 2-form **elegante** and masculine **incómodo** with its accent. A common exam mistake is leaving *y incómodo* or over-agreeing *elegante* to fake *eleganta*.",
      },
      {
        id: "clothes-uniform-shopping-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "What advantage of school uniform is expressed by **'Da una buena imagen del colegio'**?",
        options: [
          "It helps families save money on designer brands.",
          "It lets every pupil express their personal style.",
          "It gives a smart, positive image of the school.",
          "It stops pupils feeling too hot in summer lessons.",
        ],
        answerIndex: 2,
        hints: [
          "*Da* comes from *dar* (*to give*), and *una buena imagen* is a near-cognate.",
          "*Del colegio* = *of the school*.",
        ],
        explanation:
          "**Da una buena imagen del colegio** means *'It gives a good/smart image of the school.'* Students sometimes confuse *da una buena imagen* with *ahorra tiempo* (*saves time*) or *evita la presión de las marcas* (*avoids brand pressure*).",
      },
      {
        id: "clothes-uniform-shopping-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Choose the accurate translation of **'However, school uniform is impractical in summer.'**",
        options: [
          "No obstante, el uniforme escolar es poco práctico en verano.",
          "Por un lado, el uniforme escolar es poco práctica en verano.",
          "Además, el uniforme escolar es muy práctico en verano.",
          "No obstante, la uniforme escolar es poco práctico en verano.",
        ],
        answerIndex: 0,
        hints: [
          "*No obstante* is a top-band synonym for *Sin embargo* (*However*).",
          "Check the gender of *el uniforme* (masculine!) and *poco práctico* (*impractical*).",
        ],
        explanation:
          "**No obstante, el uniforme escolar es poco práctico en verano** uses contrast connective **No obstante**, masculine **el uniforme**, and masculine **poco práctico** (with accent on **á**). Common traps are picking *la uniforme* or misusing additive *Además* (*Moreover*) for *However*.",
      },
      {
        id: "clothes-uniform-shopping-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shopping-demonstratives",
        question: "You have chosen your clothes in a Spanish shop and want to pay. Where do you go?",
        options: [
          "el probador",
          "el recibo",
          "la rebaja",
          "la caja",
        ],
        answerIndex: 3,
        hints: [
          "Contrast the place where you try clothes on (*el probador*) with the till / checkout.",
          "It literally means *box / cash desk* in Spanish.",
        ],
        explanation:
          "**La caja** is the checkout / till where you pay. Students often confuse it with *el probador* (*the changing room*) or *el recibo* (*the receipt* you get after paying).",
      },
      {
        id: "clothes-uniform-shopping-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "Holding a pair of socks (*los calcetines*) in your hand, how do you say **'these grey socks'**?",
        options: [
          "esos calcetines grises",
          "estos calcetines grises",
          "estas calcetines grises",
          "estos calcetines gris",
        ],
        answerIndex: 1,
        hints: [
          "'These' (near you) keeps the letter *t* and matches masculine plural *los calcetines*.",
          "Remember plural of consonant-ending colour *gris* adds *-es*.",
        ],
        explanation:
          "**Estos calcetines grises** matches masculine plural near demonstrative **estos** and plural **grises** to *los calcetines*. Common traps are picking far *esos* (*those*), feminine *estas*, or leaving *gris* singular.",
      },
      {
        id: "clothes-uniform-shopping-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "You pick up a jumper (*el jersey*) and ask the assistant **'Can I try it on?'** Which question is 100% accurate?",
        options: [
          "¿Puedo probármela?",
          "¿Puedo probarlo me?",
          "¿Puedo probarmelo?",
          "¿Puedo probármelo?",
        ],
        answerIndex: 3,
        hints: [
          "*El jersey* is masculine singular → direct object pronoun **-lo** after reflexive **-me**.",
          "Attaching two pronouns to *probar* requires a written accent on **á**!",
        ],
        explanation:
          "**¿Puedo probármelo?** attaches reflexive **me** + masculine singular **lo** (*el jersey*) and marks the stress with **á**. Common traps are omitting the accent (*probarmelo*), reversing the pronouns (*probarlo me*), or using feminine *-la*.",
      },
      {
        id: "clothes-uniform-shopping-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "You try on a coat (*el abrigo*) and the sleeves only reach your elbows. Which sentence accurately says **'This coat is too short on me'**?",
        options: [
          "Este abrigo me queda demasiado corto.",
          "Este abrigo me quedan demasiado corto.",
          "Esto abrigo me queda demasiado corta.",
          "Este abrigo me queda demasiado ancho.",
        ],
        answerIndex: 0,
        hints: [
          "*El abrigo* is masculine singular → **este**, singular **queda**, and masculine **corto**.",
          "Check the meaning of *corto* (*short*) vs *ancho* (*baggy*).",
        ],
        explanation:
          "**Este abrigo me queda demasiado corto** matches masculine singular across **este**, **queda**, and **corto**. Classic errors include writing neuter *esto* before a noun, using plural *quedan*, or confusing *corto* (*short*) with *ancho* (*baggy*).",
      },
      {
        id: "clothes-uniform-shopping-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "A shop assistant points to a rail of hoodies and says **'Toda esta ropa está de rebajas.'** What does this tell you?",
        options: [
          "All of these clothes are sold out in medium size.",
          "All of these clothes are only for school uniform.",
          "All of these clothes are currently in the sales.",
          "All of these clothes must be paid for in cash.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the key shopping expression **estar de rebajas**.",
          "Notice *toda esta ropa* stays feminine singular (*está*).",
        ],
        explanation:
          "**Está de rebajas** means *it is in the sales* (reduced prices). Students sometimes misread *las rebajas* as payment rules or stock shortages rather than seasonal discounts.",
      },
      {
        id: "clothes-uniform-shopping-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "outfits-across-tenses",
        question: "Complete the Present tense sentence: **'Siempre ___ la ropa antes de comprarla.'** (*I always try clothes on…*)",
        options: [
          "me probo",
          "me pruebo",
          "me probé",
          "me probaré",
        ],
        answerIndex: 1,
        hints: [
          "*Siempre* (*always*) requires the Present tense of *probarse*.",
          "*Probarse* is an **o → ue** stem-changing verb in the Present!",
        ],
        explanation:
          "**Me pruebo** applies the Present *o → ue* stem change of *probarse* to match the habit marker *siempre*. A common trap is forgetting the stem change (*me probo*) or picking Preterite *me probé*.",
      },
      {
        id: "clothes-uniform-shopping-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Which sentence accurately translates **'Brands don't matter to me because they cost too much money'**?",
        options: [
          "No me importan las marcas porque cuestan demasiado dinero.",
          "No me importa las marcas porque cuesta demasiado dinero.",
          "No me importan las marcas porque costaron demasiado dinero.",
          "No me importan los marcas porque cuestan demasiada dinero.",
        ],
        answerIndex: 0,
        hints: [
          "*Las marcas* is feminine plural, so BOTH *importar* and *costar* must be plural (*importan / cuestan*)!",
          "*El dinero* is masculine singular → **demasiado dinero**.",
        ],
        explanation:
          "**No me importan las marcas porque cuestan demasiado dinero** agrees plural **importan** and Present plural **cuestan** with *las marcas*, plus masculine **demasiado dinero**. Common traps are leaving *importa / cuesta* singular or slipping into past *costaron*.",
      },
      {
        id: "clothes-uniform-shopping-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Choose the accurate Preterite sentence for **'In the sales I found an incredible bargain.'**",
        options: [
          "En las rebajas encuentro una ganga increíble.",
          "En las rebajas encontró una ganga increíble.",
          "En las rebajas encontrí una ganga increíble.",
          "En las rebajas encontré una ganga increíble.",
        ],
        answerIndex: 3,
        hints: [
          "*Encontrar* is an *-ar* verb: its *yo* Preterite drops any *o → ue* change and ends in accented **-é**.",
          "Contrast *yo* (**-é**) with *él/ella* (**-ó**) and Present (*encuentro*).",
        ],
        explanation:
          "**En las rebajas encontré una ganga increíble** uses regular *-ar* *yo* Preterite **encontré** (no stem change in Preterite!). Common traps are picking *él/ella* *encontró*, Present *encuentro*, or an *-er/-ir* ending (*encontrí*).",
      },
      {
        id: "clothes-uniform-shopping-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "How do you say **'This weekend I am going to go shopping with my friends'** using the Immediate Future?",
        options: [
          "Este fin de semana voy ir de compras con mis amigos.",
          "Este fin de semana voy a ir de compras con mis amigos.",
          "Este fin de semana fui a ir de compras con mis amigos.",
          "Este fin de semana voy a voy de compras con mis amigos.",
        ],
        answerIndex: 1,
        hints: [
          "Immediate Future ALWAYS keeps all three words: **voy + a + ir**!",
          "Even though *voy* and *ir* come from the same verb, you still need *a* + infinitive *ir*.",
        ],
        explanation:
          "**Este fin de semana voy a ir de compras con mis amigos** follows the exact Immediate Future formula **voy + a + infinitive (ir)**. Classic student traps are dropping *a* (*voy ir*), repeating *voy* (*voy a voy*), or mixing in Preterite *fui*.",
      },
      {
        id: "clothes-uniform-shopping-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Which sentence accurately uses **buscar** and **pagar** in the **Simple Future** (*yo*)?",
        options: [
          "Mañana busqueré unas botas y pagueré con tarjeta.",
          "Mañana busqué unas botas y pagué con tarjeta.",
          "Mañana buscaré unas botas y pagaré con tarjeta.",
          "Mañana buscare unas botas y pagare con tarjeta.",
        ],
        answerIndex: 2,
        hints: [
          "Simple Future attaches **-é** directly to the FULL infinitive (*buscar + é*, *pagar + é*).",
          "The *-car → -qué* and *-gar → -gué* spelling changes ONLY happen in the Preterite, NEVER in the Simple Future!",
        ],
        explanation:
          "**Mañana buscaré unas botas y pagaré con tarjeta** attaches accented **-é** to the full infinitives **buscar** and **pagar**. A major Year 9 trap is falsely transferring Preterite *-qu- / -gu-* into fake *busqueré / pagueré* or forgetting the written accents.",
      },
    ],
  },
  {
    id: "clothes-uniform-shopping-m5",
    title: "MCQ Paper 5 — Demonstratives, Fit Verbs, Sales & Preterite Shopping",
    questions: [
      {
        id: "clothes-uniform-shopping-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "clothes-colours-agreement",
        question: "Both *un pantalón* and *unos pantalones* mean trousers in Spanish. Which pair shows accurate agreement for **BOTH**?",
        options: [
          "un pantalón grises / unos pantalones gris",
          "un pantalón gris / unos pantalones grises",
          "una pantalón gris / unas pantalones grises",
          "un pantalón griso / unos pantalones grisos",
        ],
        answerIndex: 1,
        hints: [
          "*El pantalón / los pantalones* is masculine, and *gris* is a 2-form consonant colour.",
          "Singular keeps **gris**; plural adds **-es** (**grises**).",
        ],
        explanation:
          "**Un pantalón gris / unos pantalones grises** agrees masculine singular **gris** with *un pantalón* and plural **grises** with *unos pantalones*. Common traps are adding fake *-o* (*griso*) or using feminine *una / unas*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "How do you translate **'light blue shorts and a wool scarf'** accurately?",
        options: [
          "unos pantalones cortos azules claros y una bufanda de lanas",
          "unos pantalones cortos azul claros y una bufanda lana",
          "unas pantalones cortas azul claro y un bufanda de lana",
          "unos pantalones cortos azul claro y una bufanda de lana",
        ],
        answerIndex: 3,
        hints: [
          "Two-word shade **azul claro** stays completely invariable — even after plural *pantalones cortos*!",
          "Use feminine *una bufanda* + invariable material **de lana**.",
        ],
        explanation:
          "**Unos pantalones cortos azul claro y una bufanda de lana** freezes compound shade **azul claro** and keeps **de lana** singular and invariable. Students often over-agree compound shades to *azules claros* or drop *de* before *lana*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "Which sentence accurately translates **'In winter I wear green jumpers and checked scarves'**?",
        options: [
          "En invierno llevo jerséis verdes y bufandas de cuadros.",
          "En invierno llevo jerseys verde y bufandas de cuadras.",
          "En invierno llevo jerséis verde y bufandas de cuadros.",
          "En invierno llevo las jerséis verdes y bufandas de cuadro.",
        ],
        answerIndex: 0,
        hints: [
          "Check Spain-standard plural **jerséis** (masculine!) + plural **verdes**.",
          "Remember pattern phrase **de cuadros** stays invariable even after feminine plural *bufandas*.",
        ],
        explanation:
          "**En invierno llevo jerséis verdes y bufandas de cuadros** spells plural **jerséis** accurately, agrees plural **verdes**, and freezes **de cuadros**. Common traps are writing *jerseys*, feminine *de cuadras*, or singular *verde*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "Which group of three Spanish colours contains one **4-form colour**, one **2-form colour**, and one **invariable compound shade**?",
        options: [
          "rojo, blanco, negro",
          "azul, verde, gris",
          "amarillo, gris, verde oscuro",
          "azul marino, azul claro, verde oscuro",
        ],
        answerIndex: 2,
        hints: [
          "4-form colours end in *-o*; 2-form colours end in *-e* or a consonant; compound shades have TWO words.",
          "Check every single word in each trio against those three groups.",
        ],
        explanation:
          "**Amarillo** (4 forms: *-o/-a/-os/-as*), **gris** (2 forms: *gris/grises*), and **verde oscuro** (invariable two-word shade) represent all three colour-agreement groups. Each distractor repeats just one single group three times.",
      },
      {
        id: "clothes-uniform-shopping-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothes-colours-agreement",
        question: "Which list spells ALL FOUR Spanish fashion words with **100% accurate written accents**?",
        options: [
          "chandal, cinturón, algodon, jerséis",
          "chándal, cinturon, algodón, jerseys",
          "chándal, cinturón, algodón, jerseis",
          "chándal, cinturón, algodón, jerséis",
        ],
        answerIndex: 3,
        hints: [
          "Check EVERY word: tracksuit (*á*), belt (*ó*), cotton (*ó*), and plural jumpers (*é* + *i*!).",
          "Eliminate any list that drops even one single accent mark.",
        ],
        explanation:
          "**Chándal, cinturón, algodón, jerséis** places every required Spanish written accent accurately. Missing the accent on *chándal*, *cinturón*, *algodón*, or writing *jerseys / jerseis* are classic Year 9 spelling traps.",
      },
      {
        id: "clothes-uniform-shopping-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-uniform-debate",
        question: "What does **'A mi modo de ver, el uniforme es demasiado aburrido y feo'** mean?",
        options: [
          "At our school, the uniform is smart and comfortable.",
          "In my view, the uniform is too boring and ugly.",
          "On the one hand, the uniform is practical in winter.",
          "From my point of view, the uniform is modern and cheap.",
        ],
        answerIndex: 1,
        hints: [
          "*A mi modo de ver* is a top-band synonym for *En mi opinión*.",
          "Check the two negative adjectives: *aburrido* and *feo*.",
        ],
        explanation:
          "**A mi modo de ver** (*In my view / way of seeing things*), **demasiado aburrido** (*too boring*), and **feo** (*ugly*) express a clear argument against school uniform. Students sometimes mix up *feo* (*ugly*) with *elegante* (*smart*) or *barato* (*cheap*).",
      },
      {
        id: "clothes-uniform-shopping-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Which sentence uses **Además** (*Moreover*) logically to add a second argument **in favour** of school uniform?",
        options: [
          "El uniforme ahorra tiempo; además, es muy incómodo en verano.",
          "El uniforme es demasiado caro; además, da una buena imagen del colegio.",
          "El uniforme evita el acoso escolar; además, da una buena imagen del colegio.",
          "El uniforme iguala a los alumnos; además, no permite expresar tu personalidad.",
        ],
        answerIndex: 2,
        hints: [
          "*Además* (*Moreover / Furthermore*) links two ideas on the **SAME** side of an argument (never opposing sides!).",
          "Find the sentence where BOTH clauses are advantages of wearing uniform.",
        ],
        explanation:
          "**El uniforme evita el acoso escolar; además, da una buena imagen del colegio** pairs two clear pros with additive connective **además**. A frequent writing trap is using *además* between a pro and a con where contrast connectives (*sin embargo / por otro lado*) are required.",
      },
      {
        id: "clothes-uniform-shopping-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "In a debate about warm weather at school, which Spanish sentence accurately states **'It is too hot in a blazer and tie'**?",
        options: [
          "Hace demasiado calor con chaqueta y corbata.",
          "Es demasiado calor con chaqueta y corbata.",
          "Hace demasiada calor con el chaqueta y corbata.",
          "Está demasiado calor con chaqueta y corbata.",
        ],
        answerIndex: 0,
        hints: [
          "Spanish weather/temperature uses **hacer** (*hace calor*), NEVER *ser* or *estar*!",
          "*El calor* is masculine singular → **demasiado calor**.",
        ],
        explanation:
          "**Hace demasiado calor con chaqueta y corbata** uses **hacer** for weather and masculine **demasiado calor**. Classic English-interference traps are translating *it is hot* with *es calor / está calor* or using feminine *demasiada*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Read Elena's point: *'El uniforme escolar es demasiado caro para algunas familias, especialmente si hay que comprar chaquetas nuevas cada año.'* What is Elena's concern?",
        options: [
          "Uniforms take too long to wash and iron every morning.",
          "Uniforms are too costly for some families, especially replacing blazers yearly.",
          "Uniforms should be replaced with designer sportswear immediately.",
          "Uniforms look shabby unless students buy expensive leather shoes.",
        ],
        answerIndex: 1,
        hints: [
          "Decode *demasiado caro para algunas familias* and *comprar chaquetas nuevas cada año*.",
          "Focus strictly on cost and buying new blazers each year.",
        ],
        explanation:
          "*Demasiado caro para algunas familias* (*too expensive for some families*) and *hay que comprar chaquetas nuevas cada año* (*having to buy new blazers every year*) show Elena's financial concern. Students sometimes misread *chaquetas* (*blazers*) as *zapatos* (*shoes*) or invent points about designer brands.",
      },
      {
        id: "clothes-uniform-shopping-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-uniform-debate",
        question: "Choose the 100% accurate Spanish translation of **'I am against uniform because it does not let us express our creativity.'**",
        options: [
          "Soy en contra del uniforme porque no nos permite expresar nuestra creatividad.",
          "Estoy en contra de el uniforme porque no nos permite expresar nuestra creatividad.",
          "Estoy a favor del uniforme porque no nos permite expresar nuestra creatividad.",
          "Estoy en contra del uniforme porque no nos permite expresar nuestra creatividad.",
        ],
        answerIndex: 3,
        hints: [
          "Check THREE rules: **estar** (not *ser*) with *en contra*, contraction **de + el → del**, and stance (*en contra* vs *a favor*).",
          "Keep *expresar* in the infinitive after *no nos permite*.",
        ],
        explanation:
          "**Estoy en contra del uniforme porque no nos permite expresar nuestra creatividad** uses **estar en contra** and contracts *de + el* to **del**. Common mark-losing traps are writing *soy en contra*, forgetting the contraction (*de el*), or confusing *a favor* with *en contra*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shopping-demonstratives",
        question: "Pointing to a hoodie (*la sudadera*) on a high shelf across the shop, how do you say **'that green hoodie'**?",
        options: [
          "esta sudadera verde",
          "eso sudadera verde",
          "esa sudadera verde",
          "esos sudadera verde",
        ],
        answerIndex: 2,
        hints: [
          "'That' (further away) drops the *t*, and *la sudadera* is feminine singular.",
          "Never use neuter *eso* before a noun!",
        ],
        explanation:
          "**Esa sudadera verde** uses feminine singular far demonstrative **esa** for *that* across the shop. Common traps are using near *esta* (*this*), neuter *eso*, or plural *esos*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "After trying on a smart suit (*el traje*), you tell the assistant **'It suits me wonderfully, I'll take it!'** Which sentence is right?",
        options: [
          "Me queda fenomenal, ¡me lo llevo!",
          "Me quedan fenomenal, ¡me lo llevo!",
          "Me queda fenomenal, ¡me la llevo!",
          "Me queda fenomenal, ¡me los llevo!",
        ],
        answerIndex: 0,
        hints: [
          "*El traje* is masculine singular → singular **queda** and masculine singular pronoun **lo**.",
          "Verify that both verb and pronoun match singular *el traje*.",
        ],
        explanation:
          "**Me queda fenomenal, ¡me lo llevo!** matches masculine singular *el traje* in both singular **queda** and masculine singular **lo**. Students often slip into plural *quedan / los* or feminine *la*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "You ask *'¿Dónde están los probadores?'* and the assistant replies **'Están al fondo, a la derecha.'** Where should you walk?",
        options: [
          "To the back of the shop, on the right.",
          "Out to the main entrance of the shopping centre.",
          "Upstairs next to the shoe department.",
          "Straight to the checkout near the front door.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the key shop direction **al fondo** (*at the back*).",
          "Distinguish *a la derecha* (*on the right*) from *a la izquierda* (*on the left*).",
        ],
        explanation:
          "**Están al fondo, a la derecha** directs you to the back of the shop on the right. Students sometimes misinterpret *al fondo* as the front entrance or checkout (*la caja*).",
      },
      {
        id: "clothes-uniform-shopping-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        question: "You try on trainers (*las zapatillas*) that pinch your toes. How do you say **'They are too small on me'**?",
        options: [
          "Me queda demasiado pequeña.",
          "Me quedan demasiadas pequeñas.",
          "Me quedan demasiado pequeñas.",
          "Me quedan demasiado pequeños.",
        ],
        answerIndex: 2,
        hints: [
          "*Las zapatillas* is feminine plural → plural **quedan** and feminine plural **pequeñas**.",
          "Before an adjective, the adverb **demasiado** (*too*) NEVER changes!",
        ],
        explanation:
          "**Me quedan demasiado pequeñas** agrees plural **quedan** and feminine plural **pequeñas** with *las zapatillas* while freezing adverb **demasiado**. Classic traps are over-agreeing to *demasiadas pequeñas* or using masculine *pequeños*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shopping-demonstratives",
        question: "A customer wants to try a bigger size in boots (*las botas*). Which question is **100% accurate**?",
        options: [
          "¿Tiene estas botas en una talla más grande?",
          "¿Tiene estas botas en un número más grande?",
          "¿Tiene estos botas en un número más grande?",
          "¿Tiene esto botas en un número más grande?",
        ],
        answerIndex: 1,
        hints: [
          "Footwear uses **el número** (*un número*), NOT *la talla* (which is for clothes)!",
          "Match feminine plural **estas** to *las botas*.",
        ],
        explanation:
          "**¿Tiene estas botas en un número más grande?** uses feminine plural **estas** for *las botas* and masculine **un número** for footwear sizing. The classic exam trap is using *una talla* (clothes size) for shoes/boots or masculine *estos / esto*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Choose the accurate Preterite sentence for **'Last month I went shopping at the shopping centre.'**",
        options: [
          "El mes pasado fuí de compras al centro comercial.",
          "El mes pasado voy de compras al centro comercial.",
          "El mes pasado fui de compras a el centro comercial.",
          "El mes pasado fui de compras al centro comercial.",
        ],
        answerIndex: 3,
        hints: [
          "Preterite *yo* of *ir* is **fui** — a one-syllable word with **NO** written accent!",
          "Always contract *a + el → al* before masculine *el centro comercial*.",
        ],
        explanation:
          "**El mes pasado fui de compras al centro comercial** spells **fui** without an accent and contracts *a + el* to **al**. Students regularly add an unnecessary accent (*fuí*) or forget the contraction (*a el*).",
      },
      {
        id: "clothes-uniform-shopping-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Complete the Immediate Future sentence: **'Primero ___ esta camisa de cuadros antes de comprarla.'** (*First I am going to try on…*)",
        options: [
          "voy a probarse",
          "voy a me probar",
          "voy a probarme",
          "voy probarme",
        ],
        answerIndex: 2,
        hints: [
          "Keep *voy + a + infinitive* and match the reflexive pronoun to *yo* (**-me**, not *-se*!).",
          "Attach **-me** directly to the end of *probar* (or place *me* before *voy*, never between *a* and *probar*).",
        ],
        explanation:
          "**Voy a probarme** matches reflexive **-me** to *yo* and attaches it to the infinitive after *voy a*. Common traps are leaving *-se* unchanged (*voy a probarse*), splitting *voy a me probar*, or dropping *a*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Read carefully: *'Ayer llevé mi chándal azul, pero mañana llevaré un vestido elegante.'* Which timeline matches?",
        options: [
          "Tracksuit yesterday (past); smart dress tomorrow (future).",
          "Tracksuit every day (habit); smart dress yesterday (past).",
          "Smart dress yesterday (past); tracksuit tomorrow (future).",
          "Both outfits are planned for next weekend's party.",
        ],
        answerIndex: 0,
        hints: [
          "Contrast Preterite **llevé** (*I wore*, with *Ayer*) against Simple Future **llevaré** (*I will wear*, with *mañana*).",
          "Match each garment (*chándal* vs *vestido*) to its exact tense.",
        ],
        explanation:
          "**Ayer llevé** is Preterite (*yesterday I wore my blue tracksuit*), while **mañana llevaré** is Simple Future (*tomorrow I will wear a smart dress*). Students often confuse *-é* (Preterite *llevé*) with *-aré* (Simple Future *llevaré*).",
      },
      {
        id: "clothes-uniform-shopping-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Complete the Preterite sentence about your sister: **'Para la fiesta mi hermana ___ un vestido rojo de seda.'** (*put on*)",
        options: [
          "me puse",
          "se ponió",
          "se ponía",
          "se puso",
        ],
        answerIndex: 3,
        hints: [
          "The subject is *mi hermana* (*ella*), so the reflexive pronoun is **se** (not *me*).",
          "*Ponerse* uses irregular Preterite stem **pus-** + third-person singular **-o** (NO accent!).",
        ],
        explanation:
          "**Se puso** is the irregular *él/ella* Preterite of *ponerse* (stem **pus-**, ending **-o**, no accent). Common traps are inventing regularised *se ponió*, picking *yo* form *me puse*, or using Imperfect *se ponía*.",
      },
      {
        id: "clothes-uniform-shopping-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Complete the Simple Future prediction: **'Ese abrigo de cuero ___ cien euros, pero estas camisetas solo ___ quince euros.'**",
        options: [
          "costarán / costará",
          "costará / costarán",
          "cuesta / cuestan",
          "costó / costaron",
        ],
        answerIndex: 1,
        hints: [
          "First subject is singular (*Ese abrigo*) → **-á**; second subject is plural (*estas camisetas*) → **-án**.",
          "Choose the Simple Future forms (not Present *cuesta/cuestan* or Preterite *costó/costaron*).",
        ],
        explanation:
          "**Costará / costarán** pairs singular Simple Future **costará** (*will cost*) for *ese abrigo* with plural **costarán** for *estas camisetas*. Common traps are reversing singular and plural or slipping into Present *cuesta / cuestan*.",
      },
    ],
  },
  {
    id: "clothes-uniform-shopping-m6",
    title: "MCQ Paper 6 — Exam Reading, Error Spotting & 4-Tense Fashion Mastery",
    questions: [
      {
        id: "clothes-uniform-shopping-m6-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "Which outfit sentence contains **NO** gender, number, colour, or agreement errors?",
        options: [
          "Mi padre lleva una traje gris y unos calcetines azul marino.",
          "Mi padre lleva un traje grisa y unos calcetines azul marinos.",
          "Mi padre lleva un traje gris y unas calcetines azul marino.",
          "Mi padre lleva un traje gris y unos calcetines azul marino.",
        ],
        answerIndex: 3,
        hints: [
          "Check gender of *el traje* (masc. sg.) and *los calcetines* (masc. pl.).",
          "Remember 2-form *gris* never becomes *grisa*, and compound **azul marino** stays invariable!",
        ],
        explanation:
          "**Mi padre lleva un traje gris y unos calcetines azul marino** gets masculine *un traje*, invariable sg. *gris*, masculine plural *unos calcetines*, and frozen **azul marino** 100% right. The distractors fail on *una traje*, *grisa / marinos*, and *unas calcetines*.",
      },
      {
        id: "clothes-uniform-shopping-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothes-colours-agreement",
        question: "Why does Spanish drop the written accent when **marrón** becomes plural **marrones**?",
        options: [
          "Because plural colour adjectives in Spanish are never allowed to carry any written accents.",
          "Because adding -es moves stress to the second-to-last syllable, matching the default rule for words ending in -s.",
          "Because marrón turns into an invariable two-word colour phrase whenever it becomes plural.",
          "Because adding -es forces the spoken stress onto the final syllable -nes in the plural.",
        ],
        answerIndex: 1,
        hints: [
          "Say *ma-RRÓN* (last syllable) vs *ma-RRO-nes* (second-to-last syllable) out loud.",
          "Remember Spain's default stress rule for words ending in a vowel, *-n*, or *-s*.",
        ],
        explanation:
          "In singular *marrón*, stress falls on the last syllable ending in *-n*, so it needs a written accent. Adding *-es* makes *ma-RRO-nes* stressed on the second-to-last syllable before *-s*, following the default rule so the accent drops! Students wrongly assume plural words never take accents (*jerséis* proves they can!).",
      },
      {
        id: "clothes-uniform-shopping-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        question: "Choose the sentence where every verb and adjective agrees accurately with **la ropa**.",
        options: [
          "La ropa deportiva son muy cómodas y modernas.",
          "Las ropas deportivas es muy cómoda y moderna.",
          "La ropa deportiva es muy cómoda y moderna.",
          "La ropa deportivo es muy cómodo y moderno.",
        ],
        answerIndex: 2,
        hints: [
          "**La ropa** (*clothes*) is ALWAYS feminine singular in Spanish!",
          "Check the article, verb (**es**), and ALL THREE adjectives (*deportiva, cómoda, moderna*).",
        ],
        explanation:
          "**La ropa deportiva es muy cómoda y moderna** keeps feminine singular agreement across every single word. Students frequently copy English plural *'clothes are'* and write *las ropas son* or mix singular *la ropa* with plural *son cómodas*.",
      },
      {
        id: "clothes-uniform-shopping-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothes-colours-agreement",
        question: "Read Sofía's post: *'Hoy llevo una blusa lisa blanca de seda, una falda azul marino de cuadros y botas negras de cuero.'* Which detail is **INCORRECT**?",
        options: [
          "Her silk blouse has a floral pattern.",
          "Her skirt is navy blue and checked.",
          "Her boots are black and made of leather.",
          "Her blouse is plain white and made of silk.",
        ],
        answerIndex: 0,
        hints: [
          "Notice the question asks for the ONE detail that is **INCORRECT**!",
          "Translate *lisa* (*plain*), *de seda* (*silk*), *de cuadros* (*checked*), and *de cuero* (*leather*).",
        ],
        explanation:
          "Sofía's blouse is **lisa** (*plain*, no pattern), NOT floral (*de flores*). A common reading trap is skimming past the word **INCORRECT** or confusing *lisa* with a patterned fabric.",
      },
      {
        id: "clothes-uniform-shopping-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "clothes-colours-agreement",
        question: "Spot the ONLY sentence that agrees **liso** accurately while keeping **de + pattern** invariable.",
        options: [
          "Prefiero las camisas liso, pero mi hermano lleva corbatas de rayo.",
          "Prefiero las camisas lisas, pero mi hermano lleva corbatas de rayas.",
          "Prefiero las camisas de lisas, pero mi hermano lleva corbatas de rayas.",
          "Prefiero las camisas lisas, pero mi hermano lleva corbatas de rayadas.",
        ],
        answerIndex: 1,
        hints: [
          "**Liso/a/os/as** is a 4-form adjective (NO *de*!) that must agree with feminine plural *las camisas*.",
          "Striped is always the fixed phrase **de rayas** (plural *rayas*, never *de rayo* or *de rayadas*).",
        ],
        explanation:
          "**Prefiero las camisas lisas, pero mi hermano lleva corbatas de rayas** agrees 4-form **lisas** directly with *las camisas* and freezes **de rayas**. Students often insert *de* before *lisas* or misspell *de rayas* as *de rayo*.",
      },
      {
        id: "clothes-uniform-shopping-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Read Diego's comment: *'Antes odiaba mi uniforme porque pensaba que era aburrido, pero ahora estoy a favor porque ahorra tiempo cada mañana y evita la presión de las marcas.'* How does Diego feel **now**?",
        options: [
          "He is strongly against uniform because it still feels boring.",
          "He wants his school to ban blazers and striped ties immediately.",
          "He believes designer brands should be compulsory every Friday.",
          "He supports uniform because it saves time and removes brand pressure.",
        ],
        answerIndex: 3,
        hints: [
          "Track the time shift: *Antes…* (used to hate it) vs *pero ahora…* (now!).",
          "Read the reasons directly after *ahora estoy a favor porque…*.",
        ],
        explanation:
          "Diego used to dislike uniform (*antes odiaba*), **but now** (*pero ahora*) he supports it (**estoy a favor**) because it saves time (*ahorra tiempo*) and removes brand pressure (*evita la presión de las marcas*). A classic reading trap is picking his old past opinion instead of his current stance.",
      },
      {
        id: "clothes-uniform-shopping-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-uniform-debate",
        question: "Which uniform debate sentence has **zero** grammar, accent, or agreement errors?",
        options: [
          "Aunque el uniforme es práctico e iguala a los alumnos, cuesta demasiado dinero.",
          "Aunque el uniforme es práctico y iguala a los alumnos, cuesta demasiado dinero.",
          "Aunque el uniforme es práctica e iguala los alumnos, cuesta demasiado dinero.",
          "Aunque el uniforme es práctico e iguala a los alumnos, cuesta demasiada dinero.",
        ],
        answerIndex: 0,
        hints: [
          "Audit FOUR details: masculine **práctico**, conjunction **e** before *iguala*, personal **a** before *los alumnos*, and masculine **demasiado dinero**.",
          "Reject any sentence that breaks even one of those four rules.",
        ],
        explanation:
          "**Aunque el uniforme es práctico e iguala a los alumnos, cuesta demasiado dinero** gets all four Year 9 checks right. Each distractor breaks a classic exam rule: *y iguala*, *práctica* + missing personal *a*, or feminine *demasiada dinero*.",
      },
      {
        id: "clothes-uniform-shopping-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Why does Spanish write **iguala a los alumnos** instead of *iguala los alumnos*?",
        options: [
          "Because *los alumnos* is treated as a physical location rather than a noun.",
          "Because every plural noun in Spanish must always follow the preposition *a*.",
          "Because Spanish inserts the personal *a* before a specific person or group as direct object.",
          "Because *igualar* is a reflexive verb that always requires *a* before any object.",
        ],
        answerIndex: 2,
        hints: [
          "Ask what kind of noun *los alumnos* (*the students*) is: objects or people?",
          "Compare *ver a mi amigo* and *iguala a los alumnos*.",
        ],
        explanation:
          "Spanish inserts the **personal a** whenever the direct object of a verb is a specific person or group of people (*iguala **a** los alumnos*). English has no equivalent word, which is why students frequently omit **a**.",
      },
      {
        id: "clothes-uniform-shopping-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-uniform-debate",
        question: "Read the survey result: *'El sesenta por ciento de los padres está a favor del uniforme por la disciplina y la buena imagen, mientras que la mayoría de los alumnos preferiría llevar su propia ropa los viernes.'* What do most **students** want?",
        options: [
          "To abolish school uniform completely from Monday to Friday.",
          "To introduce stricter dress codes so discipline improves across Year 9.",
          "To wear blazers and striped ties even during summer heatwaves.",
          "To be allowed to wear their own clothes on Fridays.",
        ],
        answerIndex: 3,
        hints: [
          "Focus strictly on the clause after *mientras que* (*whereas*): *la mayoría de los alumnos…*.",
          "Decode *su propia ropa* (*their own clothes*) and *los viernes* (*on Fridays*).",
        ],
        explanation:
          "Most students (*la mayoría de los alumnos*) would prefer to wear their own clothes on Fridays (*llevar su propia ropa los viernes*), NOT abolish uniform all week. Confusing parents' views (*padres*) with students' views (*alumnos*) is a common reading-comprehension trap.",
      },
      {
        id: "clothes-uniform-shopping-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        question: "Which pair of clauses creates a logically **balanced** uniform paragraph with **Por un lado… Por otro lado…**?",
        options: [
          "Por un lado, es incómodo. Por otro lado, es demasiado caro.",
          "Por un lado, evita el acoso escolar. Por otro lado, no permite expresar tu personalidad.",
          "Por un lado, ahorra tiempo. Por otro lado, fomenta el orgullo escolar.",
          "Por un lado, está pasado de moda. Por otro lado, hace demasiado calor.",
        ],
        answerIndex: 1,
        hints: [
          "*Por un lado… Por otro lado…* (*On the one hand… On the other hand…*) MUST present two **contrasting** sides (one pro + one con).",
          "Check which pair balances one advantage against one disadvantage.",
        ],
        explanation:
          "**Evita el acoso escolar** (pro) contrasted with **no permite expresar tu personalidad** (con) gives genuine balance. The distractors put two cons or two pros together, which misuses *Por otro lado* where *Además* belongs.",
      },
      {
        id: "clothes-uniform-shopping-m6-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "shopping-demonstratives",
        question: "A shopper smiles at a price tag of €12 for a wool coat and exclaims **'¡Qué ganga!'** What do they mean?",
        options: [
          "What a bargain!",
          "What a tight fit!",
          "What a long queue!",
          "What a small size!",
        ],
        answerIndex: 0,
        hints: [
          "Notice the shopper is smiling at a very low €12 price tag for a wool coat.",
          "Recall the key shopping noun **la ganga**.",
        ],
        explanation:
          "**¡Qué ganga!** means *'What a bargain!'*. Students sometimes mistake *ganga* for a negative comment about fit (*estrecho*) or size (*talla pequeña*).",
      },
      {
        id: "clothes-uniform-shopping-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shopping-demonstratives",
        question: "Why does **¿Puedo probármelas?** carry a written accent on **á**, even though the infinitive *probar* has no accent?",
        options: [
          "Because every Spanish question starting with *¿Puedo…?* adds a written accent to the verb.",
          "Because feminine plural direct object pronouns always force an accent onto the letter *a*.",
          "Because attaching two pronouns (*me + las*) adds syllables, requiring an accent to keep stress on *pro-BAR*.",
          "Because *probármelas* is conjugated in the Preterite tense rather than remaining an infinitive.",
        ],
        answerIndex: 2,
        hints: [
          "Count how many syllables follow the stressed syllable *BAR* once you attach *-me* and *-las* (*pro-BÁR-me-las*).",
          "In Spanish, any word stressed three or more syllables from the end ALWAYS needs a written accent!",
        ],
        explanation:
          "Attaching two pronouns (**me + las**) extends *probar* to four syllables (*pro-BÁR-me-las*), so Spanish adds a written accent on **á** to keep the spoken stress on *BAR*. Forgetting this accent (*probarmelas*) is one of the most frequent Year 9 punctuation slips.",
      },
      {
        id: "clothes-uniform-shopping-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shopping-demonstratives",
        question: "Read the Madrid dialogue: *Cliente: ¿Tiene esta chaqueta de cuero en la talla 38? Dependienta: Lo siento, solo queda la 42, pero tenemos ese abrigo negro en la 38 y tiene un descuento del veinte por ciento.* What is available in size 38?",
        options: [
          "The leather jacket with a 20% sales discount.",
          "The black coat with a 20% sales discount.",
          "Both the leather jacket and the black coat.",
          "Neither garment — only size 42 is left in stock.",
        ],
        answerIndex: 1,
        hints: [
          "Notice *Lo siento, solo queda la 42* rejects the first item (*la chaqueta de cuero*).",
          "Check what comes after *pero tenemos… en la 38*.",
        ],
        explanation:
          "The leather jacket is only left in size 42 (*solo queda la 42*), whereas **ese abrigo negro** (*that black coat*) IS available in size 38 with a 20% discount. Students often skim past *Lo siento* and mistakenly attach the discount to the leather jacket.",
      },
      {
        id: "clothes-uniform-shopping-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shopping-demonstratives",
        question: "In **'Esta sudadera me queda ancha'**, why is **ancha** feminine singular even if a boy is speaking?",
        options: [
          "Because the indirect pronoun *me* is always treated as feminine in shopping phrases.",
          "Because the verb *quedar* forces every following adjective into the feminine form.",
          "Because omitting *demasiado* makes every Spanish fit adjective feminine by default.",
          "Because the fit adjective agrees with the garment (*la sudadera*), the subject of *quedar*.",
        ],
        answerIndex: 3,
        hints: [
          "Ask: what is the grammatical subject of *queda*? The person wearing it, or the garment?",
          "Compare *Esta sudadera me queda ancha* with *Estos zapatos me quedan grandes*.",
        ],
        explanation:
          "Because *quedar* works like *gustar*, the **garment** (*la sudadera*, feminine singular) is the grammatical subject, so the fit adjective (**ancha**) agrees with the garment, never the speaker's gender. Male students often mistakenly write *ancho* to agree with themselves.",
      },
      {
        id: "clothes-uniform-shopping-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "shopping-demonstratives",
        question: "Choose the sentence where ALL FOUR elements echo masculine plural **zapatos** accurately.",
        options: [
          "¿Cuánto cuestan esos zapatos marrones? Me quedan genial, así que me los llevo.",
          "¿Cuánto cuesta esos zapatos marrones? Me quedan genial, así que me los llevo.",
          "¿Cuánto cuestan esos zapatos marrónes? Me queda genial, así que me los llevo.",
          "¿Cuánto cuestan esas zapatos marrones? Me quedan genial, así que me las llevo.",
        ],
        answerIndex: 0,
        hints: [
          "Run the 4-way plural echo check: **cuestan** + **esos** + **marrones** (no accent!) + **quedan** + **me los llevo**.",
          "Spot the hidden single flaw inside each wrong sentence.",
        ],
        explanation:
          "**¿Cuánto cuestan esos zapatos marrones? Me quedan genial, así que me los llevo** maintains masculine plural across all four shop verbs/pronouns AND drops the accent in **marrones**. The distractors fail on singular *cuesta*, accented *marrónes* + *queda*, and feminine *esas / las*.",
      },
      {
        id: "clothes-uniform-shopping-m6-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        question: "Read: *'Normalmente llevo vaqueros, ayer me puse un traje y el sábado voy a ir de compras.'* Which THREE tenses appear in exact order?",
        options: [
          "Preterite → Present → Simple Future",
          "Present → Simple Future → Immediate Future",
          "Present → Preterite → Immediate Future",
          "Immediate Future → Preterite → Present",
        ],
        answerIndex: 2,
        hints: [
          "Match each verb to its time marker: *Normalmente llevo*, *ayer me puse*, *el sábado voy a ir*.",
          "Distinguish Immediate Future (*voy a + inf.*) from Simple Future (*iré*).",
        ],
        explanation:
          "**Llevo** is Present (*normally*), **me puse** is Preterite (*yesterday*), and **voy a ir** is Immediate Future (*on Saturday*). A common exam mistake is labelling *voy a ir* as Simple Future instead of Immediate Future.",
      },
      {
        id: "clothes-uniform-shopping-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Why do **buscar** and **pagar** change spelling to **busqué** and **pagué** in the *yo* Preterite?",
        options: [
          "Because every regular *-ar* verb inserts the letter *u* before the *yo* Preterite ending.",
          "Because *buscar* and *pagar* are irregular *o → ue* stem-changing verbs in the past.",
          "Because adding *u* is the only way to tell *yo* Preterite apart from *él/ella* Preterite.",
          "Because switching *c → qu* and *g → gu* before *-é* keeps the hard *k* and *g* sounds.",
        ],
        answerIndex: 3,
        hints: [
          "Think about Spanish pronunciation of *ce* (soft *th/s*) and *ge* (harsh *h*) vs *que* (*k*) and *gue* (hard *g*).",
          "It is a purely **sound-preserving** spelling rule before the vowel *e*!",
        ],
        explanation:
          "Before *-é*, *c* would sound like *th/s* and *g* like a harsh *h*, so Spanish switches to **qu** (**busqué**) and **gu** (**pagué**) to preserve the original hard *k* and *g* sounds. Knowing this sound rule also explains why *él/ella* **buscó / pagó** needs NO *u*!",
      },
      {
        id: "clothes-uniform-shopping-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Read Carlos's blog: *'Suelo llevar ropa deportiva, pero la semana pasada pagué cuarenta y cinco euros por una camisa blanca de algodón para la cena familiar. El próximo verano buscaré gangas en las rebajas porque ahorraré dinero.'* Which statement is **TRUE**?",
        options: [
          "Carlos usually wears smart cotton shirts for family dinners every week.",
          "Carlos paid €45 for a white cotton shirt last week and plans to hunt for sales bargains next summer.",
          "Carlos returned the white cotton shirt because it cost €45 in the winter sales.",
          "Carlos will spend more money on expensive designer brands next summer.",
        ],
        answerIndex: 1,
        hints: [
          "Check all three time frames: habit (*suelo llevar ropa deportiva*), past (*pagué 45 euros*), and future (*buscaré gangas… ahorraré dinero*).",
          "Decode *cuarenta y cinco* (45) and *ahorraré dinero* (*I will save money*).",
        ],
        explanation:
          "Carlos normally wears sporty clothes, paid **€45** (*cuarenta y cinco euros*) for a white cotton shirt last week, and next summer will look for bargains (*buscaré gangas*) to save money (*ahorraré dinero*). A classic reading trap is confusing *ahorrar* (*save*) with *gastar* (*spend*).",
      },
      {
        id: "clothes-uniform-shopping-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Spot the ONLY pair of sentences with **zero** tense, accent, or spelling errors.",
        options: [
          "Ayer pagé treinta euros por una gorra. Mañana me poneré mi chaqueta nueva.",
          "Ayer pagué treinta euros por una gorra. Mañana me pondre mi chaqueta nueva.",
          "Ayer pagué treinta euros por una gorra. Mañana me pondré mi chaqueta nueva.",
          "Ayer pagó treinta euros por una gorra. Mañana me pondré mi chaqueta nueva.",
        ],
        answerIndex: 2,
        hints: [
          "Check BOTH sentences: *-gar → -gué* in *yo* Preterite (**pagué**), and irregular Simple Future stem **pondr-** + accented **-é** (**me pondré**).",
          "Look closely at accents and subject consistency (*yo* in both clauses!).",
        ],
        explanation:
          "**Ayer pagué treinta euros por una gorra. Mañana me pondré mi chaqueta nueva** nails both *-gar → -gué* (**pagué**) and irregular Simple Future **me pondré** with its accent. The distractors fail on *pagé / poneré*, missing accent *pondre*, and *él/ella* *pagó*.",
      },
      {
        id: "clothes-uniform-shopping-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        question: "Read: *'Ayer devolví las sandalias que compré el lunes porque no me quedaron bien, así que el dependiente me devolvió el dinero en efectivo.'* What happened?",
        options: [
          "The customer returned Monday's sandals due to poor fit and received a cash refund.",
          "The customer exchanged Monday's sandals for a smaller size and paid by card.",
          "The shop assistant refused to refund the sandals because they were bought on Monday.",
          "The customer kept the sandals even though they felt slightly too tight.",
        ],
        answerIndex: 0,
        hints: [
          "Notice *devolver* appears twice: *devolví* (*I returned*) and *el dependiente me devolvió el dinero* (*the assistant gave me back the money*).",
          "Decode *no me quedaron bien* (*they did not fit me well*) and *en efectivo* (*in cash*).",
        ],
        explanation:
          "**Devolví** (*I returned*), **no me quedaron bien** (*they didn't fit well*), and **me devolvió el dinero en efectivo** (*refunded the money in cash*) describe a full cash return. Students often confuse *devolver* (*return/refund*) with *cambiar* (*exchange for another size*).",
      },
    ],
  },
];
