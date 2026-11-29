import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Body Parts, Symptoms & Pharmacy Advice
  // ===========================================================================
  {
    id: "body-illness-treatment-p3",
    title: "Written Paper 3 — Body Parts, Symptoms & Pharmacy Advice",
    questions: [
      {
        id: "body-illness-treatment-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        strategy: "Match duele/duelen to the body part, swap possessives for el/la/los/las, and use mucho (never muy)",
        question:
          "Translate these two short sentences accurately into Spanish (include definite articles and intensifiers):\n1. 'My shoulder hurts a bit.'\n2. 'Our feet hurt a lot.'",
        marks: 2,
        modelAnswer:
          "1. Me duele un poco el hombro. 2. Nos duelen mucho los pies.",
        markScheme: [
          {
            point: "Uses singular **me duele** + **un poco** + masculine definite article **el hombro**",
            keywords: ["me duele un poco el hombro", "me duele el hombro un poco"],
          },
          {
            point: "Uses plural **nos duelen** + **mucho** (not *muy*) + masculine plural **los pies**",
            keywords: ["nos duelen mucho los pies", "nos duelen los pies mucho"],
          },
        ],
        hints: [
          "Check the indirect object pronouns: *me* for 'my' and *nos* for 'our' — never add *mi* or *nuestros* before the body part.",
          "Use *mucho* (never *muy*) after *doler*, and check singular *duele* vs plural *duelen*.",
        ],
        commonError:
          "Writing possessive *mi hombro* or *nuestros pies*, using *muy* instead of *mucho*, or keeping singular *nos duele* with plural *los pies*.",
      },
      {
        id: "body-illness-treatment-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "illnesses-symptoms-injuries",
        strategy: "Use tener + noun without un/una, and estar + agreeing adjective for temporary physical states",
        question:
          "Translate these two sentences accurately into Spanish for a **male** speaker, separating symptom nouns (*tener*) from state adjectives (*estar*):\n1. 'I have the chills and the flu.'\n2. 'I am exhausted and I look pale.'",
        marks: 2,
        modelAnswer:
          "1. Tengo escalofríos y tengo gripe. 2. Estoy agotado y estoy pálido.",
        markScheme: [
          {
            point: "Uses **tengo** + symptom nouns **escalofríos** and **gripe** without *un/una*",
            keywords: ["tengo escalofrios y gripe", "tengo escalofrios y tengo gripe"],
          },
          {
            point: "Uses **estoy** + masculine singular adjectives **agotado** and **pálido**",
            keywords: ["estoy agotado y palido", "estoy agotado y estoy palido"],
          },
        ],
        hints: [
          "Core illness nouns (*escalofríos, gripe*) pair with *tener* and drop *un/una*.",
          "Temporary states (*agotado, pálido*) take *estar* with masculine *-o* endings for a male speaker — mind the accents on *escalofríos* and *pálido*!",
        ],
        commonError:
          "Pairing *estoy* with noun symptoms (*estoy gripe*), adding *una gripe*, or dropping the written accents on *escalofríos* and *pálido*.",
      },
      {
        id: "body-illness-treatment-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "body-parts-doler",
        strategy: "Check IOP after A + person, feminine gender traps (la mano), and Preterite singular vs plural doler",
        question:
          "Each of these three Spanish sentences contains a grammar mistake. Rewrite ALL THREE sentences accurately in Spanish:\n- *A Elena duele la nariz.*\n- *Me duele el mano derecho.*\n- *Ayer me dolió los dientes.*",
        marks: 3,
        modelAnswer:
          "1. A Elena le duele la nariz. 2. Me duele la mano derecha. 3. Ayer me dolieron los dientes.",
        markScheme: [
          {
            point: "Keeps required indirect object pronoun **le** after *A Elena* → **A Elena le duele la nariz**",
            keywords: ["a elena le duele la nariz", "le duele la nariz"],
          },
          {
            point: "Corrects gender trap to feminine **la mano derecha** (or **me duele la mano**)",
            keywords: ["me duele la mano"],
          },
          {
            point: "Corrects Preterite verb to plural **dolieron** to match *los dientes*",
            keywords: ["me dolieron los dientes", "dolieron los dientes"],
          },
        ],
        hints: [
          "In sentence 1, *A + person* NEVER replaces the pronoun *le / les* — you must keep both.",
          "In sentence 2, remember the famous feminine *-o* body part and agree *derecha* with it too.",
          "In sentence 3, count the body part (*los dientes* = plural) and pick the plural Preterite of *doler*.",
        ],
        commonError:
          "Dropping *le* after *A Elena*, changing *el mano* to *la mano* while leaving masculine *derecho*, or keeping singular *dolió* with plural *los dientes*.",
      },
      {
        id: "body-illness-treatment-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        strategy: "Form reflexive perfect injuries with me/te/se + he/has/ha + invariable participle + el/la + body part",
        question:
          "Translate these three recent-injury statements accurately into Spanish using the **reflexive perfect**:\n1. 'I have hurt my elbow.' (use *hacerse daño*)\n2. 'My brother has broken his finger.'\n3. 'Have you cut your foot?' (informal *tú*)",
        marks: 3,
        modelAnswer:
          "1. Me he hecho daño en el codo. 2. Mi hermano se ha roto el dedo. 3. ¿Te has cortado el pie?",
        markScheme: [
          {
            point: "Uses *me he* + irregular participle **hecho** + *daño en el codo*",
            keywords: ["me he hecho dano en el codo"],
          },
          {
            point: "Uses *se ha* + irregular participle **roto** + definite article **el dedo**",
            keywords: ["se ha roto el dedo"],
          },
          {
            point: "Uses *tú* reflexive perfect **¿te has cortado el pie?** with masculine **el pie**",
            keywords: ["te has cortado el pie"],
          },
        ],
        hints: [
          "Match each reflexive pronoun and *haber* form to the subject: *me he*, *se ha*, *te has*.",
          "Watch the two irregular participles: *hacer → hecho* and *romper → roto*.",
          "Use definite articles (*el codo, el dedo, el pie*) — never *mi, su* or *tu*.",
        ],
        commonError:
          "Writing regularised *hacido* or *rompido*, slipping possessive pronouns (*mi/su/tu*) before the body parts, or mismatching *me/te/se*.",
      },
      {
        id: "body-illness-treatment-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        strategy: "Lock ongoing duration verbs into the Present tense with desde hace or ¿Desde cuándo…?",
        question:
          "Translate these three ongoing-symptom sentences accurately into Spanish using **Present tense + *desde hace*** (or the equivalent *Hace… que…* / *¿Desde cuándo…?* frame):\n1. 'I have had an allergy to pollen for two weeks.'\n2. 'My eyes have hurt for six hours.'\n3. 'How long have you felt dizzy?' (ask a male friend using informal *tú*)",
        marks: 3,
        modelAnswer:
          "1. Tengo alergia al polen desde hace dos semanas. 2. Me duelen los ojos desde hace seis horas. 3. ¿Desde cuándo estás mareado?",
        markScheme: [
          {
            point: "Present **tengo alergia al polen** (*a + el = al*) + **desde hace dos semanas** (or *hace dos semanas que*)",
            keywords: ["tengo alergia al polen desde hace dos semanas", "hace dos semanas que tengo alergia al polen"],
          },
          {
            point: "Present plural **me duelen los ojos** + **desde hace seis horas** (or *hace seis horas que*)",
            keywords: ["me duelen los ojos desde hace seis horas", "hace seis horas que me duelen los ojos"],
          },
          {
            point: "Ongoing duration question in Present: **¿Desde cuándo estás mareado?** or **¿Cuánto tiempo hace que estás mareado?**",
            keywords: ["desde cuando estas mareado", "cuanto tiempo hace que estas mareado"],
          },
        ],
        hints: [
          "Because every symptom is STILL happening right now, lock all three main verbs into the Present tense (*tengo, duelen, estás*).",
          "Contract *a + el* to *al* in *tener alergia al polen*.",
          "For #3, use either *¿Desde cuándo + Present?* or *¿Cuánto tiempo hace que + Present?* with masculine *mareado*.",
        ],
        commonError:
          "Translating English 'have had' literally with the perfect tense (*he tenido / he estado*) instead of the Present tense, or forgetting the contraction *al*.",
      },
      {
        id: "body-illness-treatment-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        strategy: "Separate ser/estar/tener errors, expose false friends, and fix irregular past participles",
        question:
          "Read this faulty sick note written by a male Year 9 student:\n*«Hola profesora, no puedo venir porque soy constipado y estoy una insolación. Además, me he rompido la pierna.»*\nIdentify and fix ALL THREE errors (write the corrected Spanish phrase for each AND briefly explain the false-friend meaning of *constipado*):",
        marks: 3,
        modelAnswer:
          "1. Estoy constipado — use 'estar' for a temporary condition, and note that 'constipado' is a false friend meaning 'having a blocked-up cold' (NOT 'constipated'). 2. Tengo una insolación — 'una insolación' (sunstroke) is a noun, so it requires 'tener'. 3. Me he roto la pierna — 'romper' has the irregular past participle 'roto', never 'rompido'.",
        markScheme: [
          {
            point: "Corrects to **estoy constipado** AND notes that *constipado* means having a cold (not constipated)",
            keywords: ["estoy constipado"],
          },
          {
            point: "Corrects *estoy una insolación* to **tengo una insolación** (*tener* + noun)",
            keywords: ["tengo una insolacion"],
          },
          {
            point: "Corrects *me he rompido* to irregular **me he roto**",
            keywords: ["me he roto"],
          },
        ],
        hints: [
          "Check each verb choice: temporary state (*estar*), countable symptom noun (*tener*), and irregular past participle after *he*.",
          "Remember the famous Year 9 Spanish false friend: *constipado* is a synonym of *resfriado*!",
        ],
        commonError:
          "Translating *constipado* as 'constipated', leaving *ser* with a temporary illness, or overlooking *rompido → roto*.",
      },
      {
        id: "body-illness-treatment-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        strategy: "Keep polite usted consistent (tiene que / debe + ponerse) and match remedies to symptoms",
        question:
          "Write a polite pharmacy advice note (**40–55 words**) in Spanish using formal ***usted*** for an adult tourist in Málaga who has **sunburn on the back** and **irritated eyes**. Include:\n1. Formal *usted* advice using *Tiene que* or *Debe* + reflexive infinitive (*ponerse*)\n2. A soothing topical treatment (*crema / pomada*) for the sunburn\n3. Eye drops (*gotas*) with a clear dosage or frequency phrase (*dos veces al día / cada ocho horas*)\n4. One sensible lifestyle tip (*evitar el sol* or *beber mucha agua*)",
        marks: 4,
        modelAnswer:
          "Buenos días. Para la quemadura de sol en la espalda, tiene que ponerse esta pomada calmante dos veces al día. Para los ojos, debe ponerse dos gotas en cada ojo cada ocho horas. Además, es importante evitar el sol y beber mucha agua. Si no mejora en dos días, vaya al centro de salud.",
        markScheme: [
          {
            point: "Uses formal *usted* advice opener (*tiene que / debe / debería*) + reflexive **ponerse** (not *ponerte*)",
            keywords: ["tiene que ponerse", "debe ponerse", "deberia ponerse"],
          },
          {
            point: "Recommends topical **crema** or **pomada** for the sunburn",
            keywords: ["pomada", "crema"],
          },
          {
            point: "Recommends **gotas** with a clear dosage/frequency (*cada ocho horas / dos veces al día / tres veces al día*)",
            keywords: ["gotas"],
          },
          {
            point: "Includes a sensible lifestyle instruction (*evitar el sol / beber mucha agua / beber líquidos / descansar*)",
            keywords: ["evitar el sol", "beber mucha agua", "beber liquidos", "descansar"],
          },
        ],
        hints: [
          "For formal *usted*, use third-person singular *tiene que / debe* and keep the reflexive pronoun as *-se* (*ponerse*, NOT *ponerte*).",
          "Check gender on *esta crema / esta pomada* (feminine) and *mucha agua* (feminine!).",
          "Include an exact dosage phrase like *dos veces al día* or *cada ocho horas*.",
        ],
        commonError:
          "Mixing informal *tú* (*tienes que ponerte*) with formal *usted* (*tiene que ponerse*), or writing masculine *este crema / mucho agua*.",
      },
      {
        id: "body-illness-treatment-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "body-parts-doler",
        strategy: "Track both the person (le vs les) and the total number of hurting body parts (duele vs duelen / dolió vs dolieron)",
        question:
          "Write a **4-sentence sports-clinic triage report** in Spanish summarising aches after a tournament, using **four different body parts** and **zero possessives**:\n1. One singular present ache for *Mateo* (*A Mateo…*)\n2. One plural present ache for *Sofía* (*A Sofía…*)\n3. One compound-subject ache (two singular body parts joined by *y*) for *los defensas* (*A los defensas…*)\n4. One past Preterite ache for yourself (*Ayer…*)",
        marks: 4,
        modelAnswer:
          "A Mateo le duele mucho el tobillo derecho. A Sofía le duelen las rodillas después del partido. A los defensas les duelen la espalda y el cuello. Ayer me dolió el estómago, pero hoy ya estoy mejor.",
        markScheme: [
          {
            point: "Singular present ache for Mateo using **A Mateo le duele** + *el/la*",
            keywords: ["a mateo le duele"],
          },
          {
            point: "Plural present ache for Sofía using **A Sofía le duelen** + *los/las*",
            keywords: ["a sofia le duelen"],
          },
          {
            point: "Compound-subject plural ache for *los defensas* using **les duelen**",
            keywords: ["les duelen"],
          },
          {
            point: "Completed past ache using Preterite **me dolió** or **me dolieron**",
            keywords: ["me dolio", "me dolieron"],
          },
        ],
        hints: [
          "Always place *A* before a named person/group AND keep *le* (singular person) or *les* (plural people).",
          "Two singular body parts joined by *y* form a plural subject → use **duelen**!",
          "For sentence 4, switch *doler* to the Preterite: *me dolió* (1 part) or *me dolieron* (2+ parts).",
        ],
        commonError:
          "Using singular *les duele* for a compound subject of two body parts, forgetting *A* before the name, or using *le* instead of *les* for *los defensas*.",
      },
      {
        id: "body-illness-treatment-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        strategy: "Control 3rd-person Preterite irregulars (se cayó, hizo, puso) and combine Past, Present and Future cleanly",
        question:
          "Translate this short accident report into accurate Spanish across **three tenses**:\n*'Last Sunday my brother fell off his bike and broke his wrist. We went to A&E and the doctor gave him an X-ray and put a cast on him. Now he is calmer, and next week he will rest at home.'*",
        marks: 5,
        modelAnswer:
          "El domingo pasado mi hermano se cayó de la bicicleta y se rompió la muñeca. Fuimos a urgencias y el médico le hizo una radiografía y le puso una escayola. Ahora está más tranquilo y la semana que viene descansará en casa.",
        markScheme: [
          {
            point: "Preterite *él* of *caerse* (*i → y*, accent on *ó*): **se cayó de la bicicleta / bici**",
            keywords: ["se cayo de la bicicleta", "se cayo de la bici"],
          },
          {
            point: "Preterite *él* of *romperse* + definite article: **se rompió la muñeca**",
            keywords: ["se rompio la muneca"],
          },
          {
            point: "Preterite *nosotros* of *ir*: **fuimos a urgencias**",
            keywords: ["fuimos a urgencias"],
          },
          {
            point: "Irregular Preterites with indirect pronoun *le* (NO accents on *hizo / puso*): **le hizo una radiografía** and **le puso una escayola**",
            keywords: ["le hizo una radiografia", "le puso una escayola"],
          },
          {
            point: "Present status (*ahora está*) + Future recovery (**descansará en casa** / **va a descansar en casa**)",
            keywords: ["descansara en casa", "va a descansar en casa"],
          },
        ],
        hints: [
          "Remember the *i → y* shift in *él/ella* Preterite of *caerse* (*se cayó*) and the *ñ* in *la muñeca*.",
          "Indirect object pronoun for 'him' is *le* (*le hizo*, *le puso*), and neither *hizo* nor *puso* takes a written accent.",
          "Finish with *ahora está más tranquilo* (Present) and *descansará en casa* (Simple Future, accent on *-á*!).",
        ],
        commonError:
          "Writing *se caí* instead of *se cayó*, putting false accents on *hizo* or *puso*, or using possessive *su muñeca* instead of definite article *la muñeca*.",
      },
      {
        id: "body-illness-treatment-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        strategy: "Structure a 3-tense voice message cleanly: Preterite accident → Present + desde hace → Future recovery",
        question:
          "Write a **voice-message transcript (60–80 words)** in Spanish to your host family in Salamanca explaining an injury you suffered during a class hike yesterday. Make sure you include:\n1. How the accident happened yesterday in the **Preterite**\n2. Your visit to the health centre or pharmacy and the treatment you received in the **Preterite**\n3. How you feel now in the **Present** plus one ongoing symptom using ***desde hace***\n4. One medical instruction you must follow (*tengo que / debo + inf.*)\n5. Your recovery plan for tomorrow or next week in the **Future**",
        marks: 5,
        modelAnswer:
          "¡Hola familia! Ayer durante la excursión por la montaña me caí en un camino y me torcí el tobillo izquierdo. Fui al centro de salud con el profesor y la médica me examinó, me puso una venda y me dio analgésicos. Hoy estoy más tranquilo, pero todavía me duele mucho el pie desde hace veinte horas. Tengo que descansar en cama y no hacer deporte. Mañana beberé mucha agua y la semana que viene volveré a caminar con vosotros.",
        markScheme: [
          {
            point: "Narrates yesterday's accident accurately in the Preterite (*me caí / me torcí / me corté / me rompí*)",
            keywords: ["me cai", "me torci", "me corte", "me rompi"],
          },
          {
            point: "States clinic/pharmacy visit and treatment in the Preterite (*fui / me examinó / me puso / me dio / me hizo*)",
            keywords: ["me examino", "me puso", "me dio", "me hizo", "fui al centro de salud", "fui a urgencias", "fui a la farmacia"],
          },
          {
            point: "Describes ongoing symptom today using **Present tense + desde hace**",
            keywords: ["desde hace"],
          },
          {
            point: "Includes a medical instruction using *tengo que / debo* + infinitive",
            keywords: ["tengo que descansar", "debo descansar", "tengo que tomar", "debo tomar", "tengo que ponerme", "debo ponerme", "tengo que beber", "debo beber"],
          },
          {
            point: "Ends with a clear Future recovery plan (*Simple Future* or *voy a + inf.*)",
            keywords: ["bebere", "volvere", "descansare", "tomare", "podre", "voy a descansar", "voy a beber", "voy a tomar"],
          },
        ],
        hints: [
          "Follow the 3-stage timeline: Past (*ayer + Preterite*), Present (*hoy + desde hace*), and Future (*mañana / la semana que viene*).",
          "Check accents carefully: *me caí, me torcí, examinó, médico, días, beberé, volveré* need accents, whereas *fui, dio, puso, hizo* take NONE.",
        ],
        commonError:
          "Dropping accents on *me caí / me torcí / volveré*, adding false accents to *fui / dio / puso*, or using the Preterite with *desde hace*.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Consultations, Error Analysis & Multi-Tense Narratives
  // ===========================================================================
  {
    id: "body-illness-treatment-p4",
    title: "Written Paper 4 — Consultations, Error Analysis & Multi-Tense Narratives",
    questions: [
      {
        id: "body-illness-treatment-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        strategy: "Match te duele / te duelen to the body part and include inverted question marks and accents",
        question:
          "Translate these two medical questions into accurate Spanish (informal *tú*):\n1. 'Where does it hurt?'\n2. 'Do your back teeth hurt a lot?' (use *las muelas*)",
        marks: 2,
        modelAnswer:
          "1. ¿Dónde te duele? 2. ¿Te duelen mucho las muelas?",
        markScheme: [
          {
            point: "Accurate location question **¿Dónde te duele?** (accent on *ó*, inverted *¿*)",
            keywords: ["donde te duele"],
          },
          {
            point: "Plural **¿Te duelen mucho las muelas?** (*duelen* + *mucho* + definite article *las*)",
            keywords: ["te duelen mucho las muelas", "te duelen las muelas mucho"],
          },
        ],
        hints: [
          "Question words like *¿Dónde?* always carry a written accent in Spanish.",
          "*Las muelas* is plural, so use *duelen* and *mucho* (never *muy* or *tus*).",
        ],
        commonError:
          "Omitting the accent on *¿Dónde?*, writing *muy* instead of *mucho*, or using singular *te duele* with plural *las muelas*.",
      },
      {
        id: "body-illness-treatment-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "pharmacy-doctor-remedies",
        strategy: "Match Spain-standard pharmacy nouns (tirita, jarabe) to everyday minor ailments with accurate gender",
        question:
          "Write two short Spanish recommendation sentences naming the exact Spain-standard pharmacy remedy for each problem:\n1. A small finger cut (recommend a sticking plaster)\n2. A persistent cough (recommend cough syrup)",
        marks: 2,
        modelAnswer:
          "1. Necesitas ponerte una tirita en el dedo. 2. Debes tomar una cucharada de jarabe para la tos.",
        markScheme: [
          {
            point: "Recommends **una tirita** (feminine, Spain-standard plaster) for the cut",
            keywords: ["tirita"],
          },
          {
            point: "Recommends **jarabe** (masculine) for the cough",
            keywords: ["jarabe"],
          },
        ],
        hints: [
          "Spain-standard vocabulary distinguishes *una tirita* (sticking plaster) from *una venda* (bandage) and *una escayola* (plaster cast).",
          "Pair *debes / tienes que / necesitas* directly with an infinitive (*ponerte, tomar*).",
        ],
        commonError:
          "Confusing *una tirita* with *una venda* or *una escayola*, or using feminine *una jarabe* instead of masculine *un / el jarabe*.",
      },
      {
        id: "body-illness-treatment-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        strategy: "Decode authentic Spanish symptoms carefully and guard against the constipada false friend",
        question:
          "Read Clara's morning message to her teacher and answer ALL FOUR parts in **English**:\n*«Buenos días, señora Ruiz. Hoy no puedo asistir a clase porque anoche empecé a estornudar y hoy estoy muy constipada y pálida. Además, tengo escalofríos y una infección de oído, así que me quedaré en cama.»*\n1. What symptom started last night?\n2. What does *estoy muy constipada* accurately mean here?\n3. Name TWO other symptoms Clara has today.\n4. What will Clara do today?",
        marks: 4,
        modelAnswer:
          "1. She started sneezing last night. 2. She has a heavy blocked-up cold (NOT constipated). 3. She looks pale, has chills, and has an ear infection. 4. She will stay in bed.",
        markScheme: [
          {
            point: "Identifies **sneezing** (*estornudar*) from last night",
            keywords: ["sneez"],
          },
          {
            point: "Accurately translates *constipada* as having a **cold** (avoiding the false-friend trap)",
            keywords: ["cold"],
          },
          {
            point: "Names two other symptoms: **pale**, **chills**, or **ear infection**",
            keywords: ["pale", "chills", "ear infection"],
          },
          {
            point: "States she will **stay in bed** (*me quedaré en cama*)",
            keywords: ["stay in bed", "staying in bed", "remain in bed"],
          },
        ],
        hints: [
          "Distinguish *toser* (to cough) from *estornudar* (to sneeze).",
          "Alert! *Constipada* is the classic Spanish false friend — recall its true synonym *resfriada*.",
          "Check *escalofríos* (notice *frío* inside it!) and *infección de oído*.",
        ],
        commonError:
          "Translating *constipada* as 'constipated' instead of 'having a blocked-up cold', or confusing *estornudar* (sneeze) with *toser* (cough).",
      },
      {
        id: "body-illness-treatment-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        strategy: "Switch seamlessly between Present + desde hace, Hace + time + que + Present, and duration questions",
        question:
          "Transform each ongoing-symptom sentence into its equivalent Spanish duration frame (keep the **Present tense** in every answer):\n1. *Me duele el cuello desde hace dos días.* → rewrite starting with *Hace…*\n2. *Hace tres horas que tengo náuseas.* → rewrite putting *desde hace* after the symptom\n3. *¿Desde cuándo te duelen los oídos?* → rewrite using the *¿Cuánto tiempo…?* duration question",
        marks: 3,
        modelAnswer:
          "1. Hace dos días que me duele el cuello. 2. Tengo náuseas desde hace tres horas. 3. ¿Cuánto tiempo hace que te duelen los oídos?",
        markScheme: [
          {
            point: "Rewrites #1 with **Hace dos días que** + Present *me duele el cuello*",
            keywords: ["hace dos dias que"],
          },
          {
            point: "Rewrites #2 with Present *tengo náuseas* + **desde hace tres horas**",
            keywords: ["desde hace tres horas"],
          },
          {
            point: "Rewrites #3 with **¿Cuánto tiempo hace que** + Present *te duelen los oídos*?",
            keywords: ["cuanto tiempo hace que"],
          },
        ],
        hints: [
          "In #1, follow the exact pattern: *Hace + time + que + Present tense* (drop *desde*).",
          "In #2, lead with the Present-tense symptom (*Tengo náuseas*), then attach *desde hace + time*.",
          "In #3, combine *¿Cuánto tiempo hace que…?* directly with Present tense *te duelen los oídos*.",
        ],
        commonError:
          "Keeping *desde* inside *Hace dos días que*, switching *hace* to Preterite *hizo*, or forgetting *que* after *Hace + time*.",
      },
      {
        id: "body-illness-treatment-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        strategy: "Match cuesta/cuestan and esta/estas to singular/plural feminine pharmacy nouns, and pair hay que + infinitive",
        question:
          "Translate these three pharmacy lines accurately into Spanish:\n1. 'How much does this cream cost?'\n2. 'How much do these drops cost?'\n3. 'One must take one tablet after eating.' (use *hay que*)",
        marks: 3,
        modelAnswer:
          "1. ¿Cuánto cuesta esta crema? 2. ¿Cuánto cuestan estas gotas? 3. Hay que tomar una pastilla después de comer.",
        markScheme: [
          {
            point: "Singular question **¿Cuánto cuesta esta crema?** (feminine *esta*)",
            keywords: ["cuanto cuesta esta crema"],
          },
          {
            point: "Plural question **¿Cuánto cuestan estas gotas?** (plural *cuestan*, feminine plural *estas*)",
            keywords: ["cuanto cuestan estas gotas"],
          },
          {
            point: "Impersonal advice **Hay que tomar** + *una pastilla / un comprimido* + **después de comer**",
            keywords: ["hay que tomar una pastilla despues de comer", "hay que tomar un comprimido despues de comer"],
          },
        ],
        hints: [
          "*¿Cuánto?* stays invariable when asking prices; agree the verb (*cuesta / cuestan*) and demonstrative (*esta / estas*) with the noun.",
          "Both *la crema* and *las gotas* are feminine.",
          "Follow *hay que* directly with an infinitive (*tomar*) and remember the accent on *después*.",
        ],
        commonError:
          "Using singular *cuesta* with plural *estas gotas*, writing masculine *este crema / estos gotas*, or conjugating *tomas* after *hay que*.",
      },
      {
        id: "body-illness-treatment-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        strategy: "Convert key accident and medical verbs accurately into the Preterite, checking -gar → -gué and accent-free irregulars",
        question:
          "Rewrite ALL FOUR Present-tense sentences into the **Preterite** (completed past, keeping the same subject):\n- *Juego al tenis y me tuerzo la muñeca.*\n- *Voy al hospital con mi madre.*\n- *La médica me examina y me da pastillas.*\n- *Tengo que quedarme en casa.*",
        marks: 4,
        modelAnswer:
          "1. Jugué al tenis y me torcí la muñeca. 2. Fui al hospital con mi madre. 3. La médica me examinó y me dio pastillas. 4. Tuve que quedarme en casa.",
        markScheme: [
          {
            point: "Uses spelling-change **jugué** (*-gar → -gué*) and **me torcí** (accent on *í*)",
            keywords: ["jugue al tenis y me torci"],
          },
          {
            point: "Uses irregular Preterite **fui** (NO accent!)",
            keywords: ["fui"],
          },
          {
            point: "Uses accented **me examinó** and accent-free irregular **me dio**",
            keywords: ["me examino y me dio"],
          },
          {
            point: "Uses irregular Preterite **tuve** (*tuve que quedarme en casa*, NO accent!)",
            keywords: ["tuve"],
          },
        ],
        hints: [
          "In #1, protect the hard *g* in *jugar* (*-gar → -gué*) and drop the stem-change on *torcerse* (*me torcí*).",
          "In #2, #3 and #4, remember that *fui, dio* and *tuve* take **NO written accent**, whereas *jugué, torcí* and *examinó* **DO**!",
        ],
        commonError:
          "Spelling *jugé* without *u*, adding false accents to *fuí, dió* or *tuvé*, or forgetting accents on *jugué, torcí* and *examinó*.",
      },
      {
        id: "body-illness-treatment-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        strategy: "Combine female adjective agreement (-a) with estar, fixed nouns with tener, and invariable -o participles after haber",
        question:
          "Write a short **clinic intake card (35–50 words)** in Spanish for a **female** patient named Sofía arriving at *el centro de salud* in Seville. Include:\n1. Opening by stating clearly that she does not feel well (using *encontrarse* or *estar*)\n2. Two symptom nouns with *tener*\n3. Two physical state adjectives with *estar* showing accurate **feminine** agreement\n4. One recent injury using *me he + past participle* (keep the participle invariable!)",
        marks: 4,
        modelAnswer:
          "Buenos días, soy Sofía y no me encuentro bien. Tengo fiebre alta y tengo náuseas desde ayer. Además, estoy muy mareada y agotada. Por si fuera poco, me he quemado la mano izquierda en la cocina y necesito ayuda.",
        markScheme: [
          {
            point: "Opens naturally stating she feels unwell (*no me encuentro bien / estoy fatal / estoy mal*)",
            keywords: ["no me encuentro bien", "estoy fatal", "estoy mal"],
          },
          {
            point: "Includes symptom nouns with **tener** (*fiebre, tos, náuseas, gripe, catarro, escalofríos, dolor de…*)",
            keywords: ["tengo fiebre", "tengo tos", "tengo nauseas", "tengo catarro", "tengo gripe", "tengo escalofrios", "tengo dolor de"],
          },
          {
            point: "Uses **estar** + feminine singular **-a** adjectives (*mareada, agotada, cansada, enferma, pálida, resfriada*)",
            keywords: ["mareada", "agotada", "cansada", "enferma", "resfriada", "constipada", "palida"],
          },
          {
            point: "States a recent injury with reflexive perfect **me he + invariable participle**",
            keywords: ["me he quemado", "me he cortado", "me he roto", "me he torcido", "me he hecho dano"],
          },
        ],
        hints: [
          "Agree every *estar* adjective to feminine singular *-a* for Sofía (*mareada, cansada, agotada, pálida*).",
          "Keep the past participle after *me he* ending in *-o* (*me he quemado / cortado / roto / torcido*) — NEVER *-a*!",
        ],
        commonError:
          "Leaving *estar* adjectives masculine (*mareado, cansado*) for Sofía, or wrongly changing the participle after *he* to feminine (*me he quemada*).",
      },
      {
        id: "body-illness-treatment-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "body-parts-doler",
        strategy: "Audit every doler clause for IOP, verb number, definite article, intensifier, and inner-ear vocabulary",
        question:
          "Error-detective challenge! Rewrite ALL FOUR faulty Spanish sentences with **100% accuracy**:\n1. *¿Os duelen vuestros oídos?*\n2. *Me duele muy el pie y el tobillo.* (replace *muy* with *muchísimo* and check the verb!)\n3. *A mis primos le duele las piernas.*\n4. *Me duele la oreja izquierda desde hace cuatro días.* (fix for an **inner** earache!)",
        marks: 4,
        modelAnswer:
          "1. ¿Os duelen los oídos? 2. Me duelen muchísimo el pie y el tobillo. 3. A mis primos les duelen las piernas. 4. Me duele el oído izquierdo desde hace cuatro días.",
        markScheme: [
          {
            point: "Replaces possessive *vuestros* with definite article **los oídos** → **¿Os duelen los oídos?**",
            keywords: ["os duelen los oidos"],
          },
          {
            point: "Uses plural **me duelen** + **muchísimo** for the compound subject (*el pie y el tobillo*)",
            keywords: ["me duelen muchisimo"],
          },
          {
            point: "Fixes BOTH pronoun **les** and plural verb **duelen** → **A mis primos les duelen las piernas**",
            keywords: ["les duelen las piernas", "a mis primos les duelen"],
          },
          {
            point: "Replaces outer *la oreja* with masculine inner ear **el oído izquierdo**",
            keywords: ["el oido izquierdo", "me duele el oido"],
          },
        ],
        hints: [
          "In #1, strip the redundant possessive and use a definite article.",
          "In #2, two singular nouns joined by *y* require plural *duelen*, and *doler* takes *mucho / muchísimo*, never *muy*.",
          "In #3, check BOTH *mis primos* (plural → *les*) and *las piernas* (plural → *duelen*).",
          "In #4, switching feminine *la oreja* to masculine *el oído* also changes *izquierda* → *izquierdo*!",
        ],
        commonError:
          "Fixing only one of the two errors in #2 or #3, or switching to *el oído* in #4 while forgetting to change *izquierda* to masculine *izquierdo*.",
      },
      {
        id: "body-illness-treatment-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        strategy: "Build an authentic 5-turn pharmacy dialogue pairing Present + desde hace with remedy, dosage and prescription questions",
        question:
          "Write a **5-line role-play dialogue** in Spanish between a **Spanish pharmacist** (*Farmacéutico/a*) and a **teenage patient** (*Paciente*, informal *tú*) who has earache and a cold. Include:\n1. Pharmacist greeting and asking what is wrong\n2. Patient describing inner earache with *desde hace* plus one *tener / estar* symptom\n3. Pharmacist asking a follow-up question about fever or allergies\n4. Patient replying and asking whether a prescription (*una receta*) is needed\n5. Pharmacist advising a specific remedy (*gotas / pastillas*), dosage (*cada ocho horas / dos veces al día*) and follow-up advice",
        marks: 5,
        modelAnswer:
          "Farmacéutico: Buenos días, ¿qué te pasa?\nPaciente: No me encuentro bien; me duelen los oídos desde hace tres días y estoy muy resfriado.\nFarmacéutico: ¿Tienes fiebre o alergia a algún medicamento?\nPaciente: No tengo fiebre ni alergias. ¿Necesito una receta para comprar algo?\nFarmacéutico: Para estas gotas no necesitas receta; debes ponerte dos gotas cada ocho horas y si no mejoras, ve al médico.",
        markScheme: [
          {
            point: "Pharmacist greets and asks what is wrong (*¿qué te pasa? / ¿qué te duele?*)",
            keywords: ["que te pasa", "que te duele", "como te encuentras"],
          },
          {
            point: "Patient states inner earache (*oído/oídos*) with Present tense + **desde hace**",
            keywords: ["desde hace"],
          },
          {
            point: "Pharmacist asks about **fiebre**, **tos** or **alergia**",
            keywords: ["tienes fiebre", "alergia", "tienes tos"],
          },
          {
            point: "Patient asks whether a prescription (**receta**) is required",
            keywords: ["necesito una receta", "una receta"],
          },
          {
            point: "Pharmacist prescribes **gotas / pastillas** with clear dosage (*cada ocho horas / dos veces al día*)",
            keywords: ["cada ocho horas", "cada seis horas", "dos veces al dia", "tres veces al dia"],
          },
        ],
        hints: [
          "Remember inner ear = *el oído / los oídos* (with accent on *í*) and Present tense before *desde hace*.",
          "Include inverted question marks (*¿…?*), accurate informal *tú* (*debes ponerte / tienes que tomar*), and a clear dosage.",
        ],
        commonError:
          "Writing *la oreja* instead of *el oído*, putting *desde hace* in the Preterite, or conjugating the verb after *debes / tienes que*.",
      },
      {
        id: "body-illness-treatment-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        strategy: "Combine Preterite accident + treatment, Present + desde hace, advice modals, contrast connectives, and irregular Simple Future stems",
        question:
          "Top-Band 3-Tense Sports-Tour Diary (**80–100 words**): Imagine you were injured during a Year 9 rugby or hockey tour match in Madrid yesterday. Write a diary entry in Spanish covering:\n1. What happened during the match in the **Preterite** (*jugué, me caí, me rompí / me torcí*)\n2. Your visit to *urgencias* and how the doctor treated you in the **Preterite** (*fui, me examinó, me hizo una radiografía, me puso…*)\n3. How you feel today in the **Present** plus an ongoing ache with ***desde hace***\n4. Two pieces of medical advice you must follow (*debo / tengo que + inf.*)\n5. A balanced personal opinion using a contrast connective (*sin embargo / aunque*)\n6. Your **Simple Future** recovery plan using at least ONE irregular stem (*haré, tendré* or *podré*)",
        marks: 6,
        modelAnswer:
          "Querido diario: Ayer jugué un partido de rugby en Madrid, me caí sobre el césped y me rompí el brazo derecho. Fui a urgencias con mi entrenador y el médico me examinó, me hizo una radiografía y me puso una escayola. Hoy estoy bastante agotado y todavía me duele el hombro desde hace veinticuatro horas. Debo descansar en cama y tomar analgésicos cada ocho horas. Es frustrante perder el torneo, sin embargo lo más importante es recuperarme bien. La semana que viene no haré deporte, tendré que llevar la escayola y pronto podré volver a entrenar.",
        markScheme: [
          {
            point: "Narrates the sports accident accurately in the Preterite (*jugué / me caí / me rompí / me torcí*)",
            keywords: ["jugue", "me cai", "me rompi", "me torci"],
          },
          {
            point: "Describes A&E visit and doctor's treatment in the Preterite (*fui / me examinó / radiografía / me puso / escayola*)",
            keywords: ["fui a urgencias", "fui al hospital", "me examino", "radiografia", "me puso", "escayola", "venda"],
          },
          {
            point: "Describes today's ongoing ache using **Present tense + desde hace**",
            keywords: ["desde hace"],
          },
          {
            point: "Reports medical advice with *debo / tengo que* + infinitive",
            keywords: ["debo descansar", "tengo que descansar", "debo tomar", "tengo que tomar", "debo beber", "tengo que beber"],
          },
          {
            point: "Includes a balanced opinion with a contrast connective (*sin embargo / aunque*)",
            keywords: ["sin embargo", "aunque"],
          },
          {
            point: "Concludes with an irregular **Simple Future** verb (*haré / tendré / podré*)",
            keywords: ["hare", "tendre", "podre"],
          },
        ],
        hints: [
          "Plan three crisp paragraphs: (1) Yesterday's match + A&E in the Preterite, (2) Today's status + *desde hace* + advice + opinion in the Present, (3) Next week in the Simple Future.",
          "Double-check irregular Simple Future stems: *hacer → haré*, *tener → tendré*, *poder → podré* (all with accented *-é*!).",
          "Audit your Preterite accents: *jugué, me caí, me rompí, examinó* take accents, while *fui, hizo, puso, dio* take NONE.",
        ],
        commonError:
          "Inventing regularised futures (*haceré, teneré, poderé*), adding false accents to *fui / hizo / puso*, or forgetting the *-gar → -gué* spelling change in *jugué*.",
      },
    ],
  },
];
