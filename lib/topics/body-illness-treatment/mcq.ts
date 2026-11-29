import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "body-illness-treatment-m1",
    title: "MCQ Paper 1 — Body Parts, Doler & Core Symptoms",
    questions: [
      {
        id: "body-illness-treatment-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        question: "How do you say **'My head hurts'** in natural Spanish?",
        options: [
          "Me duele la cabeza.",
          "Me duele mi cabeza.",
          "Me duelen la cabeza.",
          "Me duele el cabeza.",
        ],
        answerIndex: 0,
        hints: [
          "With *doler*, Spanish uses the definite article (*el / la*), never *mi*.",
          "*Cabeza* is feminine and singular, so match both the article and the verb ending.",
        ],
        explanation:
          "**Me duele la cabeza** is correct because *la cabeza* is feminine singular (requiring *duele* + *la*). Spanish never uses the possessive *mi* with *doler*.",
      },
      {
        id: "body-illness-treatment-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        question: "Which sentence correctly translates **'My feet hurt'**?",
        options: [
          "Me duele los pies.",
          "Me duelen los pies.",
          "Me duelen las pies.",
          "Me duelen mis pies.",
        ],
        answerIndex: 1,
        hints: [
          "Count how many feet hurt: plural body parts change the verb ending.",
          "*El pie* is masculine, and *doler* takes definite articles instead of possessives.",
        ],
        explanation:
          "**Me duelen los pies** is correct: *los pies* is masculine plural, so *doler* takes the plural ending **duelen** and the definite article **los**.",
      },
      {
        id: "body-illness-treatment-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        question: "Which body part is a **feminine** noun despite ending in *-o*?",
        options: [
          "codo (elbow)",
          "hombro (shoulder)",
          "mano (hand)",
          "cuello (neck)",
        ],
        answerIndex: 2,
        hints: [
          "Almost all Spanish *-o* nouns are masculine, but one major body part breaks the rule.",
          "Think of the phrase *lavarse ___ manos*.",
        ],
        explanation:
          "**La mano** (*the hand*) is feminine even though it ends in *-o*. *El codo*, *el hombro* and *el cuello* are all regular masculine nouns.",
      },
      {
        id: "body-illness-treatment-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        question: "Which Spanish noun is used specifically for **earache** (*inner ear*)?",
        options: [
          "la garganta",
          "la espalda",
          "la rodilla",
          "el oído",
        ],
        answerIndex: 3,
        hints: [
          "Spanish separates the outer ear (*la oreja*) from the inner ear where earache happens.",
          "Look for the word connected to the verb *oír* (to hear).",
        ],
        explanation:
          "**El oído** (*los oídos*) refers to the inner ear and hearing, so earache is **Me duele el oído** or **Me duelen los oídos**. *La garganta* is throat, *la espalda* is back, and *la rodilla* is knee.",
      },
      {
        id: "body-illness-treatment-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "Choose the sentence with **100% accurate grammar and spelling** for *'My stomach hurts a lot.'*",
        options: [
          "Me duele mucho el estómago.",
          "Me duele muy el estómago.",
          "Me duele mucho el estomago.",
          "Me duelen mucho el estómago.",
        ],
        answerIndex: 0,
        hints: [
          "After a verb like *doler*, Spanish uses *mucho* (never *muy*).",
          "Check both singular/plural verb agreement and the written accent on *estómago*.",
        ],
        explanation:
          "**Me duele mucho el estómago** uses singular **duele**, adverb **mucho** (not *muy*), and the required accent on **estómago**.",
      },
      {
        id: "body-illness-treatment-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "How does a Spanish speaker say **'I have a fever and a cough'**?",
        options: [
          "Estoy fiebre y estoy tos.",
          "Tengo fiebre y tengo tos.",
          "Soy fiebre y tengo una tos.",
          "Me duele fiebre y la tos.",
        ],
        answerIndex: 1,
        hints: [
          "Are *fiebre* and *tos* nouns or adjectives?",
          "Core symptom nouns pair with *tener* and normally omit *un / una*.",
        ],
        explanation:
          "**Tengo fiebre y tengo tos** is correct because *fiebre* and *tos* are symptom nouns used with **tener** without an indefinite article.",
      },
      {
        id: "body-illness-treatment-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Sofía (female) tells the nurse she feels **dizzy and tired**. Which sentence is accurate?",
        options: [
          "Soy mareada y cansada.",
          "Estoy mareado y cansado.",
          "Estoy mareada y cansada.",
          "Tengo mareada y cansada.",
        ],
        answerIndex: 2,
        hints: [
          "Temporary physical states take *estar*, not *ser* or *tener*.",
          "Match the adjective endings to a female speaker.",
        ],
        explanation:
          "**Estoy mareada y cansada** uses **estar** for temporary health conditions and agrees both adjectives in the feminine singular (*-a*) for Sofía.",
      },
      {
        id: "body-illness-treatment-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "What does the common Spanish sentence **'Estoy muy constipado'** actually mean?",
        options: [
          "I have a broken ankle.",
          "I have terrible sunburn.",
          "I am severely constipated.",
          "I have a heavy head cold.",
        ],
        answerIndex: 3,
        hints: [
          "Watch out — *constipado* is one of the most famous false friends in Spanish!",
          "In Spain, *constipado* is a close synonym of *resfriado*.",
        ],
        explanation:
          "**Estoy muy constipado** means *'I have a heavy head cold'* (synonym of *resfriado*). It is a classic false friend and does NOT mean constipated (*estreñido*).",
      },
      {
        id: "body-illness-treatment-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Complete the recent injury accurately: **'___ la pierna jugando al rugby.'** (*I have broken my leg playing rugby.*)",
        options: [
          "Me he roto",
          "Me he rompido",
          "He roto mi",
          "Me soy roto",
        ],
        answerIndex: 0,
        hints: [
          "Recent injuries use the reflexive perfect: *me he* + past participle + *el / la*.",
          "*Romper* has an irregular past participle — never *-ido*!",
        ],
        explanation:
          "**Me he roto** uses the reflexive pronoun *me*, auxiliary *he* (*haber*, never *ser*), and the irregular past participle **roto** (never *rompido*).",
      },
      {
        id: "body-illness-treatment-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which phrase correctly translates **'My throat has hurt for three days'**?",
        options: [
          "Me dolió la garganta desde hace tres días.",
          "Me duele la garganta desde hace tres días.",
          "Me he dolido la garganta por tres días.",
          "Me dolerá la garganta desde hace tres días.",
        ],
        answerIndex: 1,
        hints: [
          "Does the throat still hurt right now?",
          "Ongoing symptoms with *desde hace* always lock the verb into the Present tense.",
        ],
        explanation:
          "**Me duele la garganta desde hace tres días** uses the **Present tense** (*duele*) with **desde hace** because the sore throat started three days ago and continues now.",
      },
      {
        id: "body-illness-treatment-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pharmacy-doctor-remedies",
        question: "A Spanish pharmacist hands you **una tirita**. What has the pharmacist given you?",
        options: [
          "a cough syrup",
          "a prescription",
          "a sticking plaster",
          "a plaster cast",
        ],
        answerIndex: 2,
        hints: [
          "Think of what you stick onto a small cut on your finger.",
          "*El jarabe* is syrup, *la receta* is a prescription, and *la escayola* is a cast.",
        ],
        explanation:
          "**Una tirita** is Spain-standard Spanish for a sticking plaster (band-aid). *El jarabe* is cough syrup, *la receta* is a prescription, and *la escayola* is a plaster cast.",
      },
      {
        id: "body-illness-treatment-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which remedy best matches a patient who says **'Tengo mucha tos y me duele la garganta'**?",
        options: [
          "una escayola y muletas",
          "una crema solar fuerte",
          "una venda en el tobillo",
          "un jarabe y mucha agua",
        ],
        answerIndex: 3,
        hints: [
          "Identify the two symptoms: *tos* (cough) and *garganta* (throat).",
          "Which pharmacy item is specifically taken for a cough?",
        ],
        explanation:
          "**Un jarabe y mucha agua** (*cough syrup and lots of water*) treats a cough (*tos*) and sore throat (*garganta*). A cast, sunscreen or ankle bandage treats unrelated issues.",
      },
      {
        id: "body-illness-treatment-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "How does a doctor naturally open a consultation with a teenage patient (*tú*)?",
        options: [
          "Buenos días, ¿qué te pasa?",
          "Buenos días, ¿dónde vives?",
          "Buenos días, ¿qué talla usas?",
          "Buenos días, ¿qué tiempo hace?",
        ],
        answerIndex: 0,
        hints: [
          "You need the standard Spanish expression for 'What is the matter with you?'",
          "Eliminate questions about clothes size, home address or weather.",
        ],
        explanation:
          "**¿Qué te pasa?** (*What's the matter with you?*) is the standard doctor's opener. *¿Qué talla usas?* is used in clothes shops, not surgeries.",
      },
      {
        id: "body-illness-treatment-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Choose the accurate Preterite sentence for **'Yesterday I went to the hospital.'**",
        options: [
          "Ayer voy al hospital.",
          "Ayer fui al hospital.",
          "Ayer fuí al hospital.",
          "Ayer fue al hospital.",
        ],
        answerIndex: 1,
        hints: [
          "The *yo* preterite of *ir* is irregular and ends in *-i* (whereas *él/ella* ends in *-e*).",
          "Remember the RAE's accent rule: one-syllable *fui* and *dio* take NO written accent!",
        ],
        explanation:
          "**Ayer fui al hospital** is correct: *fui* is the *yo* preterite of *ir* with NO written accent. *Fue* means *he/she went*, and *fuí* has an incorrect accent.",
      },
      {
        id: "body-illness-treatment-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Complete the doctor's past action accurately: **'El médico me ___ unas pastillas.'** (*The doctor gave me some pills.*)",
        options: [
          "di",
          "da",
          "dio",
          "dió",
        ],
        answerIndex: 2,
        hints: [
          "The subject is *el médico* (third person singular) in the Preterite of *dar*.",
          "Like *fui* and *vio*, the monosyllable preterite of *dar* carries NO written accent.",
        ],
        explanation:
          "**Dio** is the *él/ella* preterite of *dar*, written with NO accent. *Di* is *I gave*, *da* is present tense, and *dió* is misspelled.",
      },
      {
        id: "body-illness-treatment-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Which sentence accurately says **'I have a bruise on my leg'**?",
        options: [
          "Estoy un moratón en la pierna.",
          "Tengo moratón en mi pierna.",
          "Me duele un moratón en la pierna.",
          "Tengo un moratón en la pierna.",
        ],
        answerIndex: 3,
        hints: [
          "Unlike core symptoms (*fiebre, tos*), countable injuries keep *un / una* with *tener*.",
          "Use the definite article (*la pierna*) rather than possessive *mi* for body parts.",
        ],
        explanation:
          "**Tengo un moratón en la pierna** is correct because countable injuries (*un moratón, una herida, una quemadura*) pair with **tener** + *un/una* and take definite article **la pierna**. A common trap is dropping *un* and slipping into possessive *mi pierna*, or mistakenly pairing a noun with *estar*.",
      },
      {
        id: "body-illness-treatment-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pharmacy-doctor-remedies",
        question: "In Spain, what street sign outside a shop tells you that you have found **la farmacia**?",
        options: [
          "a flashing blue hospital siren",
          "a glowing green cross sign",
          "a painted red apple emblem",
          "a silver stethoscope plaque",
        ],
        answerIndex: 1,
        hints: [
          "Spanish chemists display a brightly lit coloured cross outside the entrance.",
          "Remember the iconic colour associated with European pharmacies.",
        ],
        explanation:
          "In Spain, **la farmacia** is unmistakably marked by **a glowing green cross sign** (*la cruz verde*) and is the first stop for everyday remedies. Students sometimes confuse it with blue emergency sirens used by ambulances and hospitals.",
      },
      {
        id: "body-illness-treatment-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "A pharmacist advises: **'Debes ponerte dos gotas en cada ojo.'** What is the patient using?",
        options: [
          "liquid eye drops",
          "chewable pain tablets",
          "a soothing skin cream",
          "a thick ankle bandage",
        ],
        answerIndex: 0,
        hints: [
          "Look at the two key nouns: *gotas* and *ojo*.",
          "Notice the dosage *dos ___ en cada ojo* (*two in each eye*).",
        ],
        explanation:
          "**Las gotas** means **drops** (for eyes or ears), so *dos gotas en cada ojo* refers to **liquid eye drops**. A frequent vocabulary mix-up is confusing *las gotas* with *las pastillas* (tablets) or *la crema* (cream).",
      },
      {
        id: "body-illness-treatment-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "The doctor asks **'¿Qué te pasa?'** Which opening naturally tells the doctor *'I don't feel well'*?",
        options: [
          "No me pongo bien hoy.",
          "No soy encontrado bien.",
          "No tengo bien esta tarde.",
          "No me encuentro bien.",
        ],
        answerIndex: 3,
        hints: [
          "Spanish uses the reflexive verb *encontrarse* to talk about how you feel physically.",
          "Check the *yo* stem-changing form (*o → ue*) with *me*.",
        ],
        explanation:
          "**No me encuentro bien** is the idiomatic Spanish opening for *'I don't feel well'*, using reflexive *encontrarse* (*o → ue*). Learners often translate word-for-word with *tener* or misuse *ponerse* / *ser*, which sound unnatural in a consultation.",
      },
      {
        id: "body-illness-treatment-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Choose the accurate **Immediate Future** sentence for *'Tomorrow I am going to rest and I am not going to do sport.'*",
        options: [
          "Mañana voy descansar y no voy hacer deporte.",
          "Mañana fui a descansar y no hice deporte.",
          "Mañana voy a descansar y no voy a hacer deporte.",
          "Mañana voy a descanso y no voy a hago deporte.",
        ],
        answerIndex: 2,
        hints: [
          "The Immediate Future formula always needs three parts: *ir (present) + a + infinitive*.",
          "Check that *a* is present before BOTH infinitives and neither second verb is conjugated.",
        ],
        explanation:
          "**Mañana voy a descansar y no voy a hacer deporte** follows the exact Immediate Future formula (**ir + a + infinitive**). Common exam traps are dropping the preposition *a* (*voy descansar*) or conjugating the second verb (*voy a descanso / hago*).",
      },
    ],
  },
  {
    id: "body-illness-treatment-m2",
    title: "MCQ Paper 2 — Pharmacy Dialogues, Injuries & Advice",
    questions: [
      {
        id: "body-illness-treatment-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "How do you say **'My sister's knees hurt'** in Spanish?",
        options: [
          "A mi hermana le duele las rodillas.",
          "Mi hermana le duelen las rodillas.",
          "A mi hermana les duelen las rodillas.",
          "A mi hermana le duelen las rodillas.",
        ],
        answerIndex: 3,
        hints: [
          "When naming a person with *doler*, start with *A + person* and match *le* (singular person) vs *les* (plural people).",
          "Then match *duele* or *duelen* to *las rodillas* (plural!).",
        ],
        explanation:
          "**A mi hermana le duelen las rodillas** matches **le** to singular *mi hermana* and **duelen** to plural *las rodillas*, with the required opening **A**.",
      },
      {
        id: "body-illness-treatment-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "Which pair of Spanish body parts are **BOTH masculine**?",
        options: [
          "tobillo y diente",
          "muñeca y codo",
          "espalda y pecho",
          "nariz y cuello",
        ],
        answerIndex: 0,
        hints: [
          "Check the article of each noun carefully — *muñeca*, *espalda* and *nariz* are feminine.",
          "*Ankle* and *tooth* both take *el*.",
        ],
        explanation:
          "**El tobillo** (*ankle*) and **el diente** (*tooth*) are both masculine. *La muñeca*, *la espalda* and *la nariz* are feminine.",
      },
      {
        id: "body-illness-treatment-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "Which sentence correctly expresses a **past** ache: *'Yesterday my teeth hurt a lot.'*?",
        options: [
          "Ayer me duelen mucho los dientes.",
          "Ayer me dolieron mucho los dientes.",
          "Ayer me dolió mucho los dientes.",
          "Ayer me dolerán mucho los dientes.",
        ],
        answerIndex: 1,
        hints: [
          "*Ayer* signals the Preterite tense, not the Present or Future.",
          "*Los dientes* is plural, so choose the third-person plural preterite of *doler*.",
        ],
        explanation:
          "**Ayer me dolieron mucho los dientes** uses the plural preterite **dolieron** to match *los dientes* with the past marker *ayer*.",
      },
      {
        id: "body-illness-treatment-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Select the exact translation of **'I have twisted my ankle.'**",
        options: [
          "Me he cortado el tobillo.",
          "Me he quemado el tobillo.",
          "Me he torcido el tobillo.",
          "Me he roto el tobillo.",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish the four injury participles: *cortado* (cut), *quemado* (burnt), *torcido* (twisted/sprained), *roto* (broken).",
          "The verb *torcerse* means to twist or sprain.",
        ],
        explanation:
          "**Me he torcido el tobillo** means *'I have twisted/sprained my ankle'*. *Cortado* = cut, *quemado* = burnt, and *roto* = broken.",
      },
      {
        id: "body-illness-treatment-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Read the message from Ana: *'No puedo ir al instituto hoy porque tengo náuseas, escalofríos y estoy pálida.'* What is true about Ana?",
        options: [
          "She has broken her wrist playing hockey.",
          "She has sunburn and a twisted ankle.",
          "She has toothache and needs a dentist.",
          "She feels sick, has chills and looks pale.",
        ],
        answerIndex: 3,
        hints: [
          "Break down all three symptoms: *náuseas*, *escalofríos* and *pálida*.",
          "Notice *frío* hidden inside *escalofríos*!",
        ],
        explanation:
          "*Náuseas* = nausea/feeling sick, *escalofríos* = chills/shivers, and *pálida* = pale. None of her symptoms involve bones, sunburn or teeth.",
      },
      {
        id: "body-illness-treatment-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "How do you say **'I have hurt my knee'** using the idiomatic phrase *hacerse daño*?",
        options: [
          "Me he hecho daño en la rodilla.",
          "Me he hacido daño en la rodilla.",
          "Me he roto daño en la rodilla.",
          "Me tengo daño en la rodilla.",
        ],
        answerIndex: 0,
        hints: [
          "*Hacer* has an irregular past participle used across all perfect forms.",
          "Pair *me he* with that irregular participle before *daño en la rodilla*.",
        ],
        explanation:
          "**Me he hecho daño en la rodilla** uses the irregular past participle **hecho** (never *hacido*) of *hacer* in the phrase *hacerse daño en…*.",
      },
      {
        id: "body-illness-treatment-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "How does a pharmacist tell a customer politely (*usted*) **'You have to take two pills every eight hours'**?",
        options: [
          "Tienes que tomas dos pastillas cada ocho horas.",
          "Tiene que tomar dos pastillas cada ocho horas.",
          "Tienes que tomar dos jarabes cada ocho horas.",
          "Tiene que tomando dos pastillas cada ocho horas.",
        ],
        answerIndex: 1,
        hints: [
          "*Usted* uses the third-person singular form (*tiene que*), followed directly by an infinitive.",
          "Check that *pastillas* (pills) is used, not *jarabes* (syrups).",
        ],
        explanation:
          "**Tiene que tomar dos pastillas cada ocho horas** correctly pairs polite **tiene que** (*usted*) with the infinitive **tomar** and **pastillas**.",
      },
      {
        id: "body-illness-treatment-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which sentence accurately translates **'I have had a cold for a week'**?",
        options: [
          "Estuve resfriado desde hace una semana.",
          "Soy resfriado desde hace una semana.",
          "Estoy resfriado desde hace una semana.",
          "Estaré resfriado desde hace una semana.",
        ],
        answerIndex: 2,
        hints: [
          "With *desde hace* for an ongoing illness, Spanish does NOT use the preterite, perfect or future.",
          "Lock the verb *estar* into the Present tense.",
        ],
        explanation:
          "**Estoy resfriado desde hace una semana** correctly uses Present tense **estoy** + **desde hace** to express a condition that started a week ago and still continues.",
      },
      {
        id: "body-illness-treatment-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "The pharmacist says: **'Para el antibiótico necesitas una receta del médico.'** What must the patient get?",
        options: [
          "a thermometer from home",
          "an X-ray at the chemist",
          "a first-aid kit for school",
          "a doctor's prescription",
        ],
        answerIndex: 3,
        hints: [
          "*La receta* has two meanings in Spanish: in cooking it means recipe, so what is it in medicine?",
          "You need it *del médico* before a pharmacy can dispense antibiotics.",
        ],
        explanation:
          "In a medical context, **una receta del médico** means **a doctor's prescription**.",
      },
      {
        id: "body-illness-treatment-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which Spanish phrase means **'Put this cream on twice a day'** (using *debes + infinitive*)?",
        options: [
          "Debes ponerte esta crema dos veces al día.",
          "Debes ponerse esta crema dos veces al día.",
          "Debes ponerte este crema dos veces al día.",
          "Debes ponerme esta crema dos veces al día.",
        ],
        answerIndex: 0,
        hints: [
          "Match the reflexive pronoun to *tú* (*debes* → *-te*, not *-se* or *-me*).",
          "*La crema* is feminine, so check the demonstrative (*esta* vs *este*).",
        ],
        explanation:
          "**Debes ponerte esta crema dos veces al día** matches reflexive **-te** to *debes* (*tú*) and feminine **esta** to *la crema*.",
      },
      {
        id: "body-illness-treatment-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Choose the correct Preterite verb to complete: **'El domingo pasado ___ de la bicicleta en el parque.'** (*Last Sunday I fell off my bike in the park.*)",
        options: [
          "me caigo",
          "me caí",
          "me cayó",
          "me caeré",
        ],
        answerIndex: 1,
        hints: [
          "*El domingo pasado* requires the Preterite tense for *yo* (*me*).",
          "*Caerse* in the *yo* preterite takes an accent on the final *-í*.",
        ],
        explanation:
          "**Me caí** is the *yo* preterite of *caerse*. *Me caigo* is present, *me caeré* is future, and *cayó* belongs with *se* (*él/ella*), not *me*.",
      },
      {
        id: "body-illness-treatment-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Read Diego's note: *'Me caí esquiando y fui a urgencias. El médico me hizo una radiografía y me puso una escayola.'* What happened at the hospital?",
        options: [
          "He received eye drops and cough syrup.",
          "He got a plaster for a tiny finger cut.",
          "He had an X-ray and got a plaster cast.",
          "He took painkillers and went skiing again.",
        ],
        answerIndex: 2,
        hints: [
          "Decode the two medical nouns: *una radiografía* and *una escayola*.",
          "Think about what a hospital puts on a fractured ski bone.",
        ],
        explanation:
          "**Una radiografía** is an X-ray and **una escayola** is a plaster cast — standard hospital treatment after a ski fracture.",
      },
      {
        id: "body-illness-treatment-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Complete the sentence in the Preterite: **'Estuve muy enfermo, así que ___ quedarme en cama tres días.'** (*I had to stay in bed for three days.*)",
        options: [
          "tengo que",
          "tenía que",
          "tendré que",
          "tuve que",
        ],
        answerIndex: 3,
        hints: [
          "Look at *estuve* and the completed limit *tres días* — you need the Preterite of *tener que*.",
          "*Tener* has an irregular *uv-* stem in the Preterite with no accent on *yo*.",
        ],
        explanation:
          "**Tuve que** is the *yo* Preterite of *tener que* (*I had to*). *Tengo que* is present, *tendré que* is future, and *tenía que* is imperfect.",
      },
      {
        id: "body-illness-treatment-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Which sentence accurately narrates what happened to **Carlos** (*él*) in the Preterite?",
        options: [
          "Carlos se cayó y se rompió el brazo.",
          "Carlos se caí y se rompí el brazo.",
          "Carlos se cayó y se rompo el brazo.",
          "Carlos se caó y se rompió el brazo.",
        ],
        answerIndex: 0,
        hints: [
          "Carlos is *él*, so BOTH verbs need third-person singular Preterite forms.",
          "In *caerse*, unstressed *i* between vowels shifts to *y* in *él/ella*.",
        ],
        explanation:
          "**Carlos se cayó y se rompió el brazo** correctly uses third-person singular Preterite **cayó** (*i → y*) and **rompió** (accented *-ió*).",
      },
      {
        id: "body-illness-treatment-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Choose the accurate **Simple Future** recovery sentence: *'Next week I will rest and I will drink lots of water.'*",
        options: [
          "La semana que viene descansé y bebí mucha agua.",
          "La semana que viene descansaré y beberé mucha agua.",
          "La semana que viene descansa y bebe mucha agua.",
          "La semana que viene descansare y bebere mucha agua.",
        ],
        answerIndex: 1,
        hints: [
          "Simple Future keeps the ENTIRE infinitive and adds *-é* for *yo*.",
          "Never forget the written accent on Simple Future *-é*!",
        ],
        explanation:
          "**Descansaré y beberé** are the *yo* Simple Future forms (full infinitive + accented **-é**). Missing the accents turns them into invalid/subjunctive forms.",
      },
      {
        id: "body-illness-treatment-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "How do you say **'Javier's shoulder hurts a bit'** in Spanish?",
        options: [
          "Javier le duele un poco el hombro.",
          "A Javier le duele muy el hombro.",
          "A Javier le duele un poco el hombro.",
          "A Javier le duelen un poco el hombro.",
        ],
        answerIndex: 2,
        hints: [
          "Naming a specific person with *doler* always starts with *A + person* and keeps *le*.",
          "Match singular *duele* to *el hombro* and use *un poco* (never *muy*) after *doler*.",
        ],
        explanation:
          "**A Javier le duele un poco el hombro** includes the required opening **A**, indirect pronoun **le**, singular **duele**, and adverbial phrase **un poco**. Common errors include omitting *A* before the name, using plural *duelen* with a single shoulder, or putting *muy* directly after *doler*.",
      },
      {
        id: "body-illness-treatment-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "Which Spanish body part accurately translates **'the toe'**?",
        options: [
          "el dedo del pie",
          "el tobillo del pie",
          "la rodilla del pie",
          "la muñeca del pie",
        ],
        answerIndex: 0,
        hints: [
          "Spanish literally says 'the finger of the foot' for a toe.",
          "Recall *el dedo* (finger), *el tobillo* (ankle), *la rodilla* (knee), and *la muñeca* (wrist).",
        ],
        explanation:
          "**El dedo del pie** literally means *'the finger of the foot'* and is the exact Spanish term for **the toe**. Students frequently confuse *el tobillo* (ankle) or *la rodilla* (knee) with toes because they are all lower-body nouns.",
      },
      {
        id: "body-illness-treatment-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Marta and Paula feel awful today. Which sentence uses the fixed adverb **fatal** accurately with *estar*?",
        options: [
          "Marta y Paula son fatales hoy.",
          "Marta y Paula están fatalas hoy.",
          "Marta y Paula tienen fatal hoy.",
          "Marta y Paula están fatal hoy.",
        ],
        answerIndex: 3,
        hints: [
          "Temporary states take *estar*, not *ser* or *tener*.",
          "Unlike adjectives (*cansadas, mareadas*), fixed adverbs (*mal, fatal, mejor*) NEVER change for gender or plural!",
        ],
        explanation:
          "**Marta y Paula están fatal hoy** is correct because **fatal** (like *mal* and *mejor*) acts as an invariable adverb with *estar* and never takes *-a* or *-s*. A frequent student trap is over-agreeing it as *fatalas* or switching to *ser*.",
      },
      {
        id: "body-illness-treatment-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "After sitting on the beach in Alicante without a hat or water, Mateo feels faint and hot. Which symptom matches **sunstroke**?",
        options: [
          "Tengo una herida profunda.",
          "Tengo un moratón grande.",
          "Tengo una insolación fuerte.",
          "Tengo una picadura pequeña.",
        ],
        answerIndex: 2,
        hints: [
          "Look for the word containing *sol* (sun) hidden inside the Spanish noun!",
          "Eliminate *una herida* (wound), *un moratón* (bruise), and *una picadura* (insect bite).",
        ],
        explanation:
          "**Tengo una insolación fuerte** matches **sunstroke** (*sol* inside *insolación*!). Learners often mix up countable injury nouns (*una herida* = wound, *un moratón* = bruise, *una picadura* = insect bite) when reading exam scenarios.",
      },
      {
        id: "body-illness-treatment-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which doctor's recommendation correctly uses **'Es importante'** + infinitive to say *'It is important to drink lots of fluids'*?",
        options: [
          "Es importante bebes muchos líquidos.",
          "Es importante beber muchos líquidos.",
          "Es importante bebiendo muchos líquidos.",
          "Es importante de beber muchos líquidos.",
        ],
        answerIndex: 1,
        hints: [
          "Every advice frame (*es importante, hay que, debes, tienes que*) connects directly to an infinitive.",
          "Spanish never inserts *de* between *es importante* and an infinitive.",
        ],
        explanation:
          "**Es importante beber muchos líquidos** follows *es importante* directly with the infinitive **beber**. Classic student traps include conjugating the second verb (*bebes*), using a gerund (*bebiendo*), or adding an unnecessary *de* copied from French or English patterns.",
      },
    ],
  },
  {
    id: "body-illness-treatment-m3",
    title: "MCQ Paper 3 — Higher Grammar, Reading & Multi-Tense Traps",
    questions: [
      {
        id: "body-illness-treatment-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "body-parts-doler",
        question: "Which sentence uses **doler** accurately for a compound subject (*head and throat*)?",
        options: [
          "Me duele mi cabeza y mi garganta.",
          "Me duelen mi cabeza y la garganta.",
          "Me duelen la cabeza y la garganta.",
          "Me duele la cabeza y las gargantas.",
        ],
        answerIndex: 2,
        hints: [
          "Count the total number of body parts hurting: *la cabeza* + *la garganta* = 2 things!",
          "Keep definite articles (*la*) on both nouns and match the plural verb.",
        ],
        explanation:
          "**Me duelen la cabeza y la garganta** is correct because two singular body parts form a plural subject requiring **duelen**, with definite articles on both nouns.",
      },
      {
        id: "body-illness-treatment-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "body-parts-doler",
        question: "Choose the exact translation of **'Our legs hurt after the race.'**",
        options: [
          "Nos duele las piernas después de la carrera.",
          "Os duelen las piernas después de la carrera.",
          "Nos duelen nuestras piernas después de la carrera.",
          "Nos duelen las piernas después de la carrera.",
        ],
        answerIndex: 3,
        hints: [
          "'Our' (*we*) requires the indirect pronoun *nos* (not *os*) and definite article *las* (not *nuestras*).",
          "*Las piernas* is plural, so match the verb ending.",
        ],
        explanation:
          "**Nos duelen las piernas después de la carrera** pairs **nos** (*to us*) with plural **duelen** and definite article **las** (avoiding redundant *nuestras*).",
      },
      {
        id: "body-illness-treatment-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "illnesses-symptoms-injuries",
        question: "Which sentence contains **NO gender, verb or participle errors** for a female speaker (*Clara*)?",
        options: [
          "Estoy agotada, tengo alergia al polen y me he quemado la mano.",
          "Estoy agotado, tengo alergia al polen y me he quemado la mano.",
          "Soy agotada, tengo alergia a el polen y me he quemado el mano.",
          "Estoy agotada, estoy alergia al polen y me he quemada la mano.",
        ],
        answerIndex: 0,
        hints: [
          "Check FOUR traps: *estar* agreement for Clara, *tener alergia al*, feminine *la mano*, and invariable past participle after *haber*.",
          "In *me he quemado*, the participle after *haber* NEVER changes to *-a*!",
        ],
        explanation:
          "**Estoy agotada, tengo alergia al polen y me he quemado la mano** gets all four rules right: feminine **agotada**, **tener alergia al**, invariable **quemado**, and feminine **la mano**.",
      },
      {
        id: "body-illness-treatment-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "illnesses-symptoms-injuries",
        question: "Why does **'Me he cortado el dedo'** keep *-o* on *cortado* even when a girl is speaking?",
        options: [
          "Because *el dedo* is always plural in Spanish.",
          "Because participles after *haber* never change for gender.",
          "Because *cortarse* can only be used by male speakers.",
          "Because *he* is an irregular form of the verb *ser*.",
        ],
        answerIndex: 1,
        hints: [
          "Compare *estoy cansada* (adjective with *estar*) with *he cortado* (compound tense with *haber*).",
          "In Spanish, does the past participle after *he / has / ha* agree with the subject?",
        ],
        explanation:
          "In Spanish compound tenses with **haber** (*he, has, ha…*), the past participle ALWAYS stays masculine singular (**-o**), regardless of who is speaking or what body part is injured.",
      },
      {
        id: "body-illness-treatment-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which sentence is an **exact, natural equivalent** of *'Me duele la espalda desde hace cinco días'*?",
        options: [
          "Hizo cinco días que me dolió la espalda.",
          "Desde cinco días me duele la espalda.",
          "Hace cinco días que me duele la espalda.",
          "Tengo cinco días que me duele la espalda.",
        ],
        answerIndex: 2,
        hints: [
          "Spanish has two ways to express ongoing duration with the Present tense: *Present + desde hace + time* or *Hace + time + que + Present*.",
          "Keep *hace* in the Present tense and include *que*.",
        ],
        explanation:
          "**Hace cinco días que me duele la espalda** is the exact structural equivalent of *Me duele la espalda desde hace cinco días*, both locking *hace* and *duele* in the Present tense.",
      },
      {
        id: "body-illness-treatment-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pharmacy-doctor-remedies",
        question: "Read the pharmacy label: *'Tomar un comprimido cada seis horas después de las comidas. No conducir si siente mareos.'* Which statement is **TRUE**?",
        options: [
          "Take two tablets every morning before eating breakfast.",
          "Apply this soothing cream onto sunburnt skin twice daily.",
          "Take one spoonful before bed and avoid drinking water.",
          "Take one pill after meals and avoid driving if dizzy.",
        ],
        answerIndex: 3,
        hints: [
          "Check *un comprimido* (tablet), *cada seis horas*, *después de las comidas* and *no conducir si siente mareos*.",
          "*Mareos* comes from the same root as *mareado* (dizzy).",
        ],
        explanation:
          "*Un comprimido* = one tablet, *después de las comidas* = after meals, and *no conducir si siente mareos* = do not drive if you feel dizzy.",
      },
      {
        id: "body-illness-treatment-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pharmacy-doctor-remedies",
        question: "At the pharmacy, you want to ask **'How much do these pills cost?'** Choose the grammatically accurate question.",
        options: [
          "¿Cuánto cuestan estas pastillas?",
          "¿Cuánto cuesta estas pastillas?",
          "¿Cuántas cuestan estos pastillas?",
          "¿Cuánto cuestan este pastillas?",
        ],
        answerIndex: 0,
        hints: [
          "*Las pastillas* is feminine plural: both the verb (*costar*) and demonstrative (*estas*) must match plural/feminine.",
          "*¿Cuánto?* stays invariable when asking 'How much?' about price.",
        ],
        explanation:
          "**¿Cuánto cuestan estas pastillas?** uses invariable *¿Cuánto?*, plural **cuestan** (*costar* o→ue) and feminine plural **estas** to match *las pastillas*.",
      },
      {
        id: "body-illness-treatment-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "A student writes: *'Tengo una quemadura de sol en la espalda y me pica mucho.'* What should the pharmacist recommend?",
        options: [
          "unas muletas y una escayola",
          "una pomada calmante y evitar el sol",
          "un jarabe fuerte para la tos",
          "unas gotas para los oídos",
        ],
        answerIndex: 1,
        hints: [
          "*Una quemadura de sol* means sunburn, and *me pica* means it itches.",
          "Pick the soothing topical treatment plus sensible advice.",
        ],
        explanation:
          "**Una pomada calmante y evitar el sol** (*a soothing ointment and avoiding the sun*) directly treats sunburn (*una quemadura de sol*).",
      },
      {
        id: "body-illness-treatment-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Read the extract: *'El sábado jugué al baloncesto, me torcí la muñeca y tuve que ir al centro de salud. Por suerte no me rompí ningún hueso, así que la semana que viene volveré a entrenar.'* Which statement is **FALSE**?",
        options: [
          "The writer sprained a wrist during basketball.",
          "The writer went to the local health centre.",
          "The writer broke a bone and wears a cast.",
          "The writer plans to return to training next week.",
        ],
        answerIndex: 2,
        hints: [
          "Read the negative clue carefully: *Por suerte no me rompí ningún hueso*.",
          "Look for the option that directly contradicts *no me rompí ningún hueso*.",
        ],
        explanation:
          "The extract explicitly says *Por suerte no me rompí ningún hueso* (*Luckily I didn't break any bone*), so claiming the writer broke a bone and wears a cast is false.",
      },
      {
        id: "body-illness-treatment-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Which Preterite verb correctly fits **'Ayer ___ al tenis y después me dolió el codo'** (*Yesterday I played tennis…*)?",
        options: [
          "jugé",
          "juego",
          "jugó",
          "jugué",
        ],
        answerIndex: 3,
        hints: [
          "*Jugar* ends in *-gar* — what spelling change protects the hard *g* sound before *-é* in the *yo* Preterite?",
          "Remember *-gar → -gué* (just like *llegué* and *pagué*).",
        ],
        explanation:
          "**Jugué** is the *yo* Preterite of *jugar* (*-gar → -gué*) to preserve the hard *g* sound before *é*. *Jugé* would sound like a *j*, and *jugó* is *he/she played*.",
      },
      {
        id: "body-illness-treatment-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Choose the sentence that accurately combines **Preterite** and **Simple Future** with an irregular future stem (*hacer*).",
        options: [
          "Ayer me corté el dedo, pero mañana no haré deporte.",
          "Ayer me corté el dedo, pero mañana no haceré deporte.",
          "Ayer me corte el dedo, pero mañana no haré deporte.",
          "Ayer me corté el dedo, pero mañana no hice deporte.",
        ],
        answerIndex: 0,
        hints: [
          "Check the accent on *yo* Preterite *me corté*.",
          "*Hacer* has an irregular Simple Future stem: *har-* (never *hacer-*).",
        ],
        explanation:
          "**Ayer me corté el dedo, pero mañana no haré deporte** accurately uses accented Preterite **corté** and irregular Simple Future **haré** (*hacer* → *har-*).",
      },
      {
        id: "body-illness-treatment-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "In *'El enfermero me ___ una venda en el tobillo'*, which irregular Preterite of **poner** (*él*) completes the sentence?",
        options: [
          "ponió",
          "puso",
          "puse",
          "pusó",
        ],
        answerIndex: 1,
        hints: [
          "*Poner* has the irregular Preterite stem *pus-* and takes NO written accents.",
          "Match the ending to *el enfermero* (*él* → *-o*, *yo* → *-e*).",
        ],
        explanation:
          "**Puso** is the *él/ella* Preterite of *poner* (stem *pus-*, ending *-o*, NO accent). *Puse* is *yo*, and *ponió / pusó* do not exist.",
      },
      {
        id: "body-illness-treatment-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which question correctly asks **'Since when have you had a fever?'** (informal *tú*)?",
        options: [
          "¿Desde cuándo tenías fiebre?",
          "¿Desde cuándo tuviste fiebre?",
          "¿Desde cuándo tienes fiebre?",
          "¿Desde cuándo tendrás fiebre?",
        ],
        answerIndex: 2,
        hints: [
          "Just like *desde hace*, *¿Desde cuándo…? + Present tense* asks how long an ongoing symptom has lasted.",
          "Choose the *tú* Present form of *tener*.",
        ],
        explanation:
          "**¿Desde cuándo tienes fiebre?** uses the Present tense (*tienes*) because the patient still has the fever right now.",
      },
      {
        id: "body-illness-treatment-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "body-parts-doler",
        question: "Which patient is **MOST likely** to need a dentist (*el dentista*)?",
        options: [
          "Paciente 1: Me duele mucho el tobillo desde ayer.",
          "Paciente 2: Tengo una quemadura en la mano izquierda.",
          "Paciente 3: Me pican los ojos por alergia al polen.",
          "Paciente 4: Tengo un dolor de muelas insoportable.",
        ],
        answerIndex: 3,
        hints: [
          "Identify which body part relates to the mouth/teeth.",
          "*Las muelas* are the molar / back teeth.",
        ],
        explanation:
          "**Un dolor de muelas insoportable** means *an unbearable toothache* (*las muelas* = back teeth), so Paciente 4 needs a dentist.",
      },
      {
        id: "body-illness-treatment-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Which closing sentence best adds **Simple Future** (*tener* + *poder*, irregular stems) to a recovery paragraph?",
        options: [
          "Pronto no tendré fiebre y podré volver al colegio.",
          "Pronto no teneré fiebre y poderé volver al colegio.",
          "Pronto no tuve fiebre y pude volver al colegio.",
          "Pronto no tendre fiebre y podre volver al colegio.",
        ],
        answerIndex: 0,
        hints: [
          "Both *tener* (*tendr-*) and *poder* (*podr-*) have irregular Simple Future stems.",
          "Never drop the written accent on *yo* Simple Future *-é*!",
        ],
        explanation:
          "**Pronto no tendré fiebre y podré volver al colegio** uses the exact irregular Simple Future stems **tendr-** and **podr-** with required accents on **-é**.",
      },
      {
        id: "body-illness-treatment-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "body-parts-doler",
        question: "A coach in Salamanca asks the whole team (*vosotros*) whether their backs hurt after training. Which question is accurate?",
        options: [
          "¿Os duelen muchísimo la espalda?",
          "¿Os duele muchísimo la espalda?",
          "¿Os duele muchísimo vuestra espalda?",
          "¿Os duele muy la espalda?",
        ],
        answerIndex: 1,
        hints: [
          "Pair *vosotros* indirect pronoun *os* with singular *duele* (matching singular *la espalda*).",
          "Keep definite article *la* (never possessive *vuestra*) and intensifier *muchísimo* (never *muy*).",
        ],
        explanation:
          "**¿Os duele muchísimo la espalda?** uses *vosotros* pronoun **os**, singular **duele** to match *la espalda*, definite article **la**, and **muchísimo**. A classic trap is choosing plural *duelen* because *os* refers to several players, or slipping into possessive *vuestra* / adverb *muy*.",
      },
      {
        id: "body-illness-treatment-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "body-parts-doler",
        question: "Complete the Preterite sentence accurately: **'Anoche a mis hermanos ___ muchísimo la cabeza.'** (*Last night my brothers had a terrible headache.*)",
        options: [
          "le dolió",
          "les dolieron",
          "les duele",
          "les dolió",
        ],
        answerIndex: 3,
        hints: [
          "Match the indirect pronoun (*le* vs *les*) to *mis hermanos* (plural!).",
          "Match the Preterite verb (*dolió* vs *dolieron*) to *la cabeza* (singular!) — do NOT match the verb to *hermanos*!",
        ],
        explanation:
          "**Les dolió** matches plural indirect pronoun **les** to *mis hermanos* and singular Preterite **dolió** to *la cabeza* with past marker *anoche*. Students frequently fall into the trap of writing *les dolieron* because *hermanos* is plural, or writing *le dolió* because *la cabeza* is singular.",
      },
      {
        id: "body-illness-treatment-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "illnesses-symptoms-injuries",
        question: "Why does a tourist walking into *urgencias* today usually say **'Me he roto el brazo'**, whereas a month later they tell friends **'Me rompí el brazo en Madrid'**?",
        options: [
          "The perfect highlights a recent injury still relevant now; the preterite reports a finished past event.",
          "The perfect is used exclusively for arms and hands; the preterite is used exclusively for legs and ankles.",
          "The perfect is reserved only for female speakers; the preterite is reserved only for male speakers.",
          "The perfect always requires the word *ayer*; the preterite can never appear with any time marker.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the time connection to RIGHT NOW in the emergency room versus telling a story a month later.",
          "Both tenses work for any body part and any speaker — the choice is about time frame and current relevance.",
        ],
        explanation:
          "In Spain, **the reflexive perfect (*me he roto*) announces a recent injury whose effects are happening right now**, whereas **the Preterite (*me rompí*) narrates a completed past event** finished in an earlier time period. A common misconception is assuming the two tenses depend on which body part is hurt or on the speaker's gender.",
      },
      {
        id: "body-illness-treatment-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "illnesses-symptoms-injuries",
        question: "Which sentence accurately reports in the **reflexive perfect** that *Elena has cut her hand and hurt her elbow*?",
        options: [
          "Elena me ha cortado la mano y me ha hecho daño en el codo.",
          "Elena se ha cortada la mano y se ha hacido daño en el codo.",
          "Elena se ha cortado la mano y se ha hecho daño en el codo.",
          "Elena se ha cortado el mano y se ha hecho daño en la codo.",
        ],
        answerIndex: 2,
        hints: [
          "Elena (*ella*) requires reflexive pronoun *se* + *ha*, and participles after *haber* NEVER agree in gender.",
          "Check irregular *hecho* (from *hacer*) plus gender traps: feminine *la mano* and masculine *el codo*.",
        ],
        explanation:
          "**Elena se ha cortado la mano y se ha hecho daño en el codo** gets every trap right: third-person **se ha**, invariable **cortado**, feminine **la mano**, irregular **hecho**, and masculine **el codo**. Tempting errors include changing *cortado* to *cortada* for Elena, writing *hacido*, or flipping the genders of *mano* and *codo*.",
      },
      {
        id: "body-illness-treatment-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "illnesses-symptoms-injuries",
        question: "Two sisters, Lucía and Bea, are ill, pale and have the flu. Which Spanish sentence is **100% accurate**?",
        options: [
          "Están enfermos, pálidos y tienen gripe.",
          "Están enfermas, pálidas y tienen gripe.",
          "Son enfermas, pálidas y están gripe.",
          "Están enfermas, pálidas y tienen una gripes.",
        ],
        answerIndex: 1,
        hints: [
          "Two sisters form a feminine plural subject: check the *-as* adjective endings after *están*.",
          "*Gripe* is a core symptom noun used with *tener* and NO article (*tienen gripe*).",
        ],
        explanation:
          "**Están enfermas, pálidas y tienen gripe** pairs **están** with feminine plural **-as** adjectives for Lucía and Bea, and uses **tienen gripe** without an article. Common traps are defaulting to masculine plural (*enfermos, pálidos*) or using *ser* / *estar* before the noun *gripe*.",
      },
    ],
  },
  {
    id: "body-illness-treatment-m4",
    title: "MCQ Paper 4 — Body Parts, Symptoms & Everyday Ailments",
    questions: [
      {
        id: "body-illness-treatment-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        question: "Which Spanish noun with its definite article means **'the neck'**?",
        options: [
          "el codo",
          "el hombro",
          "el cuello",
          "el pecho",
        ],
        answerIndex: 2,
        hints: [
          "Eliminate the arm and torso parts: *elbow*, *shoulder* and *chest*.",
          "It starts with *cu-* and sits right below *la cabeza*.",
        ],
        explanation:
          "**El cuello** means **the neck**. Students often mix up upper-body vocabulary such as *el codo* (elbow), *el hombro* (shoulder) and *el pecho* (chest).",
      },
      {
        id: "body-illness-treatment-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        question: "Which pair of face and head nouns are **BOTH feminine**?",
        options: [
          "la nariz y la boca",
          "la cara y el ojo",
          "la boca y el diente",
          "la cabeza y el cuello",
        ],
        answerIndex: 0,
        hints: [
          "Watch out for nouns that do not end in *-a* or *-o* — check the true gender of *nariz* and *diente*.",
          "*El ojo*, *el diente* and *el cuello* are all masculine.",
        ],
        explanation:
          "**La nariz** (*the nose*, feminine despite ending in *-z*) and **la boca** (*the mouth*) are both feminine. A frequent gender trap is assuming *nariz* is masculine or mistaking masculine *el diente* for a feminine noun.",
      },
      {
        id: "body-illness-treatment-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        question: "How do you ask a classmate (*tú*) **'Do your legs hurt?'** in natural Spanish?",
        options: [
          "¿Te duele las piernas?",
          "¿Me duelen las piernas?",
          "¿Te duelen tus piernas?",
          "¿Te duelen las piernas?",
        ],
        answerIndex: 3,
        hints: [
          "For *tú*, use indirect pronoun *te* and replace possessive *tus* with definite article *las*.",
          "*Las piernas* is plural, so add *-n* to *doler*.",
        ],
        explanation:
          "**¿Te duelen las piernas?** combines *tú* indirect pronoun **te**, plural **duelen**, and definite article **las**. Students often slip by copying English *your* as *tus piernas* or forgetting the *-n* in *duelen*.",
      },
      {
        id: "body-illness-treatment-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "A young child tells his mother: **'Mamá, me duele mucho la barriga.'** Which part of the body hurts?",
        options: [
          "the upper back",
          "the tummy / belly",
          "the right knee",
          "the sore throat",
        ],
        answerIndex: 1,
        hints: [
          "*La barriga* is an everyday synonym of *el estómago* used frequently by children and families.",
          "Eliminate *la espalda* (back), *la rodilla* (knee) and *la garganta* (throat).",
        ],
        explanation:
          "**La barriga** means **the tummy / belly** (the informal everyday cousin of *el estómago*). Learners sometimes confuse *la barriga* with *la espalda* (back) or *la garganta* (throat) because all three are feminine torso/neck nouns.",
      },
      {
        id: "body-illness-treatment-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "A school nurse wants to ask a pupil **'Where does it hurt?'** Which Spanish question is exact?",
        options: [
          "¿Dónde te duele?",
          "¿Cuándo te duele?",
          "¿Cuánto te duele?",
          "¿Quién te duele?",
        ],
        answerIndex: 0,
        hints: [
          "Match the Spanish question word for location ('Where?').",
          "Contrast *¿Dónde?* (Where?), *¿Cuándo?* (When?), *¿Cuánto?* (How much?) and *¿Quién?* (Who?).",
        ],
        explanation:
          "**¿Dónde te duele?** means **'Where does it hurt?'** using the accented location question word *¿Dónde?*. A common slip is mixing up *¿Cuándo?* (When?) or *¿Cuánto?* (How much?) with *¿Dónde?*.",
      },
      {
        id: "body-illness-treatment-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "illnesses-symptoms-injuries",
        question: "How do you say **'I have the flu'** in natural Spanish?",
        options: [
          "Estoy gripe.",
          "Soy gripe.",
          "Me duele la gripe.",
          "Tengo gripe.",
        ],
        answerIndex: 3,
        hints: [
          "*Gripe* is a symptom noun, just like *fiebre*, *tos* and *catarro*.",
          "Core illness nouns pair with *tener* and normally drop the article.",
        ],
        explanation:
          "**Tengo gripe** is correct because *gripe* is an illness noun paired with **tener** without *la / una*. Students commonly trap themselves by using *estar* (*estoy gripe*) as if *gripe* were an adjective like *resfriado*.",
      },
      {
        id: "body-illness-treatment-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "illnesses-symptoms-injuries",
        question: "Which Spanish health verb means **'to sneeze'**?",
        options: [
          "toser",
          "vomitar",
          "estornudar",
          "mejorar",
        ],
        answerIndex: 2,
        hints: [
          "Eliminate *toser* (to cough), *vomitar* (to vomit) and *mejorar* (to get better).",
          "It is a regular *-ar* verb starting with *est-*.",
        ],
        explanation:
          "**Estornudar** means **to sneeze**. A frequent vocabulary trap is confusing *estornudar* (to sneeze) with *toser* (to cough) or *mejorar* (to improve/get better).",
      },
      {
        id: "body-illness-treatment-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Which phrase gives the accurate article and spelling for **'the symptom'**?",
        options: [
          "la síntoma",
          "el síntoma",
          "el sintoma",
          "la sintoma",
        ],
        answerIndex: 1,
        hints: [
          "Greek-origin nouns ending in *-ma* (like *el problema*, *el tema*) are masculine!",
          "Do not forget the written accent on the stressed *í*.",
        ],
        explanation:
          "**El síntoma** is a masculine *-ma* noun and carries an obligatory accent on **í**. Many learners wrongly assume the *-a* ending makes it feminine (*la síntoma*) or drop the accent (*el sintoma*).",
      },
      {
        id: "body-illness-treatment-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Which sentence accurately translates **'I am cold and I look pale'** for a **male** speaker?",
        options: [
          "Estoy frío y tengo pálido.",
          "Soy frío y estoy pálido.",
          "Tengo frío y estoy pálida.",
          "Tengo frío y estoy pálido.",
        ],
        answerIndex: 3,
        hints: [
          "For feeling cold/hot, Spanish uses *tener* + noun (*tengo frío / tengo calor*), NOT *estar*.",
          "For looking pale, use *estar* + masculine singular *-o* adjective for a male speaker.",
        ],
        explanation:
          "**Tengo frío y estoy pálido** pairs idiomatic **tengo frío** (*I am cold*) with **estoy pálido** (temporary appearance, masculine *-o*). A major English-interference trap is translating 'I am cold' literally as *estoy frío* or *soy frío*, or mismatching feminine *pálida*.",
      },
      {
        id: "body-illness-treatment-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "How do you say **'Pablo has a headache'** using the noun phrase *tener dolor de…*?",
        options: [
          "Pablo tiene dolor de cabeza.",
          "Pablo está dolor de cabeza.",
          "Pablo tiene dolor en cabeza.",
          "Pablo le duele dolor de cabeza.",
        ],
        answerIndex: 0,
        hints: [
          "The fixed structure is *tener + dolor de + body part* with NO article before *dolor* or *cabeza*.",
          "Never mix *tener dolor de* and *le duele* inside the same clause!",
        ],
        explanation:
          "**Pablo tiene dolor de cabeza** uses the exact idiomatic phrase **tener dolor de + body part** (*de cabeza, de garganta, de muelas*). Students often trip by mixing *doler* and *dolor* together (*le duele dolor*) or switching *tener* to *estar*.",
      },
      {
        id: "body-illness-treatment-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which medical item from the unit vocabulary is **el termómetro**?",
        options: [
          "the emergency X-ray",
          "the thermometer",
          "the plaster cast",
          "the first-aid kit",
        ],
        answerIndex: 1,
        hints: [
          "Look at the transparent cognate root *termo-* (heat) + *-metro* (measure).",
          "It measures whether a patient has *fiebre*.",
        ],
        explanation:
          "**El termómetro** means **the thermometer** (used to check for *fiebre*). Do not confuse it with *la radiografía* (X-ray), *la escayola* (plaster cast), or *el botiquín* (first-aid kit).",
      },
      {
        id: "body-illness-treatment-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "How do you say **'I have had chills for two hours'** using *desde hace*?",
        options: [
          "Tuve escalofríos desde hace dos horas.",
          "He tenido escalofríos desde hace dos horas.",
          "Tengo escalofríos desde hace dos horas.",
          "Tendré escalofríos desde hace dos horas.",
        ],
        answerIndex: 2,
        hints: [
          "The chills started two hours ago and are STILL continuing right now.",
          "With *desde hace* for an ongoing symptom, always lock *tener* into the Present tense.",
        ],
        explanation:
          "**Tengo escalofríos desde hace dos horas** locks **tener** into the **Present tense** before *desde hace* because the symptom is still live. The classic Year 9 trap is translating English 'have had' literally as *he tenido* or using the Preterite *tuve*.",
      },
      {
        id: "body-illness-treatment-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "A student sprains a wrist (*se ha torcido la muñeca*). Which pharmacy item is **MOST suitable** to support it?",
        options: [
          "una venda elástica",
          "un jarabe para la tos",
          "unas gotas para los ojos",
          "un termómetro digital",
        ],
        answerIndex: 0,
        hints: [
          "Identify the injury: *torcerse la muñeca* means twisting/spraining a wrist.",
          "Which item wraps around a sprained ankle or wrist?",
        ],
        explanation:
          "**Una venda elástica** (*an elastic bandage*) supports a sprained wrist or ankle. *Un jarabe* treats a cough, *unas gotas* treat eyes or ears, and *un termómetro* only checks temperature — confusing *venda* with unrelated remedies is a common reading slip.",
      },
      {
        id: "body-illness-treatment-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which sentence accurately tells a friend (*tú*) **'You should not do sport today'**?",
        options: [
          "No deberías haces deporte hoy.",
          "No deberías haciendo deporte hoy.",
          "No deberías hacer deporte hoy.",
          "No deberías que hacer deporte hoy.",
        ],
        answerIndex: 2,
        hints: [
          "*Deberías* (*you should*) is followed directly by an infinitive — with NO *que*!",
          "Keep the second verb unconjugated (*hacer*).",
        ],
        explanation:
          "**No deberías hacer deporte hoy** follows *deberías* directly with the infinitive **hacer**. Common exam errors are inserting an extra *que* (*deberías que hacer*, confused with *tienes que*) or conjugating the second verb (*haces*).",
      },
      {
        id: "body-illness-treatment-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "A doctor says: **'Tienes que tomar una pastilla antes de comer.'** When must the patient take the tablet?",
        options: [
          "after going to sleep",
          "while playing sport",
          "after finishing meals",
          "before eating a meal",
        ],
        answerIndex: 3,
        hints: [
          "Contrast the two key dosage prepositions: *antes de* vs *después de*.",
          "*Comer* means 'to eat'.",
        ],
        explanation:
          "**Antes de comer** means **before eating a meal**. A very common reading trap is reversing *antes de* (before) and *después de* (after) on pharmacy instructions.",
      },
      {
        id: "body-illness-treatment-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "You fall off a wall in Spain and suspect you have broken your arm. Which destination matches Spanish healthcare norms?",
        options: [
          "la farmacia para comprar tiritas",
          "el hospital o urgencias",
          "el botiquín del restaurante",
          "la farmacia para comprar jarabe",
        ],
        answerIndex: 1,
        hints: [
          "*La farmacia* handles everyday colds, sunburn and small cuts; where do serious injuries like broken bones go?",
          "Recall the Spanish word for A&E / emergency department.",
        ],
        explanation:
          "Serious injuries such as suspected broken bones go to **el hospital o urgencias** (A&E) for an X-ray and cast, whereas *la farmacia* is for minor ailments like coughs or small cuts.",
      },
      {
        id: "body-illness-treatment-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Complete the doctor's past action accurately: **'La médica me ___ la garganta y los oídos.'** (*The doctor examined my throat and ears.*)",
        options: [
          "examiné",
          "examina",
          "examinó",
          "examinaré",
        ],
        answerIndex: 2,
        hints: [
          "Who performed the action? *La médica* (*ella*), NOT *yo*!",
          "Regular *-ar* verbs take accented *-ó* in the *él/ella* Preterite.",
        ],
        explanation:
          "**Examinó** is the *él/ella* Preterite of regular *-ar* verb *examinar*. Students often get fooled by the object pronoun *me* right before the verb and mistakenly write *yo*-form *examiné*.",
      },
      {
        id: "body-illness-treatment-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Choose the accurate Preterite sentence for **'Last Monday I was in bed all day.'**",
        options: [
          "El lunes pasado estuve en cama todo el día.",
          "El lunes pasado estuvé en cama todo el día.",
          "El lunes pasado estuvo en cama todo el día.",
          "El lunes pasado estoy en cama todo el día.",
        ],
        answerIndex: 0,
        hints: [
          "*Estar* has the irregular Preterite stem *estuv-* and takes NO written accents.",
          "Distinguish *yo* ending (*-e*) from *él/ella* ending (*-o*).",
        ],
        explanation:
          "**El lunes pasado estuve en cama todo el día** uses irregular *yo* Preterite **estuve** with NO written accent. Learners regularly lose marks by adding a false accent (*estuvé*) or confusing *estuvo* (*he/she was*) with *estuve* (*I was*).",
      },
      {
        id: "body-illness-treatment-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "At the pharmacy you buy one bottle of cough syrup (*este jarabe*). How do you ask **'How much does this syrup cost?'**",
        options: [
          "¿Cuánto cuestan este jarabe?",
          "¿Cuánto cuesta este jarabe?",
          "¿Cuánto cuesta esta jarabe?",
          "¿Cuántos cuesta este jarabe?",
        ],
        answerIndex: 1,
        hints: [
          "*El jarabe* is masculine singular: match both *costar* (*cuesta* vs *cuestan*) and the demonstrative (*este* vs *esta*).",
          "*¿Cuánto?* stays invariable when asking price.",
        ],
        explanation:
          "**¿Cuánto cuesta este jarabe?** pairs invariable *¿Cuánto?* with singular **cuesta** and masculine **este** to match *el jarabe*. Traps include using plural *cuestan* (meant for plural items like *pastillas*), feminine *esta*, or pluralising *¿Cuántos?*.",
      },
      {
        id: "body-illness-treatment-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "At the end of a consultation, the doctor tells you: **'Si no mejoras en tres días, vuelve a la consulta.'** What does this mean?",
        options: [
          "Stop taking all your medicine after three days.",
          "Stay in hospital overnight for three nights.",
          "Take three tablets each morning without water.",
          "If you do not get better in three days, come back to the surgery.",
        ],
        answerIndex: 3,
        hints: [
          "Decode the three key words: *mejorar* (to get better), *vuelve* (come back), and *la consulta* (doctor's surgery/appointment).",
          "Notice the condition *Si no mejoras…* (*If you do not improve…*).",
        ],
        explanation:
          "*Si no mejoras en tres días, vuelve a la consulta* means **'If you do not get better in three days, come back to the surgery'**. Students often misread *la consulta* as 'hospital stay' or confuse *mejorar* (get better) with dosage instructions.",
      },
    ],
  },
  {
    id: "body-illness-treatment-m5",
    title: "MCQ Paper 5 — Doctor Consultations, Remedies & Duration",
    questions: [
      {
        id: "body-illness-treatment-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        question: "Which body-part noun from the unit vocabulary is **feminine** and means **'the skin'**?",
        options: [
          "el corazón",
          "la piel",
          "la lengua",
          "el pecho",
        ],
        answerIndex: 1,
        hints: [
          "Eliminate *el corazón* (heart), *la lengua* (tongue) and *el pecho* (chest).",
          "It is a short four-letter feminine noun ending in *-l*.",
        ],
        explanation:
          "**La piel** is feminine and means **the skin**. Students sometimes guess *la lengua* (the tongue) because it is also feminine, or confuse *la piel* with *el pie* (the foot) due to their similar spelling.",
      },
      {
        id: "body-illness-treatment-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "Translate accurately into Spanish: **'My grandparents' knees hurt when it rains.'**",
        options: [
          "A mis abuelos le duelen las rodillas cuando llueve.",
          "Mis abuelos les duele las rodillas cuando llueve.",
          "A mis abuelos les duele las rodillas cuando llueve.",
          "A mis abuelos les duelen las rodillas cuando llueve.",
        ],
        answerIndex: 3,
        hints: [
          "Check BOTH plural agreements: *mis abuelos* (plural people → *les*) and *las rodillas* (plural body parts → *duelen*).",
          "Remember to open with *A + person/people*.",
        ],
        explanation:
          "**A mis abuelos les duelen las rodillas cuando llueve** starts with **A**, uses plural **les** for *mis abuelos*, and plural **duelen** for *las rodillas*. Common slips include using singular *le* for plural people, dropping the opening *A*, or leaving *duele* singular.",
      },
      {
        id: "body-illness-treatment-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "Why would a Spaniard say **'Tengo frío en las orejas'** in winter, but **'Me duelen los oídos'** at the doctor's?",
        options: [
          "*Las orejas* are the outer ears exposed to cold, while *los oídos* are the inner ears where earache happens.",
          "*Las orejas* are always singular in Spanish, while *los oídos* can only be written in the plural.",
          "*Las orejas* is used only after *tener*, while *los oídos* is used only after *estar*.",
          "*Las orejas* refers only to animal ears, while *los oídos* refers to the whole head.",
        ],
        answerIndex: 0,
        hints: [
          "Think about the physical difference between the part of the ear that gets cold outdoors and the part inside linked to hearing (*oír*).",
          "Recall the guide rule for choosing between *la oreja* and *el oído*.",
        ],
        explanation:
          "Spanish separates **la oreja / las orejas** (the visible outer ears) from **el oído / los oídos** (the inner ears and hearing), so earache always uses *el oído / los oídos*. Translating 'earache' with *la oreja* is one of the top Year 9 exam mistakes.",
      },
      {
        id: "body-illness-treatment-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "In a sports report, a physiotherapist writes: **'El jugador lleva una venda en la muñeca.'** Which joint is bandaged?",
        options: [
          "the left elbow",
          "the right ankle",
          "the wrist joint",
          "the neck area",
        ],
        answerIndex: 2,
        hints: [
          "Recall the Spanish body-part noun *la muñeca* (which also happens to mean 'doll'!).",
          "Contrast *el codo* (elbow), *el tobillo* (ankle) and *el cuello* (neck).",
        ],
        explanation:
          "**La muñeca** means **the wrist** in a medical context (even though it also means *doll*!). Learners frequently mix up the four joint nouns: *la muñeca* (wrist), *el codo* (elbow), *la rodilla* (knee), and *el tobillo* (ankle).",
      },
      {
        id: "body-illness-treatment-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "body-parts-doler",
        question: "How do you ask a friend in the **Preterite**: **'Did your eyes hurt after swimming?'**",
        options: [
          "¿Te dolió los ojos después de nadar?",
          "¿Te dolieron los ojos después de nadar?",
          "¿Te duelen los ojos después de nadar?",
          "¿Te dolieron tus ojos después de nadar?",
        ],
        answerIndex: 1,
        hints: [
          "*Did your eyes hurt?* requires the Preterite of *doler*, matched to plural *los ojos*.",
          "Replace possessive *tus* with definite article *los*.",
        ],
        explanation:
          "**¿Te dolieron los ojos después de nadar?** combines plural Preterite **dolieron** with definite article **los ojos**. Common mistakes are using singular *dolió* with a plural body part, keeping Present *duelen*, or slipping into possessive *tus ojos*.",
      },
      {
        id: "body-illness-treatment-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "illnesses-symptoms-injuries",
        question: "During a summer camp in Valencia, a mosquito bites your arm. Which Spanish sentence describes this?",
        options: [
          "Tengo una picadura en el brazo.",
          "Tengo una escayola en el brazo.",
          "Tengo una receta en el brazo.",
          "Tengo una radiografía en el brazo.",
        ],
        answerIndex: 0,
        hints: [
          "Look for the feminine noun related to *picar* (to bite / sting / itch).",
          "Eliminate *escayola* (cast), *receta* (prescription) and *radiografía* (X-ray).",
        ],
        explanation:
          "**Tengo una picadura en el brazo** means **'I have an insect bite/sting on my arm'**. Mixing up *la picadura* (bite/sting) with treatment nouns like *la escayola* (cast) or *la receta* (prescription) is a frequent vocabulary slip.",
      },
      {
        id: "body-illness-treatment-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Choose the grammatically spotless sentence for **'In spring I am allergic to pollen.'**",
        options: [
          "En primavera estoy alergia al polen.",
          "En primavera tengo alergia a el polen.",
          "En primavera soy alérgico a el polen.",
          "En primavera tengo alergia al polen.",
        ],
        answerIndex: 3,
        hints: [
          "The guide phrase is *tener alergia a…* (*alergia* is a noun, so avoid *estar alergia*).",
          "Never leave *a + el* uncontracted in Spanish!",
        ],
        explanation:
          "**En primavera tengo alergia al polen** uses **tener alergia a** and contracts *a + el* into **al**. Two classic traps here are pairing the noun *alergia* with *estar* (*estoy alergia*) or writing uncontracted *a el polen*.",
      },
      {
        id: "body-illness-treatment-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Sofía accidentally touched a boiling pan while cooking pasta. Which recent injury statement fits?",
        options: [
          "Me he torcido el tobillo cocinando.",
          "Me he roto la pierna cocinando.",
          "Me he quemado la mano cocinando.",
          "Me he puesto una escayola cocinando.",
        ],
        answerIndex: 2,
        hints: [
          "Which reflexive verb means *to burn oneself* (*quemarse*)?",
          "Check feminine *la mano* and the invariable participle *-o* after *me he*.",
        ],
        explanation:
          "**Me he quemado la mano cocinando** means *'I have burnt my hand cooking'*, matching *quemarse* to a hot pan and using feminine **la mano**. Students sometimes confuse *quemado* (burnt) with *torcido* (sprained) or *roto* (broken).",
      },
      {
        id: "body-illness-treatment-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Read the message: **'Ayer estuve fatal por una infección de oído, pero hoy estoy mejor.'** How is the speaker feeling today?",
        options: [
          "Better today after feeling awful yesterday with an ear infection.",
          "Worse today because an ear infection just started this morning.",
          "Still dizzy today after breaking a bone during football.",
          "Completely exhausted today because of a pollen allergy.",
        ],
        answerIndex: 0,
        hints: [
          "Contrast *ayer estuve fatal* (yesterday I felt awful) with *pero hoy estoy mejor* (but today I feel better).",
          "*Una infección de oído* = an ear infection.",
        ],
        explanation:
          "The contrast *pero hoy estoy mejor* clearly shows the speaker feels **better today** after feeling awful (*fatal*) yesterday with an ear infection. Missing the time-contrast word *pero* (*but*) leads students to misread yesterday's state as today's.",
      },
      {
        id: "body-illness-treatment-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "illnesses-symptoms-injuries",
        question: "How do you ask a teammate (*tú*) **'Have you broken your finger?'** in natural Spanish?",
        options: [
          "¿Te he roto el dedo?",
          "¿Te has rompido el dedo?",
          "¿Has roto tu dedo?",
          "¿Te has roto el dedo?",
        ],
        answerIndex: 3,
        hints: [
          "Match BOTH the reflexive pronoun (*te*) and auxiliary *haber* (*has*) to *tú*.",
          "Use irregular participle *roto* (never *rompido*) and definite article *el dedo* (never *tu*).",
        ],
        explanation:
          "**¿Te has roto el dedo?** aligns *tú* reflexive **te** + **has**, irregular participle **roto**, and definite article **el dedo**. Tempting traps are mismatching *te* with *he* (*yo*), writing *rompido*, or dropping reflexive *te* and using possessive *tu*.",
      },
      {
        id: "body-illness-treatment-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pharmacy-doctor-remedies",
        question: "After breaking a leg skiing, a student needs **las muletas** to move around school. What are *las muletas*?",
        options: [
          "plaster bandages",
          "walking crutches",
          "cough lozenges",
          "soothing ice packs",
        ],
        answerIndex: 1,
        hints: [
          "They usually come as a pair (*las muletas*) and help someone walk with a broken leg or cast (*escayola*).",
          "Eliminate *las vendas* (bandages) and throat sweets.",
        ],
        explanation:
          "**Las muletas** means **walking crutches**, often paired with *la escayola* (plaster cast) after a leg fracture. Students sometimes confuse *las muletas* (crutches) with *las muelas* (back teeth) because they look remarkably alike!",
      },
      {
        id: "body-illness-treatment-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Choose the exact Spanish question for **'How long have you had a cough?'** (informal *tú*).",
        options: [
          "¿Cuánto tiempo hace que tienes tos?",
          "¿Cuánto tiempo hizo que tuviste tos?",
          "¿Cuánto tiempo hace que tenías tos?",
          "¿Cuánto tiempo tienes que hacer tos?",
        ],
        answerIndex: 0,
        hints: [
          "The ongoing duration question frame is *¿Cuánto tiempo hace que + Present tense?*",
          "Lock BOTH *hace* and *tienes* in the Present tense because the cough continues now.",
        ],
        explanation:
          "**¿Cuánto tiempo hace que tienes tos?** uses the exact guide formula **¿Cuánto tiempo hace que + Present tense?** for a symptom still happening now. Using Preterite (*hizo / tuviste*) or Imperfect (*tenías*) breaks the live-duration rule.",
      },
      {
        id: "body-illness-treatment-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "A cough-syrup bottle reads: **'Tomar una cucharada de jarabe tres veces al día.'** What is the exact dosage?",
        options: [
          "One tablet twice a day before sleeping.",
          "Three bottles of syrup over one week.",
          "One spoonful of syrup three times a day.",
          "Two liquid drops every eight hours.",
        ],
        answerIndex: 2,
        hints: [
          "*Una cucharada* comes from *la cuchara* (spoon) — a spoonful!",
          "Check the frequency phrase *tres veces al día*.",
        ],
        explanation:
          "*Una cucharada de jarabe tres veces al día* means **one spoonful of syrup three times a day**. Readers sometimes overlook *cucharada* (spoonful) and confuse it with tablets (*pastillas*) or drops (*gotas*).",
      },
      {
        id: "body-illness-treatment-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "How does a doctor politely advise an older patient (*usted*) **'You must put on this ointment twice a day'**?",
        options: [
          "Debe ponerte esta pomada dos veces al día.",
          "Debes ponerse esta pomada dos veces al día.",
          "Debe ponerse este pomada dos veces al día.",
          "Debe ponerse esta pomada dos veces al día.",
        ],
        answerIndex: 3,
        hints: [
          "Polite *usted* takes third-person singular *debe* AND third-person reflexive pronoun *-se* (*ponerse*).",
          "*La pomada* is feminine, so match the demonstrative (*esta* vs *este*).",
        ],
        explanation:
          "**Debe ponerse esta pomada dos veces al día** keeps formal *usted* consistent across **debe** and **ponerse**, and matches feminine **esta** to *la pomada*. Mixing informal *tú* (*debes / ponerte*) with formal *usted* (*debe / ponerse*) is a very common register trap.",
      },
      {
        id: "body-illness-treatment-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which sentence is an **exact, grammatically valid alternative** to **'Tienes que ponerte una tirita'**?",
        options: [
          "Tienes te que poner una tirita.",
          "Te tienes que poner una tirita.",
          "Tienes que te poner una tirita.",
          "Se tienes que poner una tirita.",
        ],
        answerIndex: 1,
        hints: [
          "A reflexive pronoun with a modal + infinitive can EITHER attach to the end of the infinitive (*ponerte*) OR move right before the conjugated verb (*tienes*).",
          "It can NEVER sit in the middle between *tienes*, *que* and *poner* — and must match *tú* (*te*)!",
        ],
        explanation:
          "**Te tienes que poner una tirita** is completely equivalent to *Tienes que ponerte una tirita*: the *tú* reflexive pronoun **te** sits either attached to the infinitive or directly before the conjugated verb *tienes*. Splitting *tienes que* with *te* or switching to *se* is ungrammatical.",
      },
      {
        id: "body-illness-treatment-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Complete the Preterite sentence accurately: **'Anoche ___ el dedo preparando la cena.'** (*Last night I cut my finger preparing dinner.*)",
        options: [
          "me corto",
          "me cortó",
          "me corté",
          "me corte",
        ],
        answerIndex: 2,
        hints: [
          "*Anoche* (*last night*) requires the Preterite tense for *yo* (*me*).",
          "Regular *-ar* verbs end in accented *-é* in the *yo* Preterite (whereas *-ó* is *él/ella*).",
        ],
        explanation:
          "**Me corté** is the *yo* Preterite of *cortarse* (accented **-é**). Dropping the accent (*me corte*) creates the subjunctive, while *me cortó* mixes *yo* pronoun *me* with third-person ending *-ó*.",
      },
      {
        id: "body-illness-treatment-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Complete the past report accurately: **'Laura estuvo muy enferma y ___ quedarse en cama.'** (*Laura was very ill and had to stay in bed.*)",
        options: [
          "tuve que",
          "tiene que",
          "tuvó que",
          "tuvo que",
        ],
        answerIndex: 3,
        hints: [
          "The subject is *Laura* (*ella*), and *estuvo* signals the Preterite tense.",
          "Irregular Preterites like *tuve / tuvo* take NO written accent!",
        ],
        explanation:
          "**Tuvo que** is the *él/ella* Preterite of *tener que*, spelled with NO accent. Students commonly confuse *yo*-form *tuve* with *él/ella*-form *tuvo*, or mistakenly add a regular Preterite accent (*tuvó*).",
      },
      {
        id: "body-illness-treatment-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Choose the accurate translation of **'Yesterday I did not do sport because I had a fever.'**",
        options: [
          "Ayer no hací deporte porque tuve fiebre.",
          "Ayer no hice deporte porque tuve fiebre.",
          "Ayer no hizo deporte porque tuve fiebre.",
          "Ayer no hicé deporte porque tuve fiebre.",
        ],
        answerIndex: 1,
        hints: [
          "*Hacer* has an irregular Preterite stem (*hic-* / *hiz-*) with NO written accents.",
          "Choose the *yo* ending (*-e*), not *él/ella* (*hizo*).",
        ],
        explanation:
          "**Ayer no hice deporte porque tuve fiebre** uses the irregular *yo* Preterite **hice** (NO accent!). Regularising it to *hací*, adding a false accent (*hicé*), or picking third-person *hizo* are frequent Year 9 slips.",
      },
      {
        id: "body-illness-treatment-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Translate accurately into the Preterite: **'On Friday we went to the health centre with our teacher.'**",
        options: [
          "El viernes fuimos al centro de salud con nuestra profesora.",
          "El viernes vamos al centro de salud con nuestra profesora.",
          "El viernes fueron al centro de salud con nuestra profesora.",
          "El viernes fuímos al centro de salud con nuestra profesora.",
        ],
        answerIndex: 0,
        hints: [
          "The *nosotros* Preterite of *ir* is irregular (*fuimos*) and takes NO written accent.",
          "Distinguish *fuimos* (we went), *vamos* (we go) and *fueron* (they went).",
        ],
        explanation:
          "**El viernes fuimos al centro de salud con nuestra profesora** uses the irregular *nosotros* Preterite **fuimos** with NO accent. Learners often slip by leaving Present *vamos*, choosing *ellos*-form *fueron*, or inserting a false accent (*fuímos*).",
      },
      {
        id: "body-illness-treatment-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Choose the accurate **Simple Future** sentence for **'Next week I will return to the doctor and I will follow his advice.'**",
        options: [
          "La semana que viene volví al médico y seguí sus consejos.",
          "La semana que viene volveré al médico y seguire sus consejos.",
          "La semana que viene volveré al médico y seguiré sus consejos.",
          "La semana que viene vuelvo al médico y sigo sus consejos.",
        ],
        answerIndex: 2,
        hints: [
          "Simple Future attaches accented *-é* onto the full infinitives *volver* and *seguir*.",
          "Check BOTH verbs for their written accents!",
        ],
        explanation:
          "**La semana que viene volveré al médico y seguiré sus consejos** accurately forms both regular Simple Futures (**volveré**, **seguiré**) with obligatory accents on **-é**. Dropping the accent on the second verb (*seguire*) or slipping into Preterite (*volví, seguí*) loses accuracy marks.",
      },
    ],
  },
  {
    id: "body-illness-treatment-m6",
    title: "MCQ Paper 6 — Authentic Reading, Past Accidents & Multi-Tense Mastery",
    questions: [
      {
        id: "body-illness-treatment-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "body-parts-doler",
        question: "Why does the infinitive **doler** change to **duele / duelen** in the Present tense?",
        options: [
          "It is a regular -ar verb taking -e endings.",
          "It changes e to ie in all plural forms.",
          "It adds -g- in the third person singular.",
          "It is an o to ue stem-changing verb like poder.",
        ],
        answerIndex: 3,
        hints: [
          "Look at the vowel change inside the stem: *d**o**ler → d**ue**le*.",
          "Compare it with *p**o**der → p**ue**de* and *v**o**lver → v**ue**lve*.",
        ],
        explanation:
          "**Doler** is an **o → ue stem-changing verb** (just like *poder* and *volver*), which is why the *o* turns into *ue* in Present *duele / duelen*. Students who forget the stem change sometimes write non-existent *me dole*.",
      },
      {
        id: "body-illness-treatment-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "Which sentence fixes the grammar error in **'Tengo mucho dolor de el pecho'**?",
        options: [
          "Tengo mucha dolor del pecho.",
          "Tengo mucho dolor de pecho.",
          "Tengo muy dolor del pecho.",
          "Tengo mucho dolor de la pecho.",
        ],
        answerIndex: 1,
        hints: [
          "With *tener dolor de* + body part, Spanish uses NO article at all (*dolor de cabeza, dolor de pecho*).",
          "Check the gender of BOTH *el dolor* (masculine → *mucho*) and *el pecho* (masculine).",
        ],
        explanation:
          "**Tengo mucho dolor de pecho** uses the fixed phrase *dolor de* + body part with NO article, and agrees masculine **mucho** with masculine *el dolor*. Writing *de el* or *de la*, feminine *mucha dolor*, or *muy* before a noun are frequent traps.",
      },
      {
        id: "body-illness-treatment-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "body-parts-doler",
        question: "Translate accurately into Spanish: **'Mateo's arm and elbow hurt after tennis.'**",
        options: [
          "A Mateo le duelen su brazo y su codo después del tenis.",
          "Mateo le duelen el brazo y el codo después del tenis.",
          "A Mateo le duelen el brazo y el codo después del tenis.",
          "A Mateo les duelen el brazo y el codo después del tenis.",
        ],
        answerIndex: 2,
        hints: [
          "Count BOTH people and body parts: *Mateo* = 1 person (*A Mateo le*), *el brazo y el codo* = 2 parts (*duelen*).",
          "Keep the opening *A* before Mateo's name.",
        ],
        explanation:
          "**A Mateo le duelen el brazo y el codo después del tenis** starts with **A**, uses singular **le** for Mateo, and plural **duelen** for the two body parts combined. Common traps are using possessive *su* instead of the definite article, dropping *A*, or choosing plural *les* because two body parts are mentioned.",
      },
      {
        id: "body-illness-treatment-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "body-parts-doler",
        question: "Read the clinic triage notes: *'Paciente 1: no puede doblar la rodilla. Paciente 2: no puede tragar bien por la garganta. Paciente 3: no puede escribir por la muñeca.'* Who has a wrist/hand-area injury?",
        options: [
          "Paciente 3, because *la muñeca* is the wrist.",
          "Paciente 1, because *la rodilla* is the shoulder.",
          "Paciente 2, because *la garganta* is the elbow.",
          "Both Paciente 1 and Paciente 2 have wrist injuries.",
        ],
        answerIndex: 0,
        hints: [
          "Translate all three body parts: *la rodilla* (knee), *la garganta* (throat), and *la muñeca* (wrist).",
          "Notice the extra clue *no puede escribir* (*cannot write*).",
        ],
        explanation:
          "**Paciente 3** has the wrist injury because **la muñeca** means **the wrist** (preventing writing). *La rodilla* is the knee and *la garganta* is the throat — confusing body-part joints is a classic reading comprehension trap.",
      },
      {
        id: "body-illness-treatment-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "body-parts-doler",
        question: "Spot the ONLY sentence with **ZERO** errors in *doler*, pronouns, gender or accents.",
        options: [
          "A nosotros nos duele los dientes y el estomago.",
          "A mis primas le duelen los pies y las manos.",
          "A mis primas les duelen los pies y las manos.",
          "A mis primas les duelen las pies y los manos.",
        ],
        answerIndex: 2,
        hints: [
          "Inspect *les* vs *le* for plural *mis primas*, and check the gender traps on *los pies* (masc.) and *las manos* (fem.).",
          "Watch for a missing accent on *estómago* and singular *duele* with plural nouns.",
        ],
        explanation:
          "**A mis primas les duelen los pies y las manos** nails every rule: plural **les** for *mis primas*, plural **duelen**, masculine **los pies**, and feminine **las manos**. The distractors fail on *estomago* (missing accent) / *duele*, singular *le*, and swapped articles (*las pies / los manos*).",
      },
      {
        id: "body-illness-treatment-m6-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "illnesses-symptoms-injuries",
        question: "Why does Spanish say **'Estoy enfermo'** instead of **'Soy enfermo'**?",
        options: [
          "Being ill is a temporary physical condition, which takes *estar*.",
          "*Enfermo* is a feminine noun that can never follow *ser*.",
          "*Ser* is only ever used in the Preterite tense in Spanish.",
          "*Estar* is required before every Spanish adjective without exception.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the *PLACE* acronym for *estar*: Position, Location, Action, Condition, Emotion.",
          "Is having a cold or feeling sick permanent or temporary?",
        ],
        explanation:
          "Spanish uses **estar** for temporary physical conditions (*PLACE*: Condition), so illness states (*enfermo, cansado, mareado, resfriado*) take **estar**. A common error is translating English 'I am ill' with *ser* (*soy enfermo*), which would imply a permanent trait.",
      },
      {
        id: "body-illness-treatment-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Read the school-trip message: *'Hola mamá, estoy muy resfriada, estornudo todo el tiempo y tengo catarro, pero por suerte no tengo fiebre ni náuseas.'* Which statement is **TRUE**?",
        options: [
          "She has a high fever and feels very nauseous.",
          "She has a bad cold and keeps sneezing, with no fever.",
          "She has sunstroke and has cut her left finger.",
          "She feels completely healthy and has zero symptoms.",
        ],
        answerIndex: 1,
        hints: [
          "Check the positive symptoms (*resfriada, estornudo, catarro*) versus the negative clause (*no tengo fiebre ni náuseas*).",
          "*No… ni…* means 'neither… nor…'.",
        ],
        explanation:
          "She says *estoy muy resfriada, estornudo todo el tiempo y tengo catarro* (bad cold + constant sneezing) and explicitly adds *no tengo fiebre ni náuseas* (**no fever** or nausea). Missing the negative *no* before *fiebre* is a frequent exam reading error.",
      },
      {
        id: "body-illness-treatment-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "illnesses-symptoms-injuries",
        question: "Choose the accurate translation of **'We have burnt our hands on the barbecue.'**",
        options: [
          "Nos hemos quemados las manos en la barbacoa.",
          "Nos hemos quemado los manos en la barbacoa.",
          "Nos somos quemado las manos en la barbacoa.",
          "Nos hemos quemado las manos en la barbacoa.",
        ],
        answerIndex: 3,
        hints: [
          "Check three traps: auxiliary *haber* (*hemos*), invariable participle *-o* (NEVER *-os*!), and feminine *las manos*.",
          "Never use *ser* (*somos*) as the perfect-tense auxiliary in Spanish.",
        ],
        explanation:
          "**Nos hemos quemado las manos en la barbacoa** keeps the past participle **quemado** invariable after *hemos* and uses feminine **las manos**. Common pitfalls include pluralising *quemados*, using masculine *los manos*, or borrowing *ser* (*somos*) from French/Italian.",
      },
      {
        id: "body-illness-treatment-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "illnesses-symptoms-injuries",
        question: "A British exchange student in Madrid hears his host mother say: *'Abrígate bien, que hace frío y estoy un poco constipada.'* What is she telling him?",
        options: [
          "She has severe stomach cramps and cannot eat dinner.",
          "She twisted her ankle walking home in the cold rain.",
          "She has a bit of a cold, so he should wrap up warm.",
          "She is allergic to winter pollen and needs eye drops.",
        ],
        answerIndex: 2,
        hints: [
          "Remember what *estar constipado/a* really means in Spain!",
          "Connect *hace frío* (it is cold) with *un poco constipada*.",
        ],
        explanation:
          "*Estoy un poco constipada* means **'I have a bit of a cold'** (synonym of *resfriada*), so she warns him to wrap up warm because it is cold. Falling for the English false friend 'constipated' leads students straight to the stomach-cramps distractor.",
      },
      {
        id: "body-illness-treatment-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "illnesses-symptoms-injuries",
        question: "Which sentence is **100% accurate** for a female speaker (*Inés*)?",
        options: [
          "Tengo una tos, estoy agotado y me he hacido daño en el hombro.",
          "Tengo tos, estoy agotada y me he hecho daño en el hombro.",
          "Estoy tos, estoy agotada y me he hecho daño en la hombro.",
          "Tengo tos, soy agotada y me he hecho daño en el hombro.",
        ],
        answerIndex: 1,
        hints: [
          "Check FOUR items: *tengo tos* (no *una*), feminine *agotada* with *estar*, irregular *hecho*, and masculine *el hombro*.",
          "Eliminate any option using *ser* (*soy*), *estoy tos*, or *hacido*.",
        ],
        explanation:
          "**Tengo tos, estoy agotada y me he hecho daño en el hombro** satisfies all four rules: article-free **tengo tos**, **estar** + feminine **agotada**, irregular **hecho**, and masculine **el hombro**. Tempting traps include *hacido*, *soy agotada*, and feminine *la hombro*.",
      },
      {
        id: "body-illness-treatment-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Read the Spanish pharmacy sign: *'Solo vendemos antibióticos con receta médica oficial. Para catarros leves, consulte a nuestro farmacéutico.'* What is **TRUE**?",
        options: [
          "Anyone can buy antibiotics freely without seeing a doctor.",
          "Patients with mild colds must immediately go to A&E.",
          "The pharmacy refuses to give advice about mild colds.",
          "You need an official doctor's prescription to buy antibiotics.",
        ],
        answerIndex: 3,
        hints: [
          "Decode *Solo vendemos antibióticos con receta médica oficial* (*We only sell antibiotics with…*).",
          "Check *catarros leves* (mild colds) + *consulte a nuestro farmacéutico* (consult our pharmacist).",
        ],
        explanation:
          "*Solo vendemos antibióticos con receta médica oficial* clearly states that **you need an official doctor's prescription (*receta*) to buy antibiotics**, while the pharmacist can advise on mild colds. Confusing *solo… con* ('only with') or misreading *receta* leads to wrong conclusions.",
      },
      {
        id: "body-illness-treatment-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which sentence means the exact same thing as **'Hace una semana que estoy cansada'**?",
        options: [
          "Estoy cansada desde hace una semana.",
          "Estuve cansada desde hace una semana.",
          "Estaré cansada desde hace una semana.",
          "He estado cansada desde hace una semana.",
        ],
        answerIndex: 0,
        hints: [
          "Both *Hace + time + que + Present* and *Present + desde hace + time* express an ongoing condition.",
          "Keep *estar* in the Present tense (*estoy*), NOT past or future.",
        ],
        explanation:
          "**Estoy cansada desde hace una semana** is the exact equivalent of *Hace una semana que estoy cansada*, locking **estoy** in the Present tense. Switching to *he estado*, *estuve* or *estaré* breaks Spanish's ongoing-duration rule.",
      },
      {
        id: "body-illness-treatment-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pharmacy-doctor-remedies",
        question: "A hospital poster gives general hygiene advice to **all** visitors without addressing one person directly. Which Spanish sentence is **MOST accurate**?",
        options: [
          "Tienes que lavarte las manos con jabón.",
          "Hay que lavarse las manos con jabón.",
          "Tengo que lavarme las manos con jabón.",
          "Debes lavarse las manos con jabón.",
        ],
        answerIndex: 1,
        hints: [
          "For general/impersonal rules ('One must… / It is necessary to…'), which opener keeps the reflexive pronoun *-se*?",
          "Spot the pronoun mismatch in *Debes lavarse*!",
        ],
        explanation:
          "**Hay que lavarse las manos con jabón** uses impersonal **hay que** (*one must*) paired accurately with neutral reflexive **lavarse**. *Tienes que* targets one informal *tú* listener, *tengo que* means 'I have to', and *debes lavarse* mismatches *tú* (*debes*) with *-se*.",
      },
      {
        id: "body-illness-treatment-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pharmacy-doctor-remedies",
        question: "Read the medicine leaflet: *'Adultos y mayores de 12 años: tomar dos pastillas cada ocho horas con agua. No superar seis pastillas en veinticuatro horas.'* Which statement is **FALSE**?",
        options: [
          "A 14-year-old should take eight pills in one day.",
          "A 14-year-old should take two pills every eight hours.",
          "The pills should be swallowed together with water.",
          "The maximum daily limit is six pills in 24 hours.",
        ],
        answerIndex: 0,
        hints: [
          "Read the safety warning carefully: *No superar seis pastillas en veinticuatro horas* (*Do not exceed…*).",
          "Calculate 2 pills every 8 hours over 24 hours and compare against the four options.",
        ],
        explanation:
          "The leaflet warns *No superar seis pastillas en veinticuatro horas* (maximum **6 pills** per day), so claiming a 14-year-old should take **eight pills in one day** is false. Misreading *cada ocho horas* or ignoring *no superar* causes dosage errors.",
      },
      {
        id: "body-illness-treatment-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pharmacy-doctor-remedies",
        question: "Which sentence of pharmacist advice contains **NO grammar or agreement errors**?",
        options: [
          "Deberías tomas este jarabe y bebes mucha agua.",
          "Tienes que evitar el sol y ponerte este crema.",
          "Hay que descansar en cama y beber mucho agua.",
          "Debes evitar el sol y beber muchos líquidos.",
        ],
        answerIndex: 3,
        hints: [
          "Audit every option for conjugated verbs after modals and sneaky feminine gender traps (*la crema*, *mucha agua*).",
          "Check *muchos líquidos* (masculine plural) after *beber*.",
        ],
        explanation:
          "**Debes evitar el sol y beber muchos líquidos** follows *debes* with clean infinitives (**evitar**, **beber**) and accurate masculine plural agreement (**muchos líquidos**). The distractors fail on conjugated *tomas/bebes*, masculine *este crema* (should be *esta*), and *mucho agua* (should be feminine *mucha agua*).",
      },
      {
        id: "body-illness-treatment-m6-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Which group of Preterite accident verbs is spelled with **100% accurate accent marks**?",
        options: [
          "fuí, dió, hizó, pusó",
          "me cai, me rompi, me torci, me corte",
          "fui, dio, hizo, puso",
          "me caí, fuí, me corté, dió",
        ],
        answerIndex: 2,
        hints: [
          "Recall the guide's golden accent split: irregular Preterites (*ir, dar, hacer, poner, tener, estar*) take NO written accent!",
          "Meanwhile, regular *-ar/-ir* Preterites and *me caí* DO require accents.",
        ],
        explanation:
          "**Fui, dio, hizo, puso** all belong to the irregular Preterite family and take **NO written accents** in modern Spanish. Adding false accents (*fuí, dió, hizó, pusó*) or dropping mandatory accents on *me caí, me rompí, me torcí, me corté* are major exam traps.",
      },
      {
        id: "body-illness-treatment-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "health-dialogues-past",
        question: "Read the diary entry: *'El domingo me caí esquiando y me hice daño en la rodilla. No fui al hospital porque solo tenía un moratón grande. La enfermera me puso hielo y una venda.'* What treatment did the nurse give?",
        options: [
          "Ice and a bandage for a bruised knee.",
          "A plaster cast and crutches for a broken leg.",
          "Cough syrup and eye drops at the pharmacy.",
          "An X-ray and antibiotics at A&E.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the final sentence: *La enfermera me puso hielo y una venda*.",
          "Check *No fui al hospital* and *solo tenía un moratón grande* (*a big bruise*).",
        ],
        explanation:
          "*Hielo* = ice, *una venda* = a bandage, and *un moratón* = a bruise on the knee (*la rodilla*), and the writer explicitly says *No fui al hospital*. Assuming every ski fall results in a cast (*escayola*) and A&E visit is a classic skimming trap.",
      },
      {
        id: "body-illness-treatment-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Complete this 3-verb Preterite hospital summary accurately: **'Primero la médica me ___, luego me ___ una radiografía y al final me ___ una escayola.'** (*First the doctor examined me, then she gave me an X-ray, and finally she put a cast on me.*)",
        options: [
          "examiné … hice … puse",
          "examinó … hizó … pusó",
          "examina … hace … pone",
          "examinó … hizo … puso",
        ],
        answerIndex: 3,
        hints: [
          "The subject of all three verbs is *la médica* (*ella*), NOT *yo*!",
          "Regular *examinó* takes an accent on *-ó*, while irregular *hizo* and *puso* take NO accent.",
        ],
        explanation:
          "**Examinó … hizo … puso** matches third-person singular *la médica* in the Preterite, putting an accent on regular **examinó** while keeping irregular **hizo** and **puso** accent-free. Students often copy *yo* forms because of *me*, or mistakenly write *hizó / pusó*.",
      },
      {
        id: "body-illness-treatment-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Read Hugo's blog: *'El jueves pasado me torcí el tobillo jugando al rugby y tuve que ir al centro de salud. Ahora todavía me duele un poco el pie, pero ya no necesito muletas. El mes que viene volveré a entrenar con mi equipo.'* Which statement is **TRUE**?",
        options: [
          "Hugo broke his wrist playing tennis last month.",
          "Hugo still has to use crutches to walk today.",
          "Hugo sprained his ankle playing rugby and plans to train again next month.",
          "Hugo went to A&E yesterday and will stop playing rugby forever.",
        ],
        answerIndex: 2,
        hints: [
          "Track all three time frames: *el jueves pasado* (sprained ankle playing rugby), *ahora* (*ya no necesito muletas* = no longer needs crutches), and *el mes que viene* (*volveré a entrenar*).",
          "Watch out for *ya no* ('no longer')!",
        ],
        explanation:
          "Hugo **sprained his ankle playing rugby** (*me torcí el tobillo jugando al rugby*) and **plans to train again next month** (*el mes que viene volveré a entrenar*). Missing *ya no* ('no longer') tricks readers into thinking he still needs crutches (*muletas*).",
      },
      {
        id: "body-illness-treatment-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "health-dialogues-past",
        question: "Which 3-tense health update has **ZERO** errors in grammar, pronouns or accents?",
        options: [
          "Ayer me caí de la bici, hoy me duele mi espalda y mañana descansare.",
          "Ayer me caí de la bici, hoy me duele la espalda y mañana descansaré.",
          "Ayer me cayó de la bici, hoy me duele la espalda y mañana descansaré.",
          "Ayer me caí de la bici, hoy me duelen la espalda y mañana descansaré.",
        ],
        answerIndex: 1,
        hints: [
          "Audit all three clauses: *yo* Preterite (*me caí*), Present singular *doler* + definite article (*me duele la espalda*), and accented Simple Future (*descansaré*).",
          "Spot the hidden traps: possessive *mi*, mismatched *me cayó*, plural *duelen*, and missing accent on *descansare*.",
        ],
        explanation:
          "**Ayer me caí de la bici, hoy me duele la espalda y mañana descansaré** accurately links *yo* Preterite **me caí**, Present singular **me duele la espalda** (definite article **la**, not *mi*), and accented Simple Future **descansaré**. Each distractor fails one of those core Year 9 checkpoints.",
      },
    ],
  },
];
