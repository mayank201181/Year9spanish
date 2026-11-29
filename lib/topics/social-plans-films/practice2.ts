import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER P3 — Arranging Meetings, Polite Excuses & Cinema Opinions
  // =========================================================================
  {
    id: "social-plans-films-p3",
    title: "Written Paper 3 — Arranging Meetings, Polite Excuses & Cinema Opinions",
    questions: [
      {
        id: "social-plans-films-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "arranging-a-meeting",
        strategy: "Apply the 4-slot ¿Quedamos? formula with exact time and place",
        marks: 3,
        question:
          "Translate into accurate Spain-standard Spanish (use *quedar* and *la estación*):\n\n*Shall we meet on Friday at 6:15 in the afternoon opposite the station?*",
        modelAnswer:
          "¿Quedamos el viernes a las seis y cuarto de la tarde enfrente de la estación?",
        markScheme: [
          {
            point: "Non-reflexive invitation *¿Quedamos* + lowercase day *el viernes* (no *en*).",
            keywords: ["quedamos el viernes", "quedamos"],
          },
          {
            point: "Exact clock time *a las seis y cuarto de la tarde* (with *de*, not *por*).",
            keywords: ["seis y cuarto de la tarde", "a las seis y cuarto"],
          },
          {
            point: "Meeting point *enfrente de la estación* (uncontracted feminine *de la*).",
            keywords: ["enfrente de la estacion"],
          },
        ],
        hints: [
          "Use non-reflexive *Quedamos* + *el viernes* (never *en viernes* and never capitalised).",
          "After a specific clock hour, use *a las seis y cuarto **de la tarde*** and *enfrente de la estación*.",
        ],
        commonError:
          "Writing *¿Nos quedamos?* ('shall we stay?'), *en viernes*, *por la tarde* after a specific clock hour, or confusing *enfrente de* (opposite) with *delante de* (in front of).",
      },
      {
        id: "social-plans-films-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "arranging-a-meeting",
        strategy: "Audit contractions, days of the week, and singular 1 o'clock",
        marks: 3,
        question:
          "A student sent this Spanish message containing **three grammar mistakes**:\n\n*«¿Quieres ir a el centro comercial en sábado a las una y media?»*\n\nRewrite the complete sentence in Spanish with all three mistakes corrected.",
        modelAnswer:
          "¿Quieres ir al centro comercial el sábado a la una y media?",
        markScheme: [
          {
            point: "Contracts *a + el* into *al centro comercial*.",
            keywords: ["al centro comercial"],
          },
          {
            point: "Replaces *en sábado* with *el sábado* (lowercase, accent on *á*).",
            keywords: ["el sabado"],
          },
          {
            point: "Fixes singular one o'clock to *a la una y media*.",
            keywords: ["a la una y media"],
          },
        ],
        hints: [
          "Check three rules in order: *a + el → al*, *el + day* (no *en*), and singular *a la una*.",
          "Keep *y media* (:30) unchanged — only the plural article *las* before *una* is wrong.",
        ],
        commonError:
          "Spotting *al centro comercial* and *el sábado* while missing plural *a las una* instead of singular **a la una**.",
      },
      {
        id: "social-plans-films-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "accepting-making-excuses",
        strategy: "Combine an enthusiastic acceptance with time question and place",
        marks: 3,
        question:
          "Your friend texts: *«¿Te gustaría ir a tomar un helado esta tarde?»*\n\nWrite a natural **2-sentence Spanish reply** that:\n1. Accepts enthusiastically (with inverted exclamation marks)\n2. Asks what time to meet\n3. Suggests meeting next to the park (*al lado de* + *el parque*)",
        modelAnswer:
          "¡Sí, me encantaría! ¡Qué buena idea! ¿A qué hora quedamos? Podemos quedar al lado del parque.",
        markScheme: [
          {
            point: "Enthusiastic acceptance phrase (*¡Sí, me encantaría! / ¡Vale, qué buena idea! / ¡Genial! / ¡Claro que sí!*).",
            keywords: [
              "me encantaria",
              "que buena idea",
              "vale",
              "genial",
              "claro que si",
              "por supuesto",
              "de acuerdo",
            ],
          },
          {
            point: "Asks what time to meet using *¿A qué hora…?*",
            keywords: ["a que hora"],
          },
          {
            point: "Proposes meeting next to the park with double contraction *al lado del parque*.",
            keywords: ["al lado del parque"],
          },
        ],
        hints: [
          "Open with *¡Sí, me encantaría!* or *¡Vale, qué buena idea!* and ask *¿A qué hora quedamos?*",
          "Remember *al lado de + el parque* contracts both *a + el* and *de + el* → *al lado del parque*.",
        ],
        commonError:
          "Omitting the preposition *a* in *¿A qué hora?*, leaving *de el parque* uncontracted, or dropping inverted *¡ ¿* marks.",
      },
      {
        id: "social-plans-films-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Lock every verb after a modal into the infinitive",
        marks: 4,
        question:
          "Translate into accurate Spain-standard Spanish:\n\n*What a shame! I would like to go out tonight, but I have to tidy my bedroom and wash the dishes. Perhaps another day.*",
        modelAnswer:
          "¡Qué pena! Me gustaría salir esta noche, pero tengo que ordenar mi dormitorio y lavar los platos. Quizá otro día.",
        markScheme: [
          {
            point: "Exclamation of regret *¡Qué pena!* (with accent on *qué* and inverted *¡*).",
            keywords: ["que pena"],
          },
          {
            point: "Polite conditional *Me gustaría salir esta noche* (infinitive *salir*, no *que*).",
            keywords: ["me gustaria salir", "esta noche"],
          },
          {
            point: "Both chores in the infinitive after *tengo que*: *ordenar mi dormitorio* (or *cuarto*) and *lavar los platos*.",
            keywords: ["tengo que ordenar", "lavar los platos"],
          },
          {
            point: "Polite closing alternative *Quizá otro día* (accents on *á* and *í*).",
            keywords: ["quiza otro dia", "quizas otro dia"],
          },
        ],
        hints: [
          "Start with *¡Qué pena!* + *Me gustaría* + infinitive *salir* (no *que* after *gustaría*).",
          "Keep BOTH chores after *tengo que* in the infinitive (*ordenar* and *lavar*), and finish with *Quizá otro día*.",
        ],
        commonError:
          "Conjugating the second chore after *y* (*✗ y lavo los platos*), dropping *que* after *tengo*, or omitting the accent on *Qué* and *Quizá*.",
      },
      {
        id: "social-plans-films-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Build a full Sandwich Refusal with personal a and a counter-plan",
        marks: 4,
        question:
          "Your cousin invites you to the cinema on Thursday afternoon, but you cannot go. Write a polite **2–3 sentence Spanish reply** including:\n1. A polite apology and saying you cannot go on Thursday afternoon\n2. Looking after a family member (using *tengo que cuidar* + personal *a*)\n3. A second obligation about studying for a school test\n4. A friendly counter-proposal for Saturday",
        modelAnswer:
          "Lo siento mucho, pero el jueves por la tarde no puedo ir al cine porque tengo que cuidar a mi hermano pequeño y estudiar para un examen de ciencias. ¿Qué tal el sábado por la tarde?",
        markScheme: [
          {
            point: "Polite apology plus refusal (*Lo siento / ¡Qué pena!* + *no puedo*) referencing Thursday.",
            keywords: ["lo siento", "que pena", "no puedo"],
          },
          {
            point: "Obligation *tengo que cuidar a* with mandatory personal *a* before a family member.",
            keywords: ["cuidar a mi", "cuidar a mis"],
          },
          {
            point: "Second obligation in the infinitive (*estudiar para un examen / repasar para un examen*).",
            keywords: ["estudiar para un examen", "estudiar para el examen", "repasar para", "estudiar"],
          },
          {
            point: "Friendly counter-proposal suggesting Saturday (*¿Qué tal el sábado? / ¿Podemos quedar el sábado?*).",
            keywords: ["el sabado", "que tal el sabado", "podemos quedar el sabado", "quedamos el sabado"],
          },
        ],
        hints: [
          "Follow the Sandwich Refusal: *Lo siento, el jueves por la tarde no puedo…* + *porque tengo que…* + *¿Qué tal el sábado?*",
          "Do not forget the **personal a** right before your family member (*cuidar **a** mi hermano / hermana / abuela*) and keep *estudiar* in the infinitive.",
        ],
        commonError:
          "Omitting the personal *a* (*✗ cuidar mi hermano*), conjugating *estudio* instead of infinitive *estudiar*, or writing *en jueves / en sábado*.",
      },
      {
        id: "social-plans-films-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Contrast non-reflexive quedar with reflexive quedarse",
        marks: 3,
        question:
          "Write **two linked Spanish sentences** (or one compound sentence with *pero*) showing the exact difference between **quedar** (*to meet up*) and **quedarse** (*to stay*):\n1. Say that this afternoon you are meeting a friend at a place using a **del** contraction (*delante del / enfrente del / al lado del*)\n2. Contrast with tonight, when you are staying at home because you are tired",
        modelAnswer:
          "Esta tarde quedo con mi amiga delante del cine a las cinco, pero esta noche me quedo en casa porque estoy cansado.",
        markScheme: [
          {
            point: "Uses non-reflexive *quedo con* (or *quedamos con*) for meeting a friend.",
            keywords: ["quedo con", "quedamos con"],
          },
          {
            point: "Includes an accurate *de + el → del* place phrase (*delante del / enfrente del / al lado del / detrás del*).",
            keywords: ["delante del", "enfrente del", "al lado del", "detras del", "entrada del"],
          },
          {
            point: "Uses reflexive *me quedo en casa* plus *estoy cansado / cansada*.",
            keywords: ["me quedo en casa", "cansado", "cansada"],
          },
        ],
        hints: [
          "Use **quedo con…** (no *me*!) for meeting up, and **me quedo en casa** (with *me*!) for staying at home.",
          "Pair a masculine place (*el cine, el parque, el centro comercial, el estadio*) with *del* and use *estoy cansado/a*.",
        ],
        commonError:
          "Reversing the reflexive pronoun (*✗ me quedo con mi amigo* / *✗ quedo en casa*) or writing *soy cansado* instead of *estoy cansado*.",
      },
      {
        id: "social-plans-films-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Agree plural verbs, articles, adjectives, and dar miedo",
        marks: 4,
        question:
          "Translate into accurate Spanish (pay close attention to compulsory articles, plural verb endings, and adjective agreement):\n\n*I love animated films because the characters are fun, although I cannot stand horror films because they scare me.*",
        modelAnswer:
          "Me encantan las películas de animación porque los personajes son divertidos, aunque no soporto las películas de terror porque me dan miedo.",
        markScheme: [
          {
            point: "Plural *Me encantan* + compulsory article *las películas de animación*.",
            keywords: ["me encantan las peliculas de animacion"],
          },
          {
            point: "Masculine plural agreement: *los personajes son divertidos* (or *entretenidos*).",
            keywords: ["los personajes son divertidos", "los personajes son entretenidos"],
          },
          {
            point: "Contrast connective *aunque* + *no soporto las películas de terror* (with article *las*).",
            keywords: ["aunque no soporto las peliculas de terror", "no soporto las peliculas de terror"],
          },
          {
            point: "Plural idiom *me dan miedo* agreeing with *las películas de terror*.",
            keywords: ["me dan miedo"],
          },
        ],
        hints: [
          "Include the definite article *las* before BOTH genres (*las películas de animación* and *las películas de terror*).",
          "Check plural agreement on *encantan*, *los personajes son divertidos*, and *me dan miedo* (not singular *da miedo*!).",
        ],
        commonError:
          "Dropping *las* before plural genres, writing singular *me encanta* or *me da miedo*, or using *hacer miedo* instead of **dar miedo**.",
      },
      {
        id: "social-plans-films-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Compare three genres with preferir… a… and named cinema features",
        marks: 4,
        question:
          "Write a short Spanish paragraph (**3 sentences**) comparing **three different film genres** (e.g. comedies, historical films, documentaries, action, sci-fi). You must include:\n1. One preference using *preferir … a …*\n2. One explicit comparative (*más … que*, *menos … que*, or *mejores que*)\n3. At least TWO specific cinema features (*el argumento, el guion, la banda sonora, los efectos especiales, los actores, el final*)\n4. At least TWO vivid, accurately agreed film adjectives (avoid *buena/mala*)",
        modelAnswer:
          "Prefiero las comedias a las películas históricas porque los actores son más divertidos y el argumento es entretenido. Además, en mi opinión los documentales son mejores que las películas de terror porque el guion es más original y la banda sonora es impresionante. Por eso siempre veo comedias o documentales los fines de semana.",
        markScheme: [
          {
            point: "Accurate *preferir … a …* comparison with definite articles.",
            keywords: ["prefiero las", "prefiero los", "prefiero el", "prefiero la"],
          },
          {
            point: "Explicit comparative structure (*más … que*, *menos … que*, *mejores que*, or *peores que*).",
            keywords: ["mas ", "menos ", "mejores que", "mejor que", "peores que", "peor que"],
          },
          {
            point: "Names specific cinema elements (*argumento, guion, banda sonora, efectos especiales, actores, protagonista, final*).",
            keywords: ["argumento", "guion", "banda sonora", "efectos especiales", "actores", "protagonista", "final"],
          },
          {
            point: "Uses vivid, accurately agreed film adjectives beyond *bueno/malo*.",
            keywords: [
              "divertidos",
              "divertidas",
              "entretenido",
              "entretenida",
              "entretenidas",
              "original",
              "originales",
              "impresionante",
              "impresionantes",
              "emocionante",
              "emocionantes",
              "conmovedora",
              "conmovedor",
              "inolvidable",
              "aburridas",
              "predecibles",
            ],
          },
        ],
        hints: [
          "Remember *preferir* changes *e→ie* (*Prefiero*) and takes **a** (never *que*!), while *mejores que* uses **que**.",
          "Check gender/number on every adjective: *el argumento es entretenido* (m. sg.), *los actores son divertidos* (m. pl.), *la banda sonora es impresionante* (f. sg.).",
        ],
        commonError:
          "Writing *prefiero … que …* instead of **prefiero … a …**, writing *más buenas* instead of **mejores**, or using the false friend *excitante* instead of **emocionante**.",
      },
      {
        id: "social-plans-films-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "accepting-making-excuses",
        strategy: "Fix por qué/porque, modal que, personal a, and contractions together",
        marks: 4,
        question:
          "A Year 9 student wrote this mini-dialogue with **four grammar mistakes** (involving *por qué / porque*, modal *que*, personal *a*, and contractions):\n\n*«¿Porque no puedes que venir a el estadio? — Por qué tengo cuidar mi abuela, pasear a el perro.»*\n\nRewrite the complete 2-line dialogue in natural Spanish (joining the two chores with *y*) with every mistake fixed.",
        modelAnswer:
          "¿Por qué no puedes venir al estadio? — Porque tengo que cuidar a mi abuela y pasear al perro.",
        markScheme: [
          {
            point: "Fixes question word to *¿Por qué* and removes illegal *que* after *puedes* (*puedes venir*).",
            keywords: ["por que no puedes venir", "puedes venir al estadio"],
          },
          {
            point: "Fixes answer conjunction to *Porque* and restores mandatory *que* after *tengo* (*Porque tengo que*).",
            keywords: ["porque tengo que"],
          },
          {
            point: "Adds mandatory personal *a* before a specific person (*cuidar a mi abuela*).",
            keywords: ["cuidar a mi abuela"],
          },
          {
            point: "Contracts *a + el* into *al* in *al estadio* and *pasear al perro*.",
            keywords: ["pasear al perro", "al estadio"],
          },
        ],
        hints: [
          "Question 'Why?' = **¿Por qué?** (two words, accent); answer 'Because' = **Porque** (one word, no accent).",
          "Apply T-Q vs P-Q-D (*puedes venir*, zero *que*; *tengo que cuidar*, mandatory *que*), add personal *a* before *mi abuela*, and contract both *a + el* phrases into **al**.",
        ],
        commonError:
          "Swapping *Por qué* and *Porque*, forgetting that *poder* takes zero *que* while *tener* needs *que*, or missing one of the two *a + el → al* contractions.",
      },
      {
        id: "social-plans-films-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "film-genres-opinions",
        strategy: "Structure a justified cinema forum post with contrast and comparisons",
        marks: 5,
        question:
          "Write a Spanish cinema-forum post (**55–75 words**) titled *«¿VOSE o películas dobladas?»* sharing your viewing habits and tastes. Include:\n1. Whether you prefer *VOSE* or *películas dobladas* and why\n2. One genre you love (*me encantan las…*) with a vivid adjective (avoid *excitante*!)\n3. One genre you dislike (*odio / no soporto*) with a justified reason (*dar miedo / ser aburridas / predecibles*)\n4. A clear comparison using *mejores que* or *más … que*\n5. At least one specific cinema feature (*banda sonora, efectos especiales, subtítulos, guion, actores*)",
        modelAnswer:
          "En mi opinión, prefiero las películas en VOSE a las películas dobladas porque los subtítulos me ayudan a aprender idiomas y escucho las voces reales de los actores. Me encantan las películas de aventuras porque el argumento es emocionante y la banda sonora es inolvidable. Sin embargo, odio las películas de terror porque me dan miedo y a menudo son predecibles. Para mí, las comedias son mejores que el cine de terror porque son más entretenidas.",
        markScheme: [
          {
            point: "States preference between *VOSE* and *películas dobladas* with a justification.",
            keywords: ["vose", "dobladas", "version original"],
          },
          {
            point: "Names a loved genre with accurate *me encantan / me gustan* + definite article and vivid adjective.",
            keywords: ["me encantan las", "me gustan las", "me encantan los", "me gustan los", "me encanta el"],
          },
          {
            point: "Names a disliked genre with contrast connective and negative reason.",
            keywords: ["sin embargo", "en cambio", "pero odio", "pero no soporto", "odio las", "no soporto las"],
          },
          {
            point: "Includes an accurate comparison (*mejores que*, *mejor que*, or *más … que*).",
            keywords: [
              "mejores que",
              "mejor que",
              "mas entretenidas que",
              "mas divertidas que",
              "mas emocionantes que",
              "mas originales que",
              "mas interesantes que",
            ],
          },
          {
            point: "References at least one named cinema element (*subtítulos, actores, argumento, banda sonora, efectos especiales, guion*).",
            keywords: ["subtitulos", "actores", "argumento", "banda sonora", "efectos especiales", "guion", "protagonista"],
          },
        ],
        hints: [
          "Open with *Prefiero las películas en VOSE a las películas dobladas porque…* (or the reverse) mentioning *los subtítulos* or *los actores*.",
          "Check plural verb agreement (*me encantan las películas… son emocionantes*) and keep *las* before every plural genre.",
          "Include *sin embargo / en cambio* to introduce your disliked genre and finish with *mejores que* or *más … que*.",
        ],
        commonError:
          "Writing *excitante* instead of **emocionante**, dropping the definite article *las*, or using singular *me encanta* before *las películas*.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER P4 — Multi-Tense Film Reviews, Pronouns & Real-World Plans
  // =========================================================================
  {
    id: "social-plans-films-p4",
    title: "Written Paper 4 — Multi-Tense Film Reviews, Pronouns & Real-World Plans",
    questions: [
      {
        id: "social-plans-films-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "writing-film-reviews",
        strategy: "Narrate past cinema steps cleanly with zero accents on fui and vi",
        marks: 3,
        question:
          "Translate into accurate Spanish using the **preterite tense**:\n\n*Last Friday I went to the cinema with my sister, I bought the tickets online, and I watched a comedy.*",
        modelAnswer:
          "El viernes pasado fui al cine con mi hermana, compré las entradas por internet y vi una comedia.",
        markScheme: [
          {
            point: "Past time phrase + *fui al cine con mi hermana* (no accent on *fui*, contracted *al cine*).",
            keywords: ["el viernes pasado", "fui al cine"],
          },
          {
            point: "Regular *-ar* preterite *compré las entradas por internet* (accent on final *é*).",
            keywords: ["compre las entradas por internet", "compre las entradas"],
          },
          {
            point: "Monosyllable preterite *vi una comedia* (zero accent on *vi*).",
            keywords: ["vi una comedia"],
          },
        ],
        hints: [
          "Remember *fui* and *vi* are single syllables — ZERO accents! By contrast, *compré* MUST have an accent on *-é*.",
          "Contract *a + el* into **al cine**, and translate 'the tickets' as *las entradas*.",
        ],
        commonError:
          "Putting illegal accents on *fuí* or *ví*, dropping the accent on *compré*, or leaving *a el cine* uncontracted.",
      },
      {
        id: "social-plans-films-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "writing-film-reviews",
        strategy: "Use present-tense Block 2 review frames: se titula, tiene lugar en, trata de",
        marks: 3,
        question:
          "Translate this film-review plot summary into idiomatic **present-tense** Spanish:\n\n*It is a detective film titled \"Night in Madrid\". It takes place in winter and it is about a clever detective.*",
        modelAnswer:
          "Es una película policiaca que se titula «Noche en Madrid». Tiene lugar en invierno y trata de un detective inteligente.",
        markScheme: [
          {
            point: "Accurate genre and title phrase: *Es una película policiaca que se titula…*",
            keywords: ["pelicula policiaca", "se titula"],
          },
          {
            point: "Present-tense setting frame: *Tiene lugar en invierno* (lowercase season).",
            keywords: ["tiene lugar en invierno"],
          },
          {
            point: "Idiomatic plot starter *trata de* (not *es sobre*) + *un detective inteligente / listo*.",
            keywords: ["trata de un detective", "trata de"],
          },
        ],
        hints: [
          "Keep every verb in the **present tense** (*Es, se titula, Tiene lugar en, trata de*) because this is a plot summary.",
          "Use *película policiaca* for 'detective film' and *trata de* for 'is about'.",
        ],
        commonError:
          "Translating 'is about' literally as *es sobre* instead of **trata de**, or switching plot verbs into the preterite (*trató de / tuvo lugar*).",
      },
      {
        id: "social-plans-films-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Pair neuter lo mejor / lo peor fue with exact gender agreement",
        marks: 4,
        question:
          "Translate into accurate Spanish using the preterite:\n\n*The best thing was the script because it was unforgettable, but the worst thing was the length because the film was too slow.*",
        modelAnswer:
          "Lo mejor fue el guion porque fue inolvidable, pero lo peor fue la duración porque la película fue demasiado lenta.",
        markScheme: [
          {
            point: "Neuter *Lo mejor fue el guion* (no accent on *fue* or modern RAE *guion*).",
            keywords: ["lo mejor fue el guion"],
          },
          {
            point: "Accurate justification *porque fue inolvidable*.",
            keywords: ["fue inolvidable", "inolvidable"],
          },
          {
            point: "Contrasting neuter *pero lo peor fue la duración*.",
            keywords: ["lo peor fue la duracion"],
          },
          {
            point: "Feminine agreement *la película fue demasiado lenta*.",
            keywords: ["demasiado lenta", "muy lenta"],
          },
        ],
        hints: [
          "Use neuter **Lo mejor fue** and **Lo peor fue** (never *El mejor / El peor* for 'the best/worst thing').",
          "Check feminine agreement on *la película fue demasiado **lenta***, while *inolvidable* stays the same for masculine and feminine.",
        ],
        commonError:
          "Writing *El mejor / El peor* instead of neuter **Lo mejor / Lo peor**, adding an accent to *fué*, or leaving *lento* masculine with feminine *la película*.",
      },
      {
        id: "social-plans-films-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Match direct object pronoun lo to masculine un documental",
        marks: 4,
        question:
          "Translate this short review of **un documental** (*masculine!*) into accurate Spanish. Use the direct object pronoun **lo** instead of repeating *el documental*, and avoid the false friend for *exciting*:\n\n*Last night I watched a documentary about the oceans. I watched it with my brother; it was exciting and I recommend it to all students.*",
        modelAnswer:
          "Anoche vi un documental sobre los océanos. Lo vi con mi hermano; fue emocionante y lo recomiendo a todos los estudiantes.",
        markScheme: [
          {
            point: "Preterite *Anoche vi un documental* (zero accent on *vi*).",
            keywords: ["anoche vi un documental", "vi un documental"],
          },
          {
            point: "Masculine pronoun *lo* placed before preterite *vi* (*Lo vi con mi hermano*).",
            keywords: ["lo vi con mi hermano", "lo vi"],
          },
          {
            point: "Preterite *fue emocionante* (never *excitante*, zero accent on *fue*).",
            keywords: ["fue emocionante"],
          },
          {
            point: "Masculine pronoun *lo* before *e→ie* stem-changing *recomiendo* (*lo recomiendo a todos los estudiantes*).",
            keywords: ["lo recomiendo"],
          },
        ],
        hints: [
          "Since *un documental* is masculine singular, replace it with **lo** (NOT *la*!) placed directly BEFORE each verb (*Lo vi*, *lo recomiendo*).",
          "Check *vi* and *fue* (zero accents!), *emocionante* (not *excitante*), and stem-changing *recomiendo* (*e→ie*).",
        ],
        commonError:
          "Defaulting to feminine *La vi / La recomiendo* out of habit, putting an accent on *ví*, forgetting the *e→ie* change (*recomendo*), or writing *excitante*.",
      },
      {
        id: "social-plans-films-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Combine Spanish Cine de Verano culture with exact time and place",
        marks: 4,
        question:
          "Write a **3-sentence Spanish WhatsApp message** inviting your friend to an open-air *Cine de Verano* screening in the park this Thursday night. Include:\n1. A polite invitation mentioning *el cine de verano* in *el parque*\n2. Thursday at **9:45 p.m.** (using *menos cuarto* and part of day)\n3. A clear meeting spot (e.g. at the park entrance, opposite the café, or in front of the station)\n4. Mentioning bringing traditional snacks or seating (popcorn, sunflower seeds, or folding chairs)",
        modelAnswer:
          "¡Hola Lucía! ¿Te gustaría ir al cine de verano en el parque el jueves? La película empieza a las diez, así que quedamos a las diez menos cuarto de la noche en la entrada del parque. ¡Voy a llevar palomitas y pipas!",
        markScheme: [
          {
            point: "Polite invitation mentioning *el cine de verano* (contracted *al cine de verano*) and *el parque*.",
            keywords: ["cine de verano", "parque"],
          },
          {
            point: "Accurate day *el jueves* and time 9:45 p.m. (*a las diez menos cuarto de la noche*).",
            keywords: ["diez menos cuarto", "el jueves"],
          },
          {
            point: "Clear meeting point with accurate preposition/contraction (*en la entrada del parque / delante del / enfrente de*).",
            keywords: ["entrada del parque", "delante del", "delante de", "enfrente del", "enfrente de", "al lado del"],
          },
          {
            point: "Mentions traditional snacks or folding chairs (*palomitas, pipas, silla*).",
            keywords: ["palomitas", "pipas", "silla", "sillas"],
          },
        ],
        hints: [
          "For 9:45 p.m., step UP to 10 and subtract a quarter: *a las diez menos cuarto de la noche*.",
          "Contract *a + el → al cine de verano* and *de + el → en la entrada del parque*, and keep *el jueves* lowercase.",
        ],
        commonError:
          "Writing *a las nueve menos cuarto* (which is 8:45!), using *de la tarde* instead of *de la noche* for 9:45 p.m., or forgetting *al / del* contractions.",
      },
      {
        id: "social-plans-films-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Script a realistic 4-line Spanish cinema negotiation for Wednesday",
        marks: 4,
        question:
          "Write a **4-line Spanish WhatsApp dialogue** between **Mateo** and **Clara** planning a Wednesday cinema trip (*el día del espectador*). Include:\n1. Mateo's invitation naming Wednesday and a film genre\n2. Clara's polite excuse using *debo* or *tengo que* for why she cannot meet at 5:00\n3. Clara's counter-proposal for **7:30 p.m.** in front of the cinema\n4. Mateo's enthusiastic acceptance (*¡Claro que sí! / ¡Genial! / ¡De acuerdo!*)",
        modelAnswer:
          "Mateo: ¿Quieres ir al cine el miércoles para el día del espectador? Hay una película de acción muy emocionante.\nClara: ¡Me encantaría, pero a las cinco no puedo porque debo estudiar para un examen de historia! ¿Podemos quedar a las siete y media de la tarde delante del cine?\nMateo: ¡Claro que sí! ¡Qué buena idea! Nos vemos delante del cine.\nClara: ¡Genial, hasta el miércoles!",
        markScheme: [
          {
            point: "Mateo's invitation naming Wednesday (*el miércoles*) and a film genre.",
            keywords: ["el miercoles", "pelicula de", "comedia", "documental"],
          },
          {
            point: "Clara's polite excuse with *debo + infinitive* (no *que*) or *tengo que + infinitive*.",
            keywords: [
              "debo estudiar",
              "debo hacer",
              "debo ordenar",
              "debo ayudar",
              "tengo que estudiar",
              "tengo que hacer",
              "tengo que cuidar",
              "tengo que pasear",
              "tengo que ordenar",
              "tengo que ayudar",
            ],
          },
          {
            point: "Clara's counter-proposal for 7:30 p.m. (*siete y media*) in front of the cinema (*delante del cine*).",
            keywords: ["siete y media", "delante del cine"],
          },
          {
            point: "Mateo's enthusiastic acceptance (*¡Claro que sí! / ¡Genial! / ¡De acuerdo! / ¡Vale!*).",
            keywords: ["claro que si", "genial", "de acuerdo", "vale", "buena idea", "por supuesto"],
          },
        ],
        hints: [
          "Remember *el miércoles* carries an accent on *é* and stays lowercase, and *debo* takes NO *que* before its infinitive.",
          "Contract *delante de + el cine* into *delante del cine* and express 7:30 as *a las siete y media*.",
        ],
        commonError:
          "Inserting *que* after *debo* (*✗ debo que estudiar*), forgetting the accent on *miércoles*, or writing *delante de el cine*.",
      },
      {
        id: "social-plans-films-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Shift cleanly across preterite, present, direct object pronoun, and simple future",
        marks: 4,
        question:
          "Translate all **four** review sentences into accurate Spain-standard Spanish:\n\n1. Yesterday we watched a documentary at home.\n2. It is about Spanish cinema and the Goya Awards.\n3. I loved the soundtrack, although the ending was predictable.\n4. I recommend it to everyone and tomorrow I will watch another short film.",
        modelAnswer:
          "Ayer vimos un documental en casa. Trata del cine español y de los Premios Goya. Me encantó la banda sonora, aunque el final fue predecible. Lo recomiendo a todos y mañana veré otro cortometraje.",
        markScheme: [
          {
            point: "Sentence 1: *nosotros* preterite *Ayer vimos un documental en casa*.",
            keywords: ["ayer vimos un documental", "vimos un documental"],
          },
          {
            point: "Sentence 2: present plot frame *Trata del cine español y de los Premios Goya* (*de + el → del*).",
            keywords: ["trata del cine", "premios goya"],
          },
          {
            point: "Sentence 3: singular preterite *Me encantó la banda sonora* + *aunque el final fue predecible*.",
            keywords: ["me encanto la banda sonora", "el final fue predecible"],
          },
          {
            point: "Sentence 4: masculine pronoun *Lo recomiendo a todos* + simple future *veré otro cortometraje*.",
            keywords: ["lo recomiendo", "vere otro cortometraje", "cortometraje"],
          },
        ],
        hints: [
          "Check *vimos* (we watched), *Trata del cine* (*de + el → del*), and singular *Me encantó* (agreeing with *la banda sonora*).",
          "Because *un documental* is masculine, use **Lo recomiendo**, and put *ver* into 1-word simple future (**veré**) + *otro cortometraje*.",
        ],
        commonError:
          "Writing *La recomiendo* instead of masculine **Lo recomiendo** for *un documental*, failing to contract *trata de + el → trata del*, or forgetting the accent on *veré*.",
      },
      {
        id: "social-plans-films-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Write a nuanced 2-star negative review following the V-P-B-F blueprint",
        marks: 5,
        question:
          "Write a **2-star negative film review** in Spanish (**60–80 words**) about a horror or science-fiction film that disappointed you last weekend. You must include:\n1. When and with whom you saw it in the Preterite (*fui / vi*)\n2. Present-tense setting and plot summary (*tiene lugar en… / trata de…*)\n3. One genuine strength (*Por un lado…*) contrasted with two criticisms (*sin embargo / lo peor fue…*, using *decepcionó / lento / predecible / tonto*)\n4. A 2-star rating and polite non-recommendation (*No la recomiendo*)\n5. A future plan to watch a different genre next weekend (*voy a ver / veré*)",
        modelAnswer:
          "El fin de semana pasado fui al cine con mi primo y vi «Sombras en el Espacio», una película de terror que tiene lugar en una nave espacial y trata de unos científicos perdidos. Por un lado, los efectos especiales fueron impresionantes; sin embargo, me decepcionó mucho porque el argumento fue muy predecible y el ritmo fue demasiado lento. Le doy solo dos estrellas de cinco y no la recomiendo. El próximo fin de semana veré una comedia divertida en casa.",
        markScheme: [
          {
            point: "Preterite viewing details (*fui al cine / vi / vimos*) with zero accent errors.",
            keywords: ["fui al cine", "vi ", "la vi", "vimos"],
          },
          {
            point: "Present-tense setting or plot summary (*tiene lugar en / trata de*).",
            keywords: ["trata de", "tiene lugar en"],
          },
          {
            point: "Balanced contrast with a genuine strength plus criticisms (*por un lado… sin embargo / aunque / decepcionó / predecible / lento / tonto*).",
            keywords: ["decepciono", "predecible", "lento", "lenta", "tonto", "tonta", "aburrida", "espantosa"],
          },
          {
            point: "2-star rating (*dos estrellas*) and negative pronoun recommendation (*no la recomiendo*).",
            keywords: ["dos estrellas", "no la recomiendo"],
          },
          {
            point: "Clear future viewing plan (*veré / voy a ver / vamos a ver*) choosing another genre.",
            keywords: ["vere", "voy a ver", "vamos a ver", "veremos"],
          },
        ],
        hints: [
          "Even in a negative review, earn top-band balance by opening Block 3 with *Por un lado…* before pivoting with *sin embargo, me decepcionó porque…*",
          "Keep *la* right before *recomiendo* after *no*: **No la recomiendo** (never *No recomiendo la*!).",
          "Close with a clean future tense (*El próximo fin de semana veré / voy a ver una comedia*).",
        ],
        commonError:
          "Writing *Me decepcioné* instead of *Me decepcionó* ('it disappointed me'), omitting a balancing positive detail, or placing *la* before *no* (*✗ La no recomiendo*).",
      },
      {
        id: "social-plans-films-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Sustain masculine agreement and pronoun lo throughout a review",
        marks: 5,
        question:
          "Write a top-band Spanish review (**60–80 words**) of a **masculine** cinema noun — either **un documental** or **un cortometraje** — keeping masculine pronoun and adjective agreement consistent throughout. Include:\n1. Preterite viewing using masculine pronoun *lo* (*Lo vi…*)\n2. Present-tense setting and topic (*tiene lugar en… / trata de…*)\n3. At least TWO masculine adjectives agreeing with *el documental / el cortometraje* (e.g. *conmovedor, original, entretenido, emocionante*)\n4. A balanced weakness using *aunque* or *sin embargo*\n5. Star rating + *Lo recomiendo* + a future verb (*veré / voy a ver / volveré a ver*)",
        modelAnswer:
          "El domingo pasado vi un documental sobre la fauna marina en casa con mi familia; lo vi por la tarde con palomitas. Tiene lugar en el océano Pacífico y trata de la vida de las ballenas. Es un documental muy conmovedor, original y entretenido, aunque la primera parte fue un poco lenta. Le doy cinco estrellas de cinco y lo recomiendo a todos. El mes que viene voy a ver otro documental del mismo director.",
        markScheme: [
          {
            point: "Names masculine *documental* or *cortometraje* in the preterite and uses masculine pronoun *lo* (*lo vi*).",
            keywords: ["documental", "cortometraje", "lo vi"],
          },
          {
            point: "Present-tense setting and plot summary (*tiene lugar en / trata de*).",
            keywords: ["tiene lugar en", "trata de"],
          },
          {
            point: "Accurate masculine singular adjectives agreeing with *el documental / el cortometraje*.",
            keywords: ["conmovedor", "original", "entretenido", "emocionante", "divertido", "impresionante", "inolvidable"],
          },
          {
            point: "Balanced criticism introduced with a contrast connective (*aunque / sin embargo / por otro lado*).",
            keywords: ["aunque", "sin embargo", "por otro lado", "lo peor fue"],
          },
          {
            point: "Masculine recommendation *lo recomiendo* plus accurate future viewing plan (*voy a ver / veré / volveré a ver*).",
            keywords: ["lo recomiendo", "voy a ver", "vere", "volvere a ver"],
          },
        ],
        hints: [
          "Underline every pronoun and adjective referring back to *un documental / un cortometraje* — every single one must be masculine (*lo vi, es entretenido y conmovedor, lo recomiendo*)!",
          "Keep plot verbs in the present (*Tiene lugar en… trata de…*) and include one balanced weakness after *aunque* or *sin embargo*.",
          "Finish with *Le doy [X] estrellas de cinco*, *lo recomiendo*, and a future plan (*voy a ver / veré*).",
        ],
        commonError:
          "Slipping back into feminine *la recomiendo* or feminine *entretenida / divertida* halfway through a review of masculine *un documental* or *un cortometraje*.",
      },
      {
        id: "social-plans-films-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Unite cinema review mastery and social-plan negotiation in one cohesive email",
        marks: 6,
        question:
          "Extended Year 9 Task (**80–100 words**): Your Spanish exchange partner has asked you to recommend a recent film AND arrange a cinema trip next weekend. Write a cohesive Spanish email covering **all six** points:\n1. Compare a genre you prefer against one you dislike (*prefiero … a …*)\n2. Narrate a recent cinema trip in the Preterite (*fui, vi, comimos palomitas*)\n3. Summarise the film's plot in the Present (*trata de…*)\n4. Give a balanced critique (*por un lado… sin embargo / aunque*) and a pronoun recommendation (*la/lo recomiendo*)\n5. Invite your friend to the cinema next weekend with day, clock time (*y cuarto / y media / menos cuarto*), and meeting place (*delante del / enfrente de la*)\n6. Explain why you cannot meet earlier using *tengo que + infinitive*",
        modelAnswer:
          "¡Hola Carlos! Normalmente prefiero las películas de ciencia ficción a las de terror porque son más emocionantes. El sábado pasado fui al cine con mi hermana, comimos palomitas y vi «Viaje a Saturno». Trata de dos jóvenes que exploran un planeta desconocido. Por un lado, la banda sonora fue conmovedora y los efectos especiales fueron impresionantes; sin embargo, el final fue un poco predecible. Aun así, la recomiendo mucho. ¿Te gustaría ir al cine el domingo que viene? No puedo ir por la mañana porque tengo que ayudar en casa, así que ¿quedamos a las cinco y media de la tarde delante del centro comercial?",
        markScheme: [
          {
            point: "Compares genres accurately using *prefiero … a …* (or *más … que / mejores que*).",
            keywords: ["prefiero las", "prefiero los", "prefiero el", "mas emocionantes", "mas divertidas", "mejores que"],
          },
          {
            point: "Narrates a past cinema trip cleanly in the Preterite (*fui al cine, vi, comimos palomitas*).",
            keywords: ["fui al cine", "comimos palomitas", "compre las entradas", "vi ", "vimos"],
          },
          {
            point: "Summarises the film's plot in the Present tense (*trata de / tiene lugar en*).",
            keywords: ["trata de", "tiene lugar en"],
          },
          {
            point: "Gives a balanced verdict (*por un lado… sin embargo / aunque / lo mejor / lo peor*) plus pronoun recommendation (*la/lo recomiendo*).",
            keywords: ["la recomiendo", "lo recomiendo", "sin embargo", "aunque", "por un lado"],
          },
          {
            point: "Invites the friend with day, exact clock time (*y cuarto / y media / menos cuarto*), and clear meeting point.",
            keywords: ["y cuarto", "y media", "menos cuarto", "delante del", "delante de", "enfrente del", "enfrente de", "al lado del"],
          },
          {
            point: "Explains why they cannot meet earlier using *tengo que + infinitive*.",
            keywords: [
              "tengo que ayudar",
              "tengo que hacer",
              "tengo que estudiar",
              "tengo que ordenar",
              "tengo que cuidar",
              "tengo que pasear",
              "tengo que lavar",
            ],
          },
        ],
        hints: [
          "Split your email into two clean halves: Paragraph 1 = genre preference + recent V-P-B review; Paragraph 2 = weekend invitation + excuse for earlier + exact time & place.",
          "Audit every hot-spot before finishing: *prefiero … a …*, zero accents on *fui / fue / vi*, present *trata de*, feminine *la recomiendo*, *al / del* contractions, and infinitive after *tengo que*.",
          "Check inverted punctuation (*¡Hola!*, *¿Te gustaría…?*, *¿quedamos…?*) and lowercase days (*el sábado, el domingo*).",
        ],
        commonError:
          "Dropping one of the six required bullet points (especially the *tengo que* excuse or the exact meeting point), writing *en domingo*, or conjugating the verb after *tengo que*.",
      },
    ],
  },
];
