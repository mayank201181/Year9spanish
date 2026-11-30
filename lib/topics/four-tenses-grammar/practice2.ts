import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER P3: Present, Preterite & Future Drills
  // =========================================================================
  {
    id: "four-tenses-grammar-p3",
    title: "Written Paper 3 — Present, Preterite & Future Drills",
    questions: [
      {
        id: "four-tenses-grammar-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "present-tense-mastery",
        strategy: "Apply boot stem changes inside yo/ellos while keeping nosotros untouched",
        marks: 3,
        question:
          "Translate into accurate Spanish using the **Present Tense**:\n\n*Normally I prefer fruit, we sleep eight hours, and my friends play basketball on Saturdays.*",
        modelAnswer:
          "Normalmente prefiero la fruta, dormimos ocho horas y mis amigos juegan al baloncesto los sábados.",
        markScheme: [
          {
            point: "Accurate *e→ie* boot form *prefiero* (*Normalmente prefiero fruta / la fruta*).",
            keywords: ["prefiero"],
          },
          {
            point: "Accurate outside-the-boot *nosotros* form *dormimos* (*dormimos ocho horas*).",
            keywords: ["dormimos"],
          },
          {
            point: "Accurate *u→ue* boot form *juegan* (*mis amigos juegan al baloncesto*).",
            keywords: ["juegan"],
          },
        ],
        hints: [
          "Check the three boot families: *preferir* (*e→ie*, inside boot), *dormir* (*o→ue*, outside boot in *nosotros*), and *jugar* (*u→ue*, inside boot in *ellos*).",
          "Use *los sábados* for 'on Saturdays' and remember *jugar al baloncesto*.",
        ],
        commonError:
          "Stem-changing *nosotros* (*✗ duermimos* instead of **dormimos**) or forgetting the *u→ue* shift in *jugar* (*✗ jugan* instead of **juegan**).",
      },
      {
        id: "four-tenses-grammar-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "present-tense-mastery",
        strategy: "Combine yo-go verbs with Present Tense + desde hace",
        marks: 3,
        question:
          "Translate into accurate Spanish using *yo-go* verbs and the ongoing-duration pattern:\n\n*Every day I put on my uniform, I do exercise after school, and I have lived in this city for five years.*",
        modelAnswer:
          "Todos los días me pongo el uniforme, hago ejercicio después del instituto y vivo en esta ciudad desde hace cinco años.",
        markScheme: [
          {
            point: "Accurate *yo-go* present form of *poner(se)* (*me pongo / pongo*).",
            keywords: ["pongo"],
          },
          {
            point: "Accurate *yo-go* present form of *hacer* (*hago ejercicio / hago deporte*).",
            keywords: ["hago"],
          },
          {
            point: "Ongoing duration using **Present tense** (*vivo*) + **desde hace** (*vivo en esta ciudad desde hace cinco años*).",
            keywords: ["desde hace"],
          },
        ],
        hints: [
          "Both *poner* (**pongo**) and *hacer* (**hago**) belong to the *yo-go* family in the present tense.",
          "Because you still live in the city today, translate 'I have lived … for five years' with **Present tense** (*vivo*) + **desde hace cinco años**.",
        ],
        commonError:
          "Writing regularised *✗ pono* or *✗ haco*, or using the preterite (*✗ viví*) instead of the present tense (*vivo*) with *desde hace*.",
      },
      {
        id: "four-tenses-grammar-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Contrast ser vs estar alongside e→i and outside-the-boot present verbs",
        marks: 4,
        question:
          "Write **3 sentences** in Spanish describing a restaurant you normally visit with your family in the **Present Tense**. You must include:\n" +
          "1. One permanent quality or description using **ser**\n" +
          "2. One location or temporary feeling using **estar**\n" +
          "3. At least ONE *e→i* boot verb (*pedir, servir,* or *repetir*) conjugated inside the boot\n" +
          "4. At least ONE *nosotros* form of a boot verb kept regular outside the boot (*volver, poder, pedir,* or *preferir*)",
        modelAnswer:
          "El restaurante italiano de mi barrio es muy acogedor y está cerca del parque. Siempre pido pasta con verduras porque los camareros sirven comida fresca. Además, nosotros volvemos a casa a pie y estamos muy contentos.",
        markScheme: [
          {
            point: "Accurate present form of *ser* for an inherent trait (*es / son*).",
            keywords: ["es", "son"],
          },
          {
            point: "Accurate present form of *estar* for location or temporary state (*está / estamos / estoy / están*).",
            keywords: ["esta", "estamos", "estoy", "estan"],
          },
          {
            point: "Accurate inside-the-boot *e→i* verb (*pido / pide / piden / sirvo / sirve / sirven / repito / repite*).",
            keywords: ["pido", "pide", "piden", "sirvo", "sirve", "sirven", "repito", "repite", "repiten"],
          },
          {
            point: "Accurate outside-the-boot *nosotros* present form (*volvemos / podemos / pedimos / preferimos / servimos / queremos*).",
            keywords: ["volvemos", "podemos", "pedimos", "preferimos", "servimos", "queremos", "almorzamos"],
          },
        ],
        hints: [
          "Describe what the restaurant is like (*es moderno / acogedor*) and where it is located (*está cerca del centro / del parque*).",
          "Include *pido* or *sirven* (*e→i*) and finish with a *nosotros* boot verb outside the boot (*volvemos / pedimos / podemos* — zero stem change!).",
        ],
        commonError:
          "Using *es* for location (*✗ es cerca del parque*), writing *✗ piedo* instead of **pido** (*e→i*), or stem-changing *nosotros* (*✗ vuelvemos / pidimos*).",
      },
      {
        id: "four-tenses-grammar-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Apply -car/-gar/-zar in yo preterite ONLY and keep él/ella regular",
        marks: 4,
        question:
          "Translate all four completed past sentences into accurate Spanish (**Preterite Tense**):\n\n" +
          "1. Yesterday I paid (*pagar*) by card at the market.\n" +
          "2. Last Friday I played (*tocar*) the piano at the concert.\n" +
          "3. On Sunday I had lunch (*almorzar*) with my cousins.\n" +
          "4. My brother arrived (*llegar*) late to the match.",
        modelAnswer:
          "Ayer pagué con tarjeta en el mercado. El viernes pasado toqué el piano en el concierto. El domingo almorcé con mis primos. Mi hermano llegó tarde al partido.",
        markScheme: [
          {
            point: "Sentence 1: *-gar → -gué* spelling change with accent (**pagué**).",
            keywords: ["pague"],
          },
          {
            point: "Sentence 2: *-car → -qué* spelling change with accent (**toqué**).",
            keywords: ["toque"],
          },
          {
            point: "Sentence 3: *-zar → -cé* spelling change with zero *o→ue* shift (**almorcé**).",
            keywords: ["almorce"],
          },
          {
            point: "Sentence 4: regular *él* preterite **llegó** (no *-gu-* before *-ó*!).",
            keywords: ["llego"],
          },
        ],
        hints: [
          "Sentences 1–3 are *yo* preterite and trigger **-gar → -gué**, **-car → -qué**, and **-zar → -cé** (do NOT carry *o→ue* into *almorcé*!).",
          "Sentence 4 is *él* (*mi hermano*), so *llegar* takes regular accented **-ó** (**llegó**, NEVER *lleguó*!).",
        ],
        commonError:
          "Writing *✗ pagé*, *✗ tocé*, *✗ almuercé*, or wrongly adding *-gu-* to 3rd-person singular (*✗ lleguó* instead of **llegó**).",
      },
      {
        id: "four-tenses-grammar-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Conjugate zero-accent strong irregular preterites plus ver and dar",
        marks: 5,
        question:
          "Translate all four sentences into accurate Spanish (**Preterite Tense** — zero written accents on every irregular verb!):\n\n" +
          "1. Yesterday I was (*estar*) at the doctor's and I could (*poder*) not train.\n" +
          "2. My mother put (*poner*) the medicine on the table.\n" +
          "3. Last night we saw (*ver*) an adventure film.\n" +
          "4. My grandparents gave (*dar*) me a new jumper.",
        modelAnswer:
          "Ayer estuve en el médico y no pude entrenar. Mi madre puso la medicina en la mesa. Anoche vimos una película de aventuras. Mis abuelos me dieron un jersey nuevo.",
        markScheme: [
          {
            point: "Sentence 1: strong irregular *yo* preterite **estuve** (zero accent).",
            keywords: ["estuve"],
          },
          {
            point: "Sentence 1: strong irregular *yo* preterite **pude** (zero accent).",
            keywords: ["pude"],
          },
          {
            point: "Sentence 2: strong irregular *él/ella* preterite **puso** (zero accent).",
            keywords: ["puso"],
          },
          {
            point: "Sentence 3: *nosotros* preterite of *ver* (**vimos**, zero accent).",
            keywords: ["vimos"],
          },
          {
            point: "Sentence 4: *ellos* preterite of *dar* (**dieron**, using *-er/-ir* ending with zero accent).",
            keywords: ["dieron"],
          },
        ],
        hints: [
          "Recall the strong irregular stems: *estar → estuv-*, *poder → pud-*, *poner → pus-* — all with ZERO accents.",
          "Remember *ver* (**vimos**) and *dar* (**dieron**) both take *-er/-ir* preterite endings with no written accents.",
        ],
        commonError:
          "Adding illegal accents (*✗ estuvé, ✗ pudé, ✗ pusó*) or treating *dar* as an *-ar* verb (*✗ daron* instead of **dieron**).",
      },
      {
        id: "four-tenses-grammar-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Transform a complete yo present-tense routine cleanly into the preterite",
        marks: 4,
        question:
          "Rewrite this present-tense diary entry completely in the **Preterite Tense**, changing *Todos los domingos* to *El domingo pasado* and converting all four *yo* verbs:\n\n*Todos los domingos voy al centro, busco ropa en la tienda, como tapas y veo una comedia con mi hermana.*",
        modelAnswer:
          "El domingo pasado fui al centro, busqué ropa en la tienda, comí tapas y vi una comedia con mi hermana.",
        markScheme: [
          {
            point: "Converted *voy* into zero-accent irregular preterite **fui**.",
            keywords: ["fui"],
          },
          {
            point: "Converted *busco* into *-car → -qué* preterite **busqué**.",
            keywords: ["busque"],
          },
          {
            point: "Converted *como* into accented regular *-er* preterite **comí**.",
            keywords: ["comi"],
          },
          {
            point: "Converted *veo* into zero-accent monosyllable preterite **vi**.",
            keywords: ["vi"],
          },
        ],
        hints: [
          "Check each of the four *yo* verbs individually: *ir* (**fui**), *buscar* (**busqué**), *comer* (**comí**), and *ver* (**vi**).",
          "Check accents carefully: **busqué** and **comí** MUST have accents, while **fui** and **vi** carry ZERO accents!",
        ],
        commonError:
          "Writing *✗ buscé* without *-qu-*, forgetting the accent on *comí*, or adding illegal accents to monosyllables (*✗ fuí, ✗ ví*).",
      },
      {
        id: "four-tenses-grammar-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Build Immediate Future across persons including negatives and reflexives",
        marks: 4,
        question:
          "Translate all four sentences into accurate Spanish using the **Immediate Future** (*ir + a + infinitive*):\n\n" +
          "1. Tonight I am going to prepare a healthy salad.\n" +
          "2. Tomorrow my brother is not going to wear jeans.\n" +
          "3. This weekend we are going to go to the beach.\n" +
          "4. On Sunday they are going to get up (*levantarse*) late.",
        modelAnswer:
          "Esta noche voy a preparar una ensalada sana. Mañana mi hermano no va a llevar vaqueros. Este fin de semana vamos a ir a la playa. El domingo van a levantarse tarde.",
        markScheme: [
          {
            point: "Sentence 1: *yo* Immediate Future **voy a preparar**.",
            keywords: ["voy a preparar", "voy a hacer"],
          },
          {
            point: "Sentence 2: negative *él* Immediate Future **no va a llevar** (with *no* before *va*).",
            keywords: ["no va a llevar", "no va a ponerse"],
          },
          {
            point: "Sentence 3: *nosotros* Immediate Future with *ir* (**vamos a ir**).",
            keywords: ["vamos a ir"],
          },
          {
            point: "Sentence 4: reflexive *ellos* Immediate Future (**van a levantarse** or **se van a levantar**).",
            keywords: ["van a levantarse", "se van a levantar"],
          },
        ],
        hints: [
          "Never omit the preposition **a**, even in *vamos a ir*, and place **no** immediately before *va* in Sentence 2.",
          "In Sentence 4, either attach **-se** to the infinitive (*van a levantarse*) or put **se** before *van* (*se van a levantar*).",
        ],
        commonError:
          "Dropping *a* (*✗ vamos ir*), putting *no* after *va a* (*✗ va a no llevar*), or conjugating the second verb (*✗ voy a preparo*).",
      },
      {
        id: "four-tenses-grammar-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Apply Drop-E, Add-D, and Short-2 irregular Simple Future stems across persons",
        marks: 5,
        question:
          "Translate all five sentences into accurate Spanish using the **Simple Future** (one-word future verbs):\n\n" +
          "1. Next year you (*tú*) will be able (*poder*) to speak Spanish fluently.\n" +
          "2. Tomorrow she will put (*poner*) the suitcases in the car.\n" +
          "3. In the future we will make (*hacer*) healthier meals.\n" +
          "4. Soon my friends will come (*venir*) to Singapore.\n" +
          "5. One day they will know (*saber*) the truth.",
        modelAnswer:
          "El año que viene podrás hablar español con fluidez. Mañana ella pondrá las maletas en el coche. En el futuro haremos comidas más sanas. Pronto mis amigos vendrán a Singapur. Algún día sabrán la verdad.",
        markScheme: [
          {
            point: "Sentence 1: Drop-E stem *podr-* + accented *-ás* (**podrás**).",
            keywords: ["podras"],
          },
          {
            point: "Sentence 2: Add-D stem *pondr-* + accented *-á* (**pondrá**).",
            keywords: ["pondra"],
          },
          {
            point: "Sentence 3: Short-2 stem *har-* + unaccented *-emos* (**haremos**).",
            keywords: ["haremos"],
          },
          {
            point: "Sentence 4: Add-D stem *vendr-* + accented *-án* (**vendrán**).",
            keywords: ["vendran"],
          },
          {
            point: "Sentence 5: Drop-E stem *sabr-* + accented *-án* (**sabrán**).",
            keywords: ["sabran"],
          },
        ],
        hints: [
          "Match every irregular stem carefully: *poder → podr-*, *poner → pondr-*, *hacer → har-*, *venir → vendr-*, *saber → sabr-*.",
          "Apply the 5-out-of-6 accent rule: put accents on **podrás, pondrá, vendrán, sabrán**, and ZERO accent on **haremos**!",
        ],
        commonError:
          "Writing regularised stems (*✗ poderás, ✗ ponerá, ✗ haceremos, ✗ venirán, ✗ saberán*) or putting an illegal accent on *✗ harémos*.",
      },
      {
        id: "four-tenses-grammar-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "immediate-vs-simple-future",
        strategy: "Contrast Immediate Future plans and Simple Future ambitions across two subjects",
        marks: 4,
        question:
          "Write **4 sentences** in Spanish contrasting **your definite Spanish-revision plans this week** (Immediate Future) with **your long-term travel and language ambitions** (Simple Future). You must include:\n" +
          "1. At least TWO **Immediate Future** verbs (*ir + a + infinitive*), using both *yo* and *nosotros*\n" +
          "2. At least ONE **regular Simple Future** verb (such as *viajar, estudiar, hablar, ser,* or *ir*)\n" +
          "3. At least ONE **irregular Simple Future** verb (Drop-E, Add-D, or Short-2 stem)\n" +
          "4. At least ONE varied Spanish pivot or development connective",
        modelAnswer:
          "Esta semana voy a repasar el vocabulario todos los días. El viernes vamos a practicar la conversación en clase. Sin embargo, el próximo verano viajaré a Granada con mi familia donde seremos muy independientes. Además, tendré la oportunidad de hablar con españoles y podré probar muchos platos típicos.",
        markScheme: [
          {
            point: "Accurate Immediate Future (*voy a + inf.* and/or *vamos a + inf.*).",
            keywords: ["voy a", "vamos a"],
          },
          {
            point: "Accurate regular Simple Future verb (*viajaré / estudiaré / iré / iremos / seré / seremos / hablaré / visitaré / practicaré / aprenderé*).",
            keywords: ["viajare", "estudiare", "ire", "iremos", "sere", "seremos", "hablare", "visitare", "practicare", "aprendere", "comere", "probare", "vivire"],
          },
          {
            point: "Accurate irregular Simple Future verb (*tendré / podremos / haré / saldré / vendré / querré / sabré / habrá*).",
            keywords: ["tendre", "tendremos", "podre", "podremos", "hare", "haremos", "saldre", "saldremos", "vendre", "vendremos", "querre", "sabre", "pondre", "dire", "habra"],
          },
          {
            point: "Varied Spanish connective linking ideas (*sin embargo / además / por eso / en cambio / por lo tanto / aunque*).",
            keywords: ["sin embargo", "ademas", "por eso", "en cambio", "por lo tanto", "aunque"],
          },
        ],
        hints: [
          "Open with *Esta semana voy a…* and *el viernes vamos a…* so both *yo* and *nosotros* appear in the Immediate Future.",
          "Pivot with *Sin embargo, el próximo verano…* or *En el futuro…*, combining a regular Simple Future (*viajaré / iremos / seremos*) and an irregular stem (*tendré / podré / haré*).",
          "Proofread all Simple Future accents: accents on *-é, -ás, -á, -éis, -án*, and NO accent on *-emos*!",
        ],
        commonError:
          "Staying in the Immediate Future for all four sentences, dropping *a* after *voy/vamos*, or putting an illegal accent on *-emos* (*✗ serémos, ✗ tendrémos*).",
      },
      {
        id: "four-tenses-grammar-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "preterite-tense-mastery",
        strategy: "Audit and repair four high-frequency Present and Preterite exam errors",
        marks: 4,
        question:
          "Each of these four sentences contains **one** classic Year 9 verb error. Rewrite all four sentences in accurate Spanish with every verb corrected:\n\n" +
          "1. *Nosotros puedemos hablar español muy bien.*\n" +
          "2. *Ayer saqué fotos y mi hermano juguó al tenis.*\n" +
          "3. *El sábado pasado mi madre hico una paella increíble.*\n" +
          "4. *Anoche mis amigos dormieron en el hotel del centro.*",
        modelAnswer:
          "Nosotros podemos hablar español muy bien. Ayer saqué fotos y mi hermano jugó al tenis. El sábado pasado mi madre hizo una paella increíble. Anoche mis amigos durmieron en el hotel del centro.",
        markScheme: [
          {
            point: "Sentence 1: corrected *puedemos* to outside-the-boot **podemos**.",
            keywords: ["podemos"],
          },
          {
            point: "Sentence 2: corrected *juguó* to regular *él* preterite **jugó** (no *-gu-* before *-ó*).",
            keywords: ["jugo"],
          },
          {
            point: "Sentence 3: corrected *hico* to *c→z* irregular preterite **hizo** (zero accent).",
            keywords: ["hizo"],
          },
          {
            point: "Sentence 4: corrected *dormieron* to *-ir* sandal preterite **durmieron** (*o→u* in *ellos*).",
            keywords: ["durmieron"],
          },
        ],
        hints: [
          "Sentence 1 tests the boot rule (*nosotros* never stem-changes!), and Sentence 2 tests the *-gar* rule (*yo* ONLY, never *él/ella*!).",
          "Sentence 3 tests *hacer* in *él/ella* preterite (*c → z* before *o*), and Sentence 4 tests the *-ir* sandal shift (*o → u* in *él/ellos* of *dormir*).",
          "Keep every other word and accent spotless when rewriting each sentence.",
        ],
        commonError:
          "Writing *✗ duermieron* instead of **durmieron** in Sentence 4, or adding an illegal accent to *✗ hizó* in Sentence 3.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER P4: Four-Tense Translations & Extended Writing
  // =========================================================================
  {
    id: "four-tenses-grammar-p4",
    title: "Written Paper 4 — Four-Tense Translations & Extended Writing",
    questions: [
      {
        id: "four-tenses-grammar-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "mixing-four-tenses",
        strategy: "Control ir (yo) across all four Year 9 tenses with matching time signposts",
        marks: 4,
        question:
          "Translate these four sentences into accurate Spanish so that **ir** (*yo*) appears cleanly in **all four** Year 9 tenses:\n\n" +
          "1. Normally I go to school on foot.\n" +
          "2. Yesterday I went to the library.\n" +
          "3. This afternoon I am going to go to the park.\n" +
          "4. Next summer I will go to Mexico.",
        modelAnswer:
          "Normalmente voy al instituto a pie. Ayer fui a la biblioteca. Esta tarde voy a ir al parque. El próximo verano iré a México.",
        markScheme: [
          {
            point: "Sentence 1: Present *yo* **voy** + school (*voy al instituto / colegio / a la escuela*).",
            keywords: ["voy al instituto", "voy al colegio", "voy a la escuela"],
          },
          {
            point: "Sentence 2: Preterite *yo* **fui** with zero accent (*Ayer fui a la biblioteca*).",
            keywords: ["fui"],
          },
          {
            point: "Sentence 3: Immediate Future **voy a ir** with mandatory *a* (*Esta tarde voy a ir al parque*).",
            keywords: ["voy a ir"],
          },
          {
            point: "Sentence 4: Regular Simple Future **iré** with accent (*El próximo verano iré a México*).",
            keywords: ["ire"],
          },
        ],
        hints: [
          "Trace the four *yo* forms of *ir* in order: **voy** (Present) → **fui** (Preterite, no accent!) → **voy a ir** (Immediate Future) → **iré** (Simple Future, regular!).",
          "Remember *a + el* contracts to **al** (*al instituto, al parque*) and 'on foot' is **a pie**.",
        ],
        commonError:
          "Putting an accent on *✗ fuí*, omitting *a* in *✗ voy ir*, or thinking *ir* is irregular in the Simple Future (it is 100% regular: **iré**!).",
      },
      {
        id: "four-tenses-grammar-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Control salir (nosotros) across all four tenses including Add-D future stem",
        marks: 4,
        question:
          "Translate these four sentences into accurate Spanish so that **salir** (*nosotros*) appears in **all four** Year 9 tenses:\n\n" +
          "1. On Fridays we go out with our friends.\n" +
          "2. Last night we went out to a restaurant.\n" +
          "3. Tomorrow we are going to leave early.\n" +
          "4. Next year we will leave at seven o'clock.",
        modelAnswer:
          "Los viernes salimos con nuestros amigos. Anoche salimos a un restaurante. Mañana vamos a salir temprano. El año que viene saldremos a las siete.",
        markScheme: [
          {
            point: "Sentence 1: Present habit time marker + *nosotros* **salimos** (*Los viernes salimos con nuestros amigos*).",
            keywords: ["los viernes salimos", "todos los viernes salimos", "salimos con"],
          },
          {
            point: "Sentence 2: Past time marker + *nosotros* preterite **salimos** (*Anoche salimos a un restaurante*).",
            keywords: ["anoche salimos", "salimos a un"],
          },
          {
            point: "Sentence 3: Immediate Future **vamos a salir** (*Mañana vamos a salir temprano*).",
            keywords: ["vamos a salir"],
          },
          {
            point: "Sentence 4: Add-D Simple Future **saldremos** with ZERO accent on *-emos*.",
            keywords: ["saldremos"],
          },
        ],
        hints: [
          "Notice that regular *-ir* *nosotros* (**salimos**) is identical in Present and Preterite, so clear time markers (*Los viernes* vs *Anoche*) are essential!",
          "For Simple Future *nosotros*, use Add-D stem **saldr-** + unaccented **-emos** (**saldremos**, NEVER *saliremos* or *saldrémos*!).",
        ],
        commonError:
          "Writing *✗ saliremos* (missing Add-D stem **saldr-**), adding an accent (*✗ saldrémos*), or forgetting *a* in *vamos a salir*.",
      },
      {
        id: "four-tenses-grammar-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Separate high-alert accent pairs (hablo/habló) and R-Test pairs (compré/compraré)",
        marks: 4,
        question:
          "Translate all four sentences into accurate Spanish — watch every single accent and the **R-Test**:\n\n" +
          "1. Normally I speak Spanish with my grandmother.\n" +
          "2. Yesterday my teacher (*mi profesora*) spoke about Spain.\n" +
          "3. Last week I bought a new shirt.\n" +
          "4. Next month I will buy a leather jacket.",
        modelAnswer:
          "Normalmente hablo español con mi abuela. Ayer mi profesora habló sobre España. La semana pasada compré una camisa nueva. El mes que viene compraré una chaqueta de cuero.",
        markScheme: [
          {
            point: "Sentence 1: unaccented Present *yo* **hablo** (*Normalmente hablo español*).",
            keywords: ["hablo espanol"],
          },
          {
            point: "Sentence 2: accented Preterite *él/ella* **habló** (*mi profesora habló sobre / de España*).",
            keywords: ["hablo sobre", "hablo de"],
          },
          {
            point: "Sentence 3: Preterite *yo* **compré** (the infinitive's *-ar-* has gone before *-é*).",
            keywords: ["compre"],
          },
          {
            point: "Sentence 4: Simple Future *yo* **compraré** (full infinitive *comprar* + *-é*).",
            keywords: ["comprare"],
          },
        ],
        hints: [
          "Contrast Sentence 1 (**hablo**, Present *yo*, no accent) with Sentence 2 (**habló**, Preterite *ella*, accent on *ó*!).",
          "Apply the R-Test on Sentences 3 and 4: **compré** (infinitive ending gone = I bought) vs **compraré** (full infinitive + *-é* = I will buy).",
        ],
        commonError:
          "Omitting the accent on *habló* (turning it into present *I speak*) or chopping *-ar* off *comprar* in Sentence 4 (*✗ compré* instead of **compraré**).",
      },
      {
        id: "four-tenses-grammar-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Contrast hace + time + Preterite (ago) against Present + desde hace (for)",
        marks: 4,
        question:
          "Translate all four sentences into accurate Spanish, paying close attention to **ago** (*hace + time + Preterite*) versus **for [ongoing duration]** (*Present + desde hace*):\n\n" +
          "1. Two months ago I started (*empezar*) a cooking course.\n" +
          "2. I have played (*tocar*) the violin for four years.\n" +
          "3. Three days ago my sister bought (*comprar*) new trainers.\n" +
          "4. My grandparents have lived (*vivir*) in Valencia for ten years.",
        modelAnswer:
          "Hace dos meses empecé un curso de cocina. Toco el violín desde hace cuatro años. Hace tres días mi hermana compró unas zapatillas nuevas. Mis abuelos viven en Valencia desde hace diez años.",
        markScheme: [
          {
            point: "Sentence 1: *Hace dos meses* + *-zar → -cé* preterite **empecé**.",
            keywords: ["hace dos meses empece", "empece un curso"],
          },
          {
            point: "Sentence 2: Present *yo* **toco** + **desde hace cuatro años**.",
            keywords: ["toco el violin desde hace"],
          },
          {
            point: "Sentence 3: *Hace tres días* + accented 3rd-person preterite **compró**.",
            keywords: ["hermana compro", "compro unas zapatillas", "compro zapatillas"],
          },
          {
            point: "Sentence 4: Present *ellos* **viven** + **desde hace diez años**.",
            keywords: ["viven en valencia desde hace"],
          },
        ],
        hints: [
          "Sentences 1 and 3 describe completed past events (*ago*): pair **Hace + [time]** with Preterite (**empecé**, **compró**).",
          "Sentences 2 and 4 describe ongoing actions still true now: pair **Present tense** (**toco**, **viven**) with **desde hace + [time]**.",
        ],
        commonError:
          "Using *desde hace* for 'ago' or conjugating Sentences 2 and 4 in the preterite (*✗ toqué / vivieron desde hace*) instead of the present tense.",
      },
      {
        id: "four-tenses-grammar-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Write an interactive tú/yo dialogue switching cleanly from Preterite to Future",
        marks: 4,
        question:
          "Write a short **4-line Spanish dialogue** (two questions and two replies) between you and a classmate comparing **yesterday** (Preterite) and **tomorrow** (Immediate Future or Simple Future). You must include:\n" +
          "1. Accurate Spanish inverted question marks\n" +
          "2. One accurate **tú** preterite verb in the first question (no trailing *-s*!)\n" +
          "3. One accurate **yo** preterite verb in the first reply (irregular or *-car/-gar/-zar*)\n" +
          "4. Accurate future forms in the second question and reply (*ir + a + infinitive* or Simple Future)",
        modelAnswer:
          "— ¿Qué hiciste ayer después del colegio?\n— Ayer jugué al tenis con mi primo y luego cené en casa.\n— ¿Qué vas a hacer mañana por la tarde?\n— Mañana voy a estudiar historia y después haré ejercicio en el gimnasio.",
        markScheme: [
          {
            point: "Uses Spanish inverted question mark (**¿**) accurately.",
            keywords: ["¿"],
          },
          {
            point: "Accurate *tú* preterite question without trailing *-s* (*hiciste / fuiste / comiste / jugaste / viste / compraste / estudiaste*).",
            keywords: ["hiciste", "fuiste", "comiste", "jugaste", "viste", "compraste", "estudiaste", "saliste", "cenaste"],
          },
          {
            point: "Accurate *yo* preterite reply (*jugué / fui / hice / tuve / vi / saqué / llegué / empecé / comí / cené / estudié*).",
            keywords: ["jugue", "fui", "hice", "tuve", "vi", "saque", "llegue", "empece", "comi", "cene", "estudie", "compre", "practique"],
          },
          {
            point: "Accurate future question or reply using *ir + a + infinitive* or Simple Future.",
            keywords: ["vas a", "voy a", "hare", "tendre", "ire", "saldre", "podre", "estudiare", "jugare", "veras", "haras"],
          },
        ],
        hints: [
          "Open every Spanish question with **¿** and end with **?** (e.g. *¿Qué hiciste ayer?* / *¿Qué vas a hacer mañana?*).",
          "Keep *tú* preterite ending in **-ste** (NEVER *✗ hicistes / fuistes*), and pair it with an accurate *yo* preterite reply (*jugué, fui, hice, saqué*).",
        ],
        commonError:
          "Omitting the opening **¿**, writing *✗ hicistes / comistes* with a trailing *-s*, or dropping *a* in *vas a hacer / voy a estudiar*.",
      },
      {
        id: "four-tenses-grammar-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Proofread and repair one classic error in each of the four Year 9 tenses",
        marks: 4,
        question:
          "Read this 4-sentence draft paragraph — each sentence has **one** classic verb error (one per tense). Rewrite the entire paragraph in 100% accurate Spanish:\n\n" +
          "*Todos los días voy al colegio y nosotros quieremos aprender mucho. Ayer jugé al baloncesto en el patio. Esta noche voy duermo temprano. El año que viene teneremos un viaje escolar a Madrid.*",
        modelAnswer:
          "Todos los días voy al colegio y nosotros queremos aprender mucho. Ayer jugué al baloncesto en el patio. Esta noche voy a dormir temprano. El año que viene tendremos un viaje escolar a Madrid.",
        markScheme: [
          {
            point: "Present fix: corrected *quieremos* to outside-the-boot **queremos**.",
            keywords: ["queremos"],
          },
          {
            point: "Preterite fix: corrected *jugé* to *-gar → -gué* **jugué**.",
            keywords: ["jugue"],
          },
          {
            point: "Immediate Future fix: inserted mandatory *a* and kept infinitive in **voy a dormir**.",
            keywords: ["a dormir"],
          },
          {
            point: "Simple Future fix: corrected *teneremos* to Add-D stem **tendremos** (no accent!).",
            keywords: ["tendremos"],
          },
        ],
        hints: [
          "Audit one sentence per tense: (1) Present boot rule on *nosotros*, (2) Preterite *-gar* rule on *yo*, (3) Immediate Future **ir + a + infinitive** (insert *a* and keep Verb 2 in the infinitive!), (4) Simple Future Add-D irregular stem.",
          "Make sure **tendremos** has ZERO accent on *-emos* and **jugué** keeps its accent on *-é*!",
        ],
        commonError:
          "Correcting *teneremos* to *✗ tendrémos* with an illegal accent on *-emos*, leaving Verb 2 conjugated (*✗ voy a duermo*), or writing *✗ juegué* in the preterite.",
      },
      {
        id: "four-tenses-grammar-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Translate a multi-tense family food story across four persons and four tenses",
        marks: 6,
        question:
          "Translate this 4-sentence **food and restaurant** story into accurate Spanish (all four tenses + multiple subjects):\n\n" +
          "1. Normally we eat (*comer*) at home, and my mother serves (*servir*) fresh vegetables.\n" +
          "2. Last Saturday we went (*ir*) to a tapas restaurant and my father paid (*pagar*) the bill.\n" +
          "3. Tonight I am going to cook (*cocinar*) a Spanish omelette.\n" +
          "4. Next month my cousins will come (*venir*) and we will make (*hacer*) paella.",
        modelAnswer:
          "Normalmente comemos en casa y mi madre sirve verduras frescas. El sábado pasado fuimos a un restaurante de tapas y mi padre pagó la cuenta. Esta noche voy a cocinar una tortilla española. El mes que viene vendrán mis primos y haremos paella.",
        markScheme: [
          {
            point: "Sentence 1: *e→i* boot verb **sirve** alongside Present *comemos*.",
            keywords: ["sirve"],
          },
          {
            point: "Sentence 2: *nosotros* preterite **fuimos** (*ir*, zero accent).",
            keywords: ["fuimos"],
          },
          {
            point: "Sentence 2: regular *él* preterite **pagó** (no *-gu-* before *-ó*, accented).",
            keywords: ["pago"],
          },
          {
            point: "Sentence 3: Immediate Future **voy a cocinar** (or *voy a preparar*).",
            keywords: ["voy a cocinar", "voy a preparar"],
          },
          {
            point: "Sentence 4: Add-D *ellos* Simple Future **vendrán** (accented *-án*).",
            keywords: ["vendran"],
          },
          {
            point: "Sentence 4: Short-2 *nosotros* Simple Future **haremos** (NO accent on *-emos*!).",
            keywords: ["haremos"],
          },
        ],
        hints: [
          "Sentence 1: *servir* is *e→i* (**sirve**). Sentence 2: *ir* (*nosotros*) = **fuimos**, and *pagar* (*él*) = **pagó** (NOT *paguó*!).",
          "Sentence 3 uses **voy a + infinitive**; Sentence 4 uses irregular future stems **vendr-** (*vendrán*) and **har-** (*haremos*, zero accent!).",
        ],
        commonError:
          "Writing *✗ serve / sierve*, *✗ paguó*, *✗ venirán*, or putting an illegal accent on *✗ harémos*.",
      },
      {
        id: "four-tenses-grammar-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Write a top-band 4-tense paragraph about clothes, fashion, and shopping",
        marks: 5,
        question:
          "Write a cohesive 4–5 sentence Year 9 Spanish paragraph (65–85 words) about **clothes, fashion, and shopping** that accurately showcases ALL FOUR core tenses:\n" +
          "1. **Present Tense** describing your usual style (include a boot verb such as *preferir / vestirse* or a habitual marker)\n" +
          "2. **Preterite Tense** recounting a recent shopping trip (include a *-car/-gar/-zar* or irregular preterite alongside a regular preterite)\n" +
          "3. **Immediate Future** (*ir + a + infinitive*) explaining what you are going to buy or wear this weekend\n" +
          "4. **Simple Future** (including at least ONE irregular stem) predicting how your style or shopping habits will change next year\n" +
          "5. At least ONE varied Spanish pivot or development connective",
        modelAnswer:
          "Normalmente prefiero llevar ropa cómoda y me visto con vaqueros y una sudadera los fines de semana. Sin embargo, el mes pasado fui al centro comercial con mi amiga, busqué una chaqueta elegante y pagué cuarenta euros por unas botas negras. Este sábado voy a comprar una camiseta nueva para la fiesta de cumpleaños. Además, el próximo año tendré un estilo más original y saldré de compras menos a menudo para ahorrar dinero.",
        markScheme: [
          {
            point: "Present tense clothing habit (*prefiero / me visto / llevo / normalmente / siempre*).",
            keywords: ["prefiero", "me visto", "llevo", "normalmente", "siempre"],
          },
          {
            point: "Preterite shopping verbs (*fui / busqué / pagué / compré / probé / gasté / pude / tuve*).",
            keywords: ["fui", "fuimos", "busque", "pague", "compre", "probe", "gaste", "pude", "tuve"],
          },
          {
            point: "Accurate Immediate Future plan (*voy a / vamos a / va a / van a* + infinitive).",
            keywords: ["voy a", "vamos a", "va a", "van a"],
          },
          {
            point: "Accurate irregular Simple Future verb (*tendré / saldré / haré / podré / querré / pondré / vendré / habrá*).",
            keywords: ["tendre", "tendremos", "saldre", "saldremos", "hare", "haremos", "podre", "podremos", "querre", "pondre", "vendre", "sabre", "habra"],
          },
          {
            point: "Strong pivot/development connective (*sin embargo / además / por eso / en cambio / aunque / por lo tanto*).",
            keywords: ["sin embargo", "ademas", "por eso", "en cambio", "aunque", "por lo tanto"],
          },
        ],
        hints: [
          "Structure cleanly across the 4-tense spine: *Normalmente… → Sin embargo, el mes pasado… → Este sábado voy a… → Además, el próximo año…*",
          "Include high-value shopping verbs like *me visto* (*e→i*), *busqué / pagué* (*-car/-gar*), *voy a comprar / probarme*, and irregular futures *tendré / saldré / podré*.",
          "Check gender/number agreement on clothes and colours (*una chaqueta elegante, unas botas negras*) as well as every verb accent!",
        ],
        commonError:
          "Writing *✗ buscé / pagé* without spelling guards, dropping *a* in *voy a comprar*, or using regularised *✗ teneré / saliré* instead of **tendré / saldré**.",
      },
      {
        id: "four-tenses-grammar-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Combine all four tenses and two subjects in a health, illness & recovery narrative",
        marks: 5,
        question:
          "Write a cohesive 4–5 sentence Year 9 Spanish paragraph (65–85 words) about **health, a recent minor illness, and your recovery** using ALL FOUR core tenses AND at least TWO grammatical persons (*yo* plus *él/ella, nosotros,* or *ellos*). You must include:\n" +
          "1. **Present Tense** with ongoing duration (*desde hace*) OR a present health/sport routine\n" +
          "2. **Preterite Tense** describing an illness or doctor's visit using at least ONE zero-accent strong irregular preterite (*estar, tener, ir, dar, hacer, poder,* or *decir*)\n" +
          "3. **Immediate Future** (*ir + a + infinitive*) explaining your plan this week to recover\n" +
          "4. **Simple Future** with at least ONE irregular stem describing a longer-term fitness goal\n" +
          "5. A second grammatical person conjugated accurately alongside *yo*",
        modelAnswer:
          "Practico natación desde hace cuatro años y normalmente duermo ocho horas cada noche. Sin embargo, la semana pasada estuve enfermo, tuve mucha fiebre y el médico me dio un jarabe muy eficaz. Por eso, esta semana voy a descansar mucho y mis padres van a preparar sopas calientes y fruta fresca. En el futuro, haré ejercicio tres veces por semana y tendremos hábitos aún más saludables en casa.",
        markScheme: [
          {
            point: "Present tense routine or ongoing duration (*desde hace / duermo / hago / practico / juego / como / bebo / me duele*).",
            keywords: ["desde hace", "duermo", "hago", "practico", "juego", "como", "bebo", "me duele"],
          },
          {
            point: "Zero-accent strong irregular preterite (*estuve / tuve / fui / dio / di / hice / hizo / pude / dijo / puso*).",
            keywords: ["estuve", "estuvo", "tuve", "tuvo", "fui", "fuimos", "dio", "di", "hice", "hizo", "pude", "dijo", "puso"],
          },
          {
            point: "Accurate Immediate Future recovery plan (*voy a / vamos a / va a / van a*).",
            keywords: ["voy a", "vamos a", "va a", "van a"],
          },
          {
            point: "Accurate irregular Simple Future goal (*haré / haremos / tendré / tendremos / podré / podremos / saldré*).",
            keywords: ["hare", "haremos", "tendre", "tendremos", "podre", "podremos", "saldre", "saldremos", "sabre", "habra"],
          },
          {
            point: "Second grammatical person conjugated accurately alongside *yo* (*dio / dijo / recetó / van a / vamos a / tendremos / haremos / podemos*).",
            keywords: ["dio", "dijo", "receto", "van a", "vamos a", "va a", "tendremos", "haremos", "podremos", "fuimos", "estuvo", "tuvo", "preparan", "cocinan"],
          },
        ],
        hints: [
          "Anchor Sentence 1 with *desde hace* + Present (*Practico… desde hace…*) or a boot verb (*duermo / juego*).",
          "Bring in a second person naturally: *el médico me dio…*, *mis padres van a preparar…*, and *tendremos hábitos más saludables*.",
          "Check zero accents on *estuve, tuve, dio, fui, tendremos* and mandatory accents on *haré, tendré, podré*!",
        ],
        commonError:
          "Keeping every verb in the *yo* form (missing the multi-person requirement), adding accents to *✗ estuvé / dió / tendrémos*, or using preterite with *desde hace*.",
      },
      {
        id: "four-tenses-grammar-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Execute a top-band 4-sentence multi-tense translation with zero grammar slips",
        marks: 6,
        question:
          "Translate this 4-sentence English story into spotless Spain-standard Spanish (testing boot verbs, *-car/-gar*, zero-accent irregulars, reflexive Immediate Future, regular *ir* Simple Future, and irregular Simple Futures):\n\n" +
          "1. Every winter we can (*poder*) ski in the mountains, and I prefer (*preferir*) snowboarding (*hacer snowboard*).\n" +
          "2. Last February I arrived (*llegar*) late, I took (*sacar*) amazing photos, and my sister made (*hacer*) hot chocolate.\n" +
          "3. Tonight we are going to meet up (*quedar*) at the cinema and I am going to get dressed (*vestirse*) quickly.\n" +
          "4. Next year we will go (*ir*) to Granada, we will be able (*poder*) to visit the Alhambra, and there will be (*haber*) a flamenco show.",
        modelAnswer:
          "Todos los inviernos podemos esquiar en la montaña y prefiero hacer snowboard. En febrero pasado llegué tarde, saqué fotos increíbles y mi hermana hizo chocolate caliente. Esta noche vamos a quedar en el cine y voy a vestirme rápido. El año que viene iremos a Granada, podremos visitar la Alhambra y habrá un espectáculo de flamenco.",
        markScheme: [
          {
            point: "Sentence 1: outside-the-boot *nosotros* **podemos** (plus *e→ie* *prefiero*).",
            keywords: ["podemos"],
          },
          {
            point: "Sentence 2: *-gar → -gué* **llegué** and *-car → -qué* **saqué**.",
            keywords: ["llegue", "saque"],
          },
          {
            point: "Sentence 2: zero-accent *c→z* *él/ella* preterite **hizo**.",
            keywords: ["hizo"],
          },
          {
            point: "Sentence 3: reflexive Immediate Future **voy a vestirme** / **me voy a vestir** (alongside *vamos a quedar*).",
            keywords: ["voy a vestirme", "me voy a vestir", "vamos a quedar"],
          },
          {
            point: "Sentence 4: unaccented *-emos* Simple Futures **iremos** (regular *ir*) and **podremos** (Drop-E stem).",
            keywords: ["podremos", "iremos"],
          },
          {
            point: "Sentence 4: impersonal Drop-E Simple Future **habrá** (*there will be*).",
            keywords: ["habra"],
          },
        ],
        hints: [
          "Sentence 1: keep *podemos* outside the boot and shift *prefiero* (*e→ie*) inside the boot.",
          "Sentence 2: apply *-gar → -gué* (**llegué**), *-car → -qué* (**saqué**), and zero-accent **hizo** (lowercase month *febrero*!).",
          "Sentences 3–4: keep *a* in **vamos a quedar** and **voy a vestirme**, leave *-emos* unaccented in **iremos / podremos**, and write **habrá** for 'there will be'.",
        ],
        commonError:
          "Writing *✗ puedemos*, *✗ llegé / sacé*, *✗ hico*, *✗ voy a vestir* (missing *me*), *✗ podrémos / irémos* (illegal accents on *-emos*), or *✗ haberá* instead of **habrá**.",
      },
    ],
  },
];
