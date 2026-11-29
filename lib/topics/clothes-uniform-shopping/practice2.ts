import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER P3: Outfits, Agreement Rules & Balanced Uniform Debate
  // =========================================================================
  {
    id: "clothes-uniform-shopping-p3",
    title: "Written Paper 3 — Outfits, Agreement Rules & Balanced Uniform Debate",
    questions: [
      {
        id: "clothes-uniform-shopping-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "clothes-colours-agreement",
        strategy: "Put noun first, freeze compound shades, and drop the accent on marrones",
        marks: 3,
        question:
          "Translate into accurate Spanish:\n\n*I wear a plain pink blouse, dark green trousers and brown boots.*",
        modelAnswer:
          "Llevo una blusa rosa lisa, unos pantalones verde oscuro y unas botas marrones.",
        markScheme: [
          {
            point:
              "Verb *llevo* + feminine singular blouse with invariable *rosa* and agreeing *lisa* (*una blusa rosa lisa*).",
            keywords: ["blusa rosa lisa", "blusa lisa rosa"],
          },
          {
            point:
              "Trousers with invariable two-word colour shade (*unos pantalones verde oscuro* / *un pantalón verde oscuro*).",
            keywords: ["pantalones verde oscuro", "pantalon verde oscuro"],
          },
          {
            point:
              "Feminine plural boots with plural *marrones* (accent dropped: *unas botas marrones*).",
            keywords: ["botas marrones"],
          },
        ],
        hints: [
          "Remember **liso/a** agrees as a 4-form adjective (*lisa*), whereas **rosa** and compound **verde oscuro** stay invariable!",
          "Drop the written accent when making *marrón* plural (**marrones**).",
        ],
        commonError:
          "Writing *verdes oscuros* (over-agreeing a two-word shade), keeping the accent on *marrónes*, or forgetting to agree *liso → lisa* with *una blusa*.",
      },
      {
        id: "clothes-uniform-shopping-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "clothes-colours-agreement",
        strategy: "Use yo-go me pongo with accurate Spain-standard summer clothing genders",
        marks: 3,
        question:
          "Translate into accurate Spanish:\n\n*When it is hot I put on a purple swimsuit, sunglasses and white flip-flops.*",
        modelAnswer:
          "Cuando hace calor me pongo un bañador morado, gafas de sol y chanclas blancas.",
        markScheme: [
          {
            point:
              "Weather clause + *yo-go* reflexive Present (*Cuando hace calor me pongo*).",
            keywords: ["me pongo"],
          },
          {
            point:
              "Masculine singular swimsuit + agreeing 4-form purple (*un bañador morado*).",
            keywords: ["banador morado"],
          },
          {
            point:
              "Feminine plural beach accessories with colour agreement (*gafas de sol y chanclas blancas*).",
            keywords: ["chanclas blancas"],
          },
        ],
        hints: [
          "Use *Cuando hace calor* + *yo-go* verb **me pongo** (*ponerse*).",
          "*El bañador* is masculine singular (*morado*), while *las chanclas* is feminine plural (*blancas*).",
        ],
        commonError:
          "Writing *me pono* instead of *yo-go* *me pongo*, forgetting the *ñ* in *bañador*, or writing masculine *chanclas blancos*.",
      },
      {
        id: "clothes-uniform-shopping-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        strategy: "Audit singular la ropa, masc. el vestido, accents, and Spain plural jerséis",
        marks: 4,
        question:
          "Rewrite this faulty Spanish outfit paragraph correcting ALL FOUR grammar, gender, accent, or plural mistakes:\n\n*En invierno las ropas son muy caras, así que llevo una vestido azula marina, un chandal griso y unos jerseys rojos.*",
        modelAnswer:
          "En invierno la ropa es muy cara, así que llevo un vestido azul marino, un chándal gris y unos jerséis rojos.",
        markScheme: [
          {
            point:
              "Corrects *las ropas son muy caras* to always-singular **la ropa es muy cara**.",
            keywords: ["la ropa es muy cara"],
          },
          {
            point:
              "Corrects *una vestido azula marina* to masculine **un vestido** + invariable **azul marino**.",
            keywords: ["un vestido azul marino"],
          },
          {
            point:
              "Corrects *un chandal griso* to accented **chándal** + 2-form **gris**.",
            keywords: ["chandal gris"],
          },
          {
            point:
              "Corrects *unos jerseys* to Spain-standard plural **unos jerséis**.",
            keywords: ["jerseis rojos", "unos jerseis"],
          },
        ],
        hints: [
          "Fix the first trap immediately: **la ropa** is ALWAYS feminine singular (*es muy cara*)!",
          "Remember **el vestido** is masculine, **azul marino** stays invariable, and *gris* never takes *-o*.",
          "Include the written accents on **chándal** and Spain-standard plural **jerséis**.",
        ],
        commonError:
          "Missing the written accent on *chándal* or *jerséis*, leaving *las ropas son* plural, or turning invariable *azul marino* into *azul marina*.",
      },
      {
        id: "clothes-uniform-shopping-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        strategy: "Combine autumn/rainy vocab with invariable de + material/pattern and a reason",
        marks: 4,
        question:
          "Write **3 sentences** in Spanish describing what you pack for a rainy autumn trip to the mountains. Include:\n- a raincoat and a woollen hat (beanie, not a cap!) with accurate colours\n- a long-sleeved item with a pattern introduced by *de*\n- leather footwear with accurate plural colour agreement\n- a justified reason using *porque*.",
        modelAnswer:
          "Para la montaña en otoño llevo un chubasquero amarillo y un gorro negro de lana. También me pongo una camisa azul de manga larga de cuadros porque hace frío. Además, llevo unas botas marrones de cuero muy cómodas porque siempre llueve.",
        markScheme: [
          {
            point:
              "Names a raincoat (**chubasquero**) and/or woollen hat (**gorro**).",
            keywords: ["chubasquero", "gorro"],
          },
          {
            point:
              "Includes **de manga larga** alongside an invariable *de + pattern/material* phrase.",
            keywords: ["de manga larga"],
          },
          {
            point:
              "Names leather footwear (**botas / zapatos** + **de cuero**) with plural colour agreement.",
            keywords: ["de cuero"],
          },
          {
            point: "Justifies the outfit choices using **porque**.",
            keywords: ["porque"],
          },
        ],
        hints: [
          "Distinguish **el gorro** (*beanie/woollen hat*) from *la gorra* (*baseball cap*), and use **el chubasquero** for *raincoat*.",
          "Freeze **de manga larga**, **de cuadros / de rayas**, and **de cuero** without altering their endings.",
        ],
        commonError:
          "Writing *la gorra* instead of *el gorro*, altering *de manga larga* to *de manga largo*, or forgetting plural agreement on *botas marrones / negras*.",
      },
      {
        id: "clothes-uniform-shopping-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "clothes-colours-agreement",
        strategy: "Conjugate llevar in 3rd-person singular and chain invariable de phrases",
        marks: 3,
        question:
          "Translate into accurate Spanish:\n\n*For the wedding my brother wears a grey suit, a striped silk tie and a black leather belt.*",
        modelAnswer:
          "Para la boda mi hermano lleva un traje gris, una corbata de seda de rayas y un cinturón negro de cuero.",
        markScheme: [
          {
            point:
              "Third-person singular *llevar* + masculine grey suit (*mi hermano lleva un traje gris*).",
            keywords: ["lleva un traje gris"],
          },
          {
            point:
              "Feminine tie with invariable silk and striped phrases (*una corbata de seda de rayas* / *de rayas de seda*).",
            keywords: ["corbata de seda", "corbata de rayas"],
          },
          {
            point:
              "Masculine belt (accent on *cinturón*) with black and leather (*un cinturón negro de cuero*).",
            keywords: ["cinturon negro de cuero", "cinturon de cuero negro"],
          },
        ],
        hints: [
          "Subject is *mi hermano* (*él*) → **lleva** (not *llevo*!).",
          "Keep *de seda*, *de rayas*, and *de cuero* completely invariable, and remember the accent on **cinturón**.",
        ],
        commonError:
          "Writing *llevo* instead of *lleva* for *mi hermano*, dropping the accent on *cinturón*, or writing *de rayo* instead of *de rayas*.",
      },
      {
        id: "clothes-uniform-shopping-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        strategy: "Pair nosotros obligation (tenemos que llevar) with PE uniform vocabulary",
        marks: 3,
        question:
          "Translate into accurate Spanish:\n\n*In winter we have to wear a navy blue blazer and a striped tie, and for PE we wear a tracksuit.*",
        modelAnswer:
          "En invierno tenemos que llevar una chaqueta azul marino y una corbata de rayas, y para educación física llevamos un chándal.",
        markScheme: [
          {
            point:
              "*Nosotros* obligation structure + infinitive (*En invierno tenemos que llevar*).",
            keywords: ["tenemos que llevar"],
          },
          {
            point:
              "Navy blue blazer (invariable *azul marino*) and striped tie (*una chaqueta azul marino y una corbata de rayas*).",
            keywords: ["chaqueta azul marino"],
          },
          {
            point:
              "PE uniform clause with *llevamos* and accented *chándal* (*para educación física llevamos un chándal*).",
            keywords: ["chandal"],
          },
        ],
        hints: [
          "Check the subject: *we have to wear* = **tenemos que llevar**, and *we wear* = **llevamos**.",
          "Keep **azul marino** invariable after feminine *chaqueta*, and check accents on **educación física** and **chándal**.",
        ],
        commonError:
          "Using *tengo que* instead of *tenemos que*, turning *azul marino* into *azula marina*, or omitting the accent on *chándal*.",
      },
      {
        id: "clothes-uniform-shopping-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "school-uniform-debate",
        strategy: "Trigger the y → e radar before i- words and insert the personal a before people",
        marks: 4,
        question:
          "Translate into accurate Spanish, applying BOTH the **y → e** rule and the **personal a** rule:\n\n*From my point of view, school uniform is smart and uncomfortable; however, it avoids bullying and makes all students equal.*",
        modelAnswer:
          "Desde mi punto de vista, el uniforme escolar es elegante e incómodo; sin embargo, evita el acoso escolar e iguala a todos los alumnos.",
        markScheme: [
          {
            point:
              "Top-band opinion opener (*Desde mi punto de vista*).",
            keywords: ["desde mi punto de vista"],
          },
          {
            point:
              "Masculine agreement on *el uniforme* + *y → e* before *incómodo* (**elegante e incómodo**).",
            keywords: ["elegante e incomodo"],
          },
          {
            point:
              "Contrast connective + anti-bullying phrase (*sin embargo / no obstante* + **evita el acoso escolar**).",
            keywords: ["acoso escolar"],
          },
          {
            point:
              "Second *y → e* rule + **personal a** before people (**e iguala a todos los alumnos** / **e iguala a los alumnos**).",
            keywords: ["e iguala a todos los alumnos", "e iguala a los alumnos"],
          },
        ],
        hints: [
          "Every time *y* sits directly before a word starting with *i-* (*incómodo*, *iguala*), switch *y* to **e**!",
          "Remember **el uniforme** is masculine (*incómodo*, accent on *ó*), and *los alumnos* are people so insert **personal a** (*iguala a todos los alumnos*).",
        ],
        commonError:
          "Writing *y incómodo* or *y iguala*, forgetting the personal *a* (*iguala los alumnos*), or leaving out the accent on *incómodo*.",
      },
      {
        id: "clothes-uniform-shopping-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "school-uniform-debate",
        strategy: "Balance Por un lado… por otro lado… with authentic pros and cons",
        marks: 4,
        question:
          "Translate into accurate Spanish:\n\n*On the one hand, uniform promotes discipline and gives a good image of the school; on the other hand, it is too hot in a blazer and tie and it does not allow you to express your personality.*",
        modelAnswer:
          "Por un lado, el uniforme fomenta la disciplina y da una buena imagen del colegio; por otro lado, hace demasiado calor con chaqueta y corbata y no permite expresar tu personalidad.",
        markScheme: [
          {
            point:
              "Opening frame + pros (*Por un lado, el uniforme fomenta la disciplina y da una buena imagen del colegio*).",
            keywords: ["fomenta la disciplina", "buena imagen"],
          },
          {
            point: "Balancing contrast frame (**por otro lado**).",
            keywords: ["por otro lado"],
          },
          {
            point:
              "Weather verb *hacer* for heat (*hace demasiado calor con chaqueta y corbata*).",
            keywords: ["hace demasiado calor"],
          },
          {
            point:
              "Negative consequence about identity (**no permite expresar tu personalidad**).",
            keywords: ["no permite expresar", "personalidad"],
          },
        ],
        hints: [
          "Pair **Por un lado…** with **por otro lado…** and contract *de + el → del* in *del colegio*.",
          "Use **hacer** (*hace demasiado calor*) for heat — never *es calor* or *está calor*!",
          "Keep *expresar* in the infinitive straight after *no permite*.",
        ],
        commonError:
          "Writing *es demasiado calor* instead of *hace demasiado calor*, forgetting *de + el → del*, or writing *expresa* instead of infinitive *expresar*.",
      },
      {
        id: "clothes-uniform-shopping-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "school-uniform-debate",
        strategy: "Answer every bullet of a penfriend email with balanced pros, cons and a wish",
        marks: 5,
        question:
          "Your Spanish penfriend Lucía emails you: *«En mi instituto en Sevilla no llevamos uniforme. ¿Cómo es vuestro uniforme en Tanglin, qué está prohibido llevar, y qué cambiarías si pudieras?»*\n\nReply to Lucía in Spanish (**55–75 words**), answering ALL THREE of her questions and adding one pro and one con of wearing uniform.",
        modelAnswer:
          "Hola Lucía: En mi colegio tenemos que llevar una camisa azul claro, pantalones grises o una falda gris y zapatos negros. Además, está prohibido llevar maquillaje, joyas o gorras. Por un lado, el uniforme ahorra tiempo por la mañana e iguala a los alumnos. Sin embargo, hace demasiado calor en Singapur. Si pudiera cambiar mi uniforme, llevaría pantalones cortos cómodos y zapatillas blancas.",
        markScheme: [
          {
            point:
              "Describes compulsory Tanglin uniform items with accurate colour agreement.",
            keywords: ["tenemos que llevar", "tengo que llevar", "llevamos"],
          },
          {
            point:
              "Answers what is forbidden using **está prohibido llevar** + banned items.",
            keywords: ["esta prohibido"],
          },
          {
            point:
              "Gives a clear advantage of wearing uniform (*ahorra tiempo / iguala / acoso / buena imagen / marcas*).",
            keywords: ["ahorra tiempo", "iguala", "buena imagen", "acoso", "marcas", "disciplina"],
          },
          {
            point:
              "Balances with a disadvantage introduced by a contrast connective (*sin embargo / por otro lado / aunque / no obstante*).",
            keywords: ["sin embargo", "por otro lado", "no obstante", "aunque", "pero"],
          },
          {
            point:
              "Answers what they would change/wear instead (*Si pudiera… llevaría* or *Me gustaría llevar*).",
            keywords: ["si pudiera", "llevaria", "me gustaria", "cambiaria", "preferiria"],
          },
        ],
        hints: [
          "Tick off all three of Lucía's questions: (1) compulsory uniform, (2) *está prohibido llevar…*, (3) ideal change.",
          "Insert one quick *Por un lado… Sin embargo…* pair to hit top-band debate quality.",
          "Finish strongly with **Si pudiera cambiar mi uniforme, llevaría…** or **Me gustaría llevar…**.",
        ],
        commonError:
          "Forgetting to include *está prohibido* or missing either the pro or the con, or conjugating the verb after *está prohibido* (*está prohibido llevo*).",
      },
      {
        id: "clothes-uniform-shopping-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "school-uniform-debate",
        strategy: "Structure a top-band persuasive speech: Opener → 2 Pros → Contrast + 2 Cons → Rule → Verdict + Wish",
        marks: 6,
        question:
          "Write a persuasive speech in Spanish (**75–95 words**) for your Year 9 debate club titled *¿A favor o en contra del uniforme escolar?* You MUST include:\n- a high-impact opinion opener (e.g. *From my point of view* or *In my view*)\n- TWO advantages of uniform (including making students equal, with the personal *a*)\n- TWO disadvantages introduced by a contrast connective\n- one dress-code prohibition (*está prohibido*) and your view on it\n- your clear final verdict (in favour or against uniform)\n- an ideal-uniform wish (what you would like to wear instead).",
        modelAnswer:
          "A mi modo de ver, el debate sobre el uniforme escolar genera opiniones muy distintas. Por un lado, el uniforme ahorra tiempo por la mañana, evita la presión de las marcas e iguala a los alumnos. Además, da una buena imagen del colegio. No obstante, es demasiado caro para algunas familias y no permite expresar tu personalidad. En mi colegio está prohibido llevar vaqueros o gorras, lo cual me parece lógico. En conclusión, estoy a favor del uniforme, aunque me gustaría llevar ropa más ligera en verano.",
        markScheme: [
          {
            point:
              "Opens with a top-band opinion phrase (*A mi modo de ver / Desde mi punto de vista / En mi opinión*).",
            keywords: ["a mi modo de ver", "desde mi punto de vista", "en mi opinion"],
          },
          {
            point:
              "Includes *iguala a los alumnos* (with personal *a*) alongside a second distinct advantage.",
            keywords: ["iguala a los alumnos", "iguala a todos los alumnos"],
          },
          {
            point:
              "Presents disadvantages cleanly using a contrast connective (*No obstante / Sin embargo / Por otro lado*).",
            keywords: ["no obstante", "sin embargo", "por otro lado"],
          },
          {
            point:
              "Mentions a school dress-code rule using **está prohibido**.",
            keywords: ["esta prohibido"],
          },
          {
            point:
              "Delivers an explicit final verdict (**estoy a favor / estoy en contra**).",
            keywords: ["estoy a favor", "estoy en contra"],
          },
          {
            point:
              "Closes with an ideal-uniform wish (*me gustaría / llevaría / preferiría*).",
            keywords: ["me gustaria", "llevaria", "preferiria"],
          },
        ],
        hints: [
          "Plan three crisp moves: (1) Opener + Pros with *Además* and *e iguala a los alumnos*, (2) *No obstante / Sin embargo* + Cons + *está prohibido*, (3) Final verdict + wish.",
          "Double-check **estar** (*estoy a favor / en contra del uniforme*, NOT *soy* and NOT *de el*!).",
          "Keep masculine singular agreement on **el uniforme** (*caro, práctico, incómodo*).",
        ],
        commonError:
          "Writing *soy a favor / en contra*, omitting the personal *a* in *iguala a los alumnos*, or forgetting to contract *de + el → del*.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER P4: Shop Dialogues, Demonstratives & Multi-Tense Fashion
  // =========================================================================
  {
    id: "clothes-uniform-shopping-p4",
    title: "Written Paper 4 — Shop Dialogues, Demonstratives & Multi-Tense Fashion",
    questions: [
      {
        id: "clothes-uniform-shopping-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "shopping-demonstratives",
        strategy: "Match este, cuesta, and me lo llevo to masculine singular el jersey",
        marks: 3,
        question:
          "Translate into accurate Spanish:\n\n*How much does this wool jumper cost? It is a bargain; I'll take it.*",
        modelAnswer:
          "¿Cuánto cuesta este jersey de lana? Es una ganga; me lo llevo.",
        markScheme: [
          {
            point:
              "Singular *costar* + masculine singular near demonstrative + wool jumper (*¿Cuánto cuesta este jersey de lana?*).",
            keywords: ["cuanto cuesta este jersey"],
          },
          {
            point: "Authentic bargain expression (*Es una ganga*).",
            keywords: ["una ganga"],
          },
          {
            point:
              "Masculine singular direct object pronoun + *llevarse* (*me lo llevo*).",
            keywords: ["me lo llevo"],
          },
        ],
        hints: [
          "Remember masculine singular near demonstrative is **este** (NEVER *esto* before a noun!).",
          "Match singular **cuesta** and masculine singular **lo** (*me lo llevo*) to *el jersey*.",
        ],
        commonError:
          "Writing neuter *esto jersey*, omitting the accent on *¿Cuánto?*, or using *me la llevo* instead of masculine *me lo llevo*.",
      },
      {
        id: "clothes-uniform-shopping-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "shopping-demonstratives",
        strategy: "Pair far masculine plural esos with footwear sizing verb calzar",
        marks: 3,
        question:
          "Translate into accurate Spanish:\n\n*Good morning, I am looking for those black leather shoes. I take a size 40.*",
        modelAnswer:
          "Buenos días, busco esos zapatos negros de cuero. Calzo el cuarenta.",
        markScheme: [
          {
            point:
              "Polite greeting + *buscar* (*Buenos días, busco*).",
            keywords: ["busco"],
          },
          {
            point:
              "Masculine plural far demonstrative + black leather shoes (*esos zapatos negros de cuero*).",
            keywords: ["esos zapatos negros de cuero", "esos zapatos de cuero negros"],
          },
          {
            point:
              "Accurate Spanish footwear sizing (*Calzo el cuarenta / 40* or *Uso el número cuarenta / 40*).",
            keywords: ["calzo el cuarenta", "calzo el 40", "numero cuarenta", "numero 40"],
          },
        ],
        hints: [
          "'Those' (further away, masc. pl.) drops the *t* → **esos zapatos**.",
          "For shoe sizes, use **calzar** (*Calzo el cuarenta*) or **el número** — NEVER *la talla*!",
        ],
        commonError:
          "Using *estos* (*these*) instead of *esos* (*those*), or writing *llevo la talla 40* (clothes size) instead of *calzo el 40 / el número 40* (shoe size).",
      },
      {
        id: "clothes-uniform-shopping-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        strategy: "Agree fit adjective ancha with feminine camisa and ask politely with ¿Tiene…?",
        marks: 4,
        question:
          "Translate into accurate Spanish:\n\n*Can I try on this checked shirt? It is too baggy on me; do you have a smaller size?*",
        modelAnswer:
          "¿Puedo probarme esta camisa de cuadros? Me queda demasiado ancha; ¿tiene una talla más pequeña?",
        markScheme: [
          {
            point:
              "Trying on + feminine singular near demonstrative + checked shirt (*¿Puedo probarme esta camisa de cuadros?*).",
            keywords: ["probarme esta camisa de cuadros", "me puedo probar esta camisa"],
          },
          {
            point:
              "Singular *quedar* + invariable *demasiado* + feminine singular *ancha* (*Me queda demasiado ancha*).",
            keywords: ["me queda demasiado ancha"],
          },
          {
            point: "Polite *usted* shop question (*¿tiene…?*).",
            keywords: ["tiene"],
          },
          {
            point:
              "Clothes size (*una talla*) + smaller (*más pequeña*, with accent on *más*).",
            keywords: ["talla mas pequena"],
          },
        ],
        hints: [
          "Agree **esta** and fit adjective **ancha** with feminine singular *la camisa* (while keeping adverb *demasiado* unchanged!).",
          "Use **una talla más pequeña** (with accent on *más*) for clothes sizes.",
        ],
        commonError:
          "Writing masculine *ancho* (especially if the speaker is male), writing *demasiada ancha*, or confusing *estrecha* (*tight*) with *ancha* (*baggy*).",
      },
      {
        id: "clothes-uniform-shopping-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        strategy: "Run the 4-way shop audit: plural costar, este vs esto, talla vs número, and quedar",
        marks: 4,
        question:
          "Error-detective challenge! Write the **4 corrected Spanish sentences** fixing every demonstrative, sizing, verb, or agreement mistake:\n(a) *¿Cuánto cuesta esos zapatos negros?*\n(b) *Prefiero esto abrigo negra.*\n(c) *Busco una camisa en un número mediano.*\n(d) *Estas botas marrones me queda demasiado estrechos.*",
        modelAnswer:
          "1. ¿Cuánto cuestan esos zapatos negros?\n2. Prefiero este abrigo negro.\n3. Busco una camisa en una talla mediana.\n4. Estas botas marrones me quedan demasiado estrechas.",
        markScheme: [
          {
            point:
              "Corrects (a) to plural **¿Cuánto cuestan** to match *esos zapatos negros*.",
            keywords: ["cuanto cuestan"],
          },
          {
            point:
              "Corrects (b) from neuter *esto* and feminine *negra* to masculine **este abrigo negro**.",
            keywords: ["este abrigo negro", "este abrigo"],
          },
          {
            point:
              "Corrects (c) from shoe-size *número* to feminine clothes-size **una talla mediana**.",
            keywords: ["una talla mediana", "talla mediana"],
          },
          {
            point:
              "Corrects (d) to plural **me quedan** and feminine plural **estrechas** matching *estas botas*.",
            keywords: ["quedan demasiado estrechas"],
          },
        ],
        hints: [
          "Check singular vs plural verbs on *costar* (*cuestan*) and *quedar* (*quedan*) with plural items.",
          "Never place neuter *esto* before a noun (*este abrigo negro*); use feminine **una talla** for shirts and match feminine plural **estrechas** to *las botas*.",
        ],
        commonError:
          "Fixing *me queda* to *me quedan* in (d) while forgetting to change masculine *estrechos* to feminine plural *estrechas* for *las botas*, or leaving *mediano* masculine after *una talla*.",
      },
      {
        id: "clothes-uniform-shopping-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "shopping-demonstratives",
        strategy: "Carry out an authentic Spain shoe-shop dialogue echoing feminine plural las botas",
        marks: 5,
        question:
          "Write a **5–6 line Spanish dialogue** in a shoe shop in Salamanca between a shop assistant (*Dependienta*) and a customer (*Cliente*). You MUST include:\n- asking for brown boots using a far demonstrative (*esas*)\n- stating the shoe size using *calzar* or *número*\n- saying the first pair is too tight (*estrechas*) and asking to try another pair\n- mentioning the sales/discount and the plural price (*cuestan*)\n- deciding to buy them (*me las llevo*) and asking to pay in cash (*en efectivo*).",
        modelAnswer:
          "Dependienta: Buenos días, ¿en qué puedo ayudarle?\nCliente: Busco esas botas marrones de cuero. Calzo el treinta y nueve.\nDependienta: Aquí tiene. ¿Qué tal le quedan?\nCliente: Me quedan demasiado estrechas; ¿tiene un número más grande para probármelas?\nDependienta: Sí, el cuarenta, y hoy están de rebajas con un descuento del veinte por ciento: cuestan cincuenta euros.\nCliente: ¡Qué ganga! Me quedan genial, así que me las llevo. ¿Puedo pagar en efectivo?",
        markScheme: [
          {
            point:
              "Uses far feminine plural demonstrative + brown boots (*esas botas marrones*).",
            keywords: ["esas botas marrones", "esas botas de cuero"],
          },
          {
            point:
              "States shoe size accurately with *calzar* or *número*.",
            keywords: ["calzo", "numero"],
          },
          {
            point:
              "Comments on tight fit (**estrechas**) and asks to try on (*probármelas / probarme*).",
            keywords: ["estrechas"],
          },
          {
            point:
              "Mentions sales/discount and plural *costar* (**cuestan**).",
            keywords: ["cuestan", "rebajas", "descuento"],
          },
          {
            point:
              "Buys them with feminine plural pronoun (**me las llevo**) and asks to pay **en efectivo**.",
            keywords: ["me las llevo", "en efectivo"],
          },
        ],
        hints: [
          "Keep feminine plural echoing across *esas botas marrones*, *me quedan estrechas*, *probármelas*, and *me las llevo*!",
          "Use **en efectivo** (NOT *con efectivo*) for paying in cash.",
        ],
        commonError:
          "Writing *me los llevo* instead of feminine plural *me las llevo* for *las botas*, or mixing up *con tarjeta* and *en efectivo*.",
      },
      {
        id: "clothes-uniform-shopping-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        strategy: "Chain fui, -car → -qué, regular me probé, and -gar → -gué in the Preterite",
        marks: 4,
        question:
          "Translate into accurate Spanish using the **Preterite**:\n\n*Last Saturday I went shopping in the sales, I looked for a red scarf, I tried on a cotton shirt and I paid twenty-five euros.*",
        modelAnswer:
          "El sábado pasado fui de compras en las rebajas, busqué una bufanda roja, me probé una camisa de algodón y pagué veinticinco euros.",
        markScheme: [
          {
            point:
              "Time marker + *ir de compras* Preterite (*El sábado pasado fui de compras en las rebajas*, no accent on *fui*).",
            keywords: ["fui de compras"],
          },
          {
            point:
              "Accurate *-car → -qué* Preterite for *buscar* (*busqué una bufanda roja*).",
            keywords: ["busque"],
          },
          {
            point:
              "Regular Preterite of *probarse* without stem change + cotton shirt (*me probé una camisa de algodón*).",
            keywords: ["me probe"],
          },
          {
            point:
              "Accurate *-gar → -gué* Preterite for *pagar* (*pagué veinticinco euros*).",
            keywords: ["pague"],
          },
        ],
        hints: [
          "Apply both spelling shields in the *yo* Preterite: *buscar → **busqué*** and *pagar → **pagué***.",
          "Remember **me probé** has NO *o → ue* stem change in the Preterite, and **fui** has NO written accent!",
        ],
        commonError:
          "Writing *buscé / pagé*, adding an accent to *fuí*, or inventing stem-changed *me pruebé*.",
      },
      {
        id: "clothes-uniform-shopping-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "outfits-across-tenses",
        strategy: "Shift five Present fashion verbs cleanly into the Preterite without false stem changes",
        marks: 4,
        question:
          "Rewrite this Present-tense shopping routine into the **Preterite** (past), changing *Normalmente* to *Ayer* and keeping every subject identical:\n\n*Normalmente me pongo unos vaqueros, busco gangas en el centro comercial, compro dos camisetas que cuestan veinte euros y pago con tarjeta.*",
        modelAnswer:
          "Ayer me puse unos vaqueros, busqué gangas en el centro comercial, compré dos camisetas que costaron veinte euros y pagué con tarjeta.",
        markScheme: [
          {
            point:
              "Irregular *yo* Preterite of *ponerse* (**me puse**, stem *pus-*, no accent).",
            keywords: ["me puse"],
          },
          {
            point:
              "*-car → -qué* Preterite of *buscar* (**busqué**).",
            keywords: ["busque"],
          },
          {
            point:
              "Plural Preterite of *costar* without *o → ue* stem change (**costaron** matching *dos camisetas*).",
            keywords: ["costaron"],
          },
          {
            point:
              "*-gar → -gué* Preterite of *pagar* (**pagué**).",
            keywords: ["pague"],
          },
        ],
        hints: [
          "Convert ALL FIVE verbs: *me pongo → **me puse***, *busco → **busqué***, *compro → **compré***, *cuestan → **costaron***, *pago → **pagué***.",
          "Do NOT keep *ue* in *costaron* and do NOT put an accent on *me puse*!",
        ],
        commonError:
          "Writing regularised *me poní*, keeping the Present stem in fake *cuestaron*, or forgetting the *u* in *busqué / pagué*.",
      },
      {
        id: "clothes-uniform-shopping-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        strategy: "Contrast voy a + infinitive (Immediate Future) with irregular pondr- and regular Simple Future",
        marks: 4,
        question:
          "Translate into accurate Spanish using **Immediate Future** for the first two verbs and **Simple Future** for the final two verbs:\n\n*This Saturday I am going to go shopping with my sister, I am going to look for a smart dress, and for the birthday party I will put on a silk scarf and I will wear black boots.*",
        modelAnswer:
          "Este sábado voy a ir de compras con mi hermana, voy a buscar un vestido elegante, y para la fiesta de cumpleaños me pondré una bufanda de seda y llevaré unas botas negras.",
        markScheme: [
          {
            point:
              "Immediate Future of *ir de compras* keeping *a* (**voy a ir de compras**).",
            keywords: ["voy a ir de compras"],
          },
          {
            point:
              "Immediate Future of *buscar* + masculine smart dress (**voy a buscar un vestido elegante**).",
            keywords: ["voy a buscar un vestido elegante", "voy a buscar"],
          },
          {
            point:
              "Irregular *yo* Simple Future of *ponerse* (**me pondré**, stem *pondr-* + accented *-é*).",
            keywords: ["me pondre"],
          },
          {
            point:
              "Regular *yo* Simple Future of *llevar* + feminine plural boots (**llevaré unas botas negras**).",
            keywords: ["llevare"],
          },
        ],
        hints: [
          "Keep all three words in **voy a ir** and remember **el vestido** is masculine (*un vestido elegante*).",
          "Use irregular Simple Future stem **pondr-** (**me pondré**) and accented **-é** on both **me pondré** and **llevaré**.",
        ],
        commonError:
          "Dropping *a* (*voy ir*), writing fake regularised *me poneré*, or using feminine *una vestido*.",
      },
      {
        id: "clothes-uniform-shopping-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        strategy: "Write an authentic sales review weaving Preterite costar/quedar with Simple Future",
        marks: 5,
        question:
          "Write a customer review in Spanish (**60–75 words**) of a clothes shop you visited during the winter sales (*las rebajas de invierno*). Include:\n- when you went and what you looked for (*Preterite*)\n- one bargain you bought and its exact price (*costó / costaron*)\n- one item you tried on that did not fit (*me quedó / me quedaron*) and why\n- how you paid and your view on designer brands\n- whether you will return (*volveré / iré*) in the future (*Simple Future*).",
        modelAnswer:
          "El sábado pasado fui de compras a una tienda de ropa en Madrid durante las rebajas de invierno y busqué ropa de abrigo. Encontré un jersey de lana verde que solo costó veinte euros; ¡fue una ganga increíble! También me probé esos pantalones grises, pero me quedaron demasiado cortos, así que no me los llevé. Al final pagué con tarjeta en la caja. Aunque no me importan las marcas caras, el mes próximo volveré a esta tienda y compraré unas botas de cuero.",
        markScheme: [
          {
            point:
              "Narrates the past sales visit and searching in the Preterite (*fui de compras / busqué*).",
            keywords: ["fui de compras", "busque"],
          },
          {
            point:
              "Mentions a bargain purchase with Preterite *costar* (*costó / costaron* + *ganga*).",
            keywords: ["costo", "costaron"],
          },
          {
            point:
              "Describes trying on an item and why it did not fit (*me probé* + *me quedó / me quedaron*).",
            keywords: ["me quedo", "me quedaron", "me probe"],
          },
          {
            point:
              "States payment method (*con tarjeta / en efectivo*) and an opinion on brands (*marcas*).",
            keywords: ["con tarjeta", "en efectivo"],
          },
          {
            point:
              "Concludes with a Simple Future verb (*volveré / iré / compraré / buscaré*).",
            keywords: ["volvere", "ire", "comprare", "buscare"],
          },
        ],
        hints: [
          "Anchor past actions with *El sábado pasado / Durante las rebajas* and watch *costó* (sg.) vs *costaron* (pl.).",
          "Make sure fit adjectives agree with the garment (*esos pantalones… me quedaron demasiado cortos*).",
          "Close with a clean accented Simple Future verb (**volveré / compraré**).",
        ],
        commonError:
          "Using singular *me quedó* with plural *pantalones / zapatillas*, forgetting *-gar → -gué* on *pagué*, or omitting the written accent on *volveré / compraré*.",
      },
      {
        id: "clothes-uniform-shopping-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "outfits-across-tenses",
        strategy: "Weave all 4 Year 9 tenses with time markers, returns vocab and fashion justifications",
        marks: 6,
        question:
          "Top-Band 4-Tense Fashion Profile (**85–105 words**): Write an entry for a Spanish youth magazine titled *Mi armario ayer, hoy y mañana*. You MUST cover all six points:\n1. What you normally wear at school vs at weekends (*Present* with colours and a material/pattern)\n2. Your justified opinion on designer brands (*marcas*) and comfortable vs smart style\n3. A recent shopping trip where you bought at least two items (*Preterite*, including *fui, busqué, pagué* or *costaron*)\n4. One item you had to return or exchange because of size or fit (*devolví / cambié*)\n5. What you are going to wear to an upcoming family celebration (*Immediate Future*)\n6. How your fashion habits will change in the future (*Simple Future*, including *me pondré* or *ahorraré*).",
        modelAnswer:
          "De lunes a viernes tengo que llevar el uniforme escolar, pero los fines de semana suelo llevar camisetas lisas de algodón, vaqueros azules y zapatillas blancas. Prefiero la ropa deportiva y cómoda porque no me importan las marcas caras. El mes pasado fui de compras al centro comercial, busqué ofertas en las rebajas y compré dos jerséis de lana que solo costaron treinta euros; pagué en efectivo. Sin embargo, ayer devolví una chaqueta negra porque me quedaba demasiado estrecha. Para la cena familiar de este sábado voy a ponerme un vestido azul marino. En el futuro ahorraré más dinero y me pondré ropa más elegante para las ocasiones especiales.",
        markScheme: [
          {
            point:
              "Contrasts habitual school and weekend clothes in the Present with colours and a material/pattern.",
            keywords: ["suelo llevar", "llevo", "de algodon", "de lana", "de rayas", "de cuadros"],
          },
          {
            point:
              "Gives a justified opinion on designer brands (*marcas*) and personal style.",
            keywords: ["marcas", "comoda", "comodo", "deportiva", "deportivo"],
          },
          {
            point:
              "Narrates a past shopping trip with accurate Preterite verbs (*fui, busqué, compré, costaron, pagué*).",
            keywords: ["fui de compras", "busque", "compre", "costaron", "pague"],
          },
          {
            point:
              "Describes returning or exchanging an item due to poor fit (*devolví / cambié*).",
            keywords: ["devolvi", "cambie", "devolver", "cambiar"],
          },
          {
            point:
              "Uses Immediate Future (**voy a ponerme / voy a llevar**) for an upcoming celebration.",
            keywords: ["voy a ponerme", "me voy a poner", "voy a llevar"],
          },
          {
            point:
              "Closes with Simple Future habits (**ahorraré / me pondré / compraré / llevaré**).",
            keywords: ["me pondre", "ahorrare", "comprare", "llevare"],
          },
        ],
        hints: [
          "Structure into three clear time frames: **Today** (*De lunes a viernes / los fines de semana*), **Past** (*El mes pasado / ayer*), and **Future** (*Este sábado / En el futuro*).",
          "Show off top-band accuracy: **jerséis de lana**, **costaron**, **pagué en efectivo**, **un vestido azul marino**, and **me pondré**.",
          "Proofread every accent mark (*algodón, cómoda, busqué, compré, jerséis, pagué, devolví, sábado, ahorraré, pondré*).",
        ],
        commonError:
          "Blending Immediate Future and Simple Future into a single tense, treating *la ropa* as plural, or slipping into *me poneré* instead of irregular *me pondré*.",
      },
    ],
  },
];
