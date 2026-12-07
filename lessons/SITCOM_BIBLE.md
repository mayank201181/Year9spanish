# ¡Vaya Lío! — Year 9 Spanish Sitcom Bible

## Show Premise
**¡Vaya Lío!** is a mockumentary comedy set in **Room S5** (Year 9 Spanish Club, Singapore (warm Year 9 tone)). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 9 Spanish** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `lucas` | LUCAS TAN, 13 | `am_puck` | Year 9 Spanish student · Mixes up preterite and imperfect every Friday. |
| `sra_ruiz` | SEÑORA RUIZ | `bf_emma` | Year 9 Spanish Teacher · Turns simple lines into 3-tense paragraphs. |
| `acento9` | ACENTO | `af_bella` | Accent-mark orb · Guards habló vs hablo and question words. |
| `tense9` | TENSE | `bm_george` | Verb-ending card · Splits present, preterite, imperfect & future. |
| `plaza` | PLAZA | `af_sky` | Culture shield · Loves holidays, food, festivals & Spanish life. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "es9"]`.
6. **Spanish Kokoro rule:** Display exact Spanish with accents (`á, é, í, ó, ú, ñ, ¿, ¡`) in `cap` and SVG cards; speak clear English + readable Spanish in `say`.

## Visual Kit (`lessons/engine/es9.js`)
- `es9Director(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `es9Title(parent, epLine)` — Cold-open / title card for **¡VAYA LÍO!**.
- `es9Room(parent)` & `es9StageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `es9Cast(parent, kind, o)` — Animated cast puppets (`lucas, sra_ruiz, acento9, tense9, plaza`).
- `es9Card`, `es9Steps`, `es9Compare`, `es9Stamp`, `es9QuizScene(S, o)`.
