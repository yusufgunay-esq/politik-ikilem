# Political Dilemma Lab

A trilingual (TR / EN / ES) experimental decision lab that measures the breaking thresholds inside legitimate constitutional and economic policy trade-offs, without reducing political preferences to a personality label. The project's original Turkish name is Politik İkilem Laboratuvarı.

[Live site](https://yusufgunay-esq.github.io/politik-ikilem/) · [GitHub repository](https://github.com/yusufgunay-esq/politik-ikilem) · [Data Schema (`cases_core.json`)](data/cases_core.json) · [Turkish Locale (`tr.json`)](locales/tr.json) · [English (`en.json`)](locales/en.json) · [Spanish (`es.json`)](locales/es.json) · [Anonymous Telemetry Worker](cloudflare_worker/cloudflare_worker_telemetry.js)

## Abstract

Classic political compass and personality tests (Political Compass, 8values, MBTI-like typologies) ask participants single-line abstract propositions and collect cost-free declarations to produce a label. A person can say "freedom of expression should be absolute, and the state should intervene during a financial panic"; standard Likert scales cannot capture that tension.

Political Dilemma Lab measures not what the participant declares, but why they give up when a concrete cost arrives. It consists of 20 root cases, 80 branching follow-up scenes, and 6 mirror-pair confrontations (106 decision nodes in total), drawn from a full-text corpus of 62 works (8,395,944 words) in political philosophy, economics, and legal history. Every option stays within legitimate constitutional and economic policy boundaries; radical, racist, or rights-violating extremes are out of scope. The result screen does not assign an identity label; instead it presents a classical Aristotelian logic (Organon) audit of the session's decisions, the user's own hesitation and retreat records, historical counter-examples, and an optional anonymous community stream.

> "Do not stick a label on me saying 'this is who you are'; put in front of me the price at which I broke my principle, the two cases where I contradicted myself, and the harshest objection history raises against my line."

## 1. The Methodological Problem of Existing Scales

Four structural flaws repeat in standard online political scales:

1. **Cheap talk bias:** agreeing fully with "the state should protect the poor" carries no cost in resources or freedom.
2. **False unidimensionality and false dilemma:** compressing six independent governance dimensions (for example, fidelity to legal procedure and market intervention) into a single left/right axis produces concept drift.
3. **Middle-path escape:** in Likert scales, "neutral" or "partly" lets the decision-maker escape a hard trade-off at no cost.
4. **Order and explicit matching bias:** when two questions testing the same principle appear back to back, the participant deliberately adjusts the second answer to appear consistent.

This project resolves those four flaws at the experimental design layer.

## 2. Theoretical Framework: Aristotelian Logic (Organon) and the 62-Work Corpus

The system builds its underlying evaluation architecture on five operational principles of classical Aristotelian logic (Organon). Each logic principle maps directly to a software mechanic and a measurable output:

| Organon Principle | Mechanic in the Project | Error / Failure Tested | File / Function |
|---|---|---|---|
| **Concept Boundary and Limit (Categories)** | 6 independent (orthogonal) decision axes; at most 3 axis loads per root option | False dilemma and concept drift | `data/cases_core.json` |
| **Law of Non-Contradiction** | 6 hidden mirror pairs (`pair_01` - `pair_06`); Case A in the first half, Case B at least 5 cases later in the second half (there is no theme/domain-based spacing contract) | Opposite verdicts on the same principle in two contexts; distinction between a real contradiction and a principled limit (*distinguo*) | `buildSpacedQueue()`, `checkMirrorConfrontation()`, `computeOrganonAudit()` |
| **Law of Identity** | `emsal_tuzagi` (Precedent Trap) and `taraf_degisimi` (Role Reversal) follow-up branches ("What if the same authority is used by a power you never trusted?") | Special pleading: trusting the actor enforcing the rule rather than the rule | `computeTriggerMatrix()`, `computeOrganonAudit()` |
| **Premise-Consequence Test (Modus Tollens)** | 80 specific follow-up scenes opened after each root decision + middle-option lock on 3 consecutive intermediate paths | Withdrawing the initial premise or narrowing it to a conditional exception once the consequence appears | `confirmCurrentSelection()`, `middleLockedNow` |
| **Degree of Knowledge (Intuition vs. Dialectic)** | Active decision time that pauses when the tab is hidden (`visibilitychange`, 90 s cap) + option-change counter before confirmation | Separating an untested quick reflex from weighed inner conflict | `computeTelemetrySummary()`, `buildConcreteReceipts()` |

### Corpus Architecture and Source Citations

Cases are extracted from a local library of 62 works (22,341 text chunks, 8,395,944 words) full-text indexed with SQLite FTS5 (BM25 + Porter stemmer), not from generic AI summaries. Each case is tied to concrete corpus passages through a `chunk_id` key. The corpus indexing report and query tools belong to the offline build pipeline and are not shipped in this repository.

The corpus brings two main traditions of thought side by side:

* **Classical Western political philosophy and modern institutional economics:** Aristotle (*Politics*), Thomas Hobbes (*Leviathan*), John Locke (*Second Treatise of Government*), Montesquieu (*The Spirit of the Laws*), Hamilton/Madison/Jay (*The Federalist Papers*), Jean-Jacques Rousseau (*The Social Contract*), John Stuart Mill (*On Liberty*), Alexis de Tocqueville (*Democracy in America*), Niccolo Machiavelli (*The Prince*, *Discourses on Livy*), Max Weber (*Politics as a Vocation*), Karl Marx (*Capital*), Friedrich A. Hayek (*The Road to Serfdom*, *The Use of Knowledge in Society*), Karl Polanyi (*The Great Transformation*), Albert O. Hirschman (*Exit, Voice, and Loyalty*), James C. Scott (*Seeing Like a State*), Elinor Ostrom (*Polycentric Governance*), Daron Acemoglu, Dani Rodrik, Emmanuel Saez, Gabriel Zucman, Sergei Guriev, Daniel Treisman, Philipp Lorenz-Spreen, and Robert Stavins.
* **Classical Islamic political, legal, and public finance tradition:** the Constitution of Medina (47 articles), the Letter of Ali to Malik al-Ashtar, Imam Abu Yusuf (*Kitab al-Kharaj*), Imam Malik (*al-Muwatta*), Imam Muhammad al-Shaybani and al-Sarakhsi (*Sharh Kitab al-Siyar al-Kabir*), Imam al-Shafi'i (*al-Risala*), al-Farabi (*al-Madina al-Fadila*), al-Mawardi (*al-Ahkam al-Sultaniyya*), Yusuf Has Hajib (*Kutadgu Bilig*), Nizam al-Mulk (*Siyasatnama*), al-Ghazali (*Nasih al-Muluk*), Ibn Taymiyya (*al-Siyasa al-Shar'iyya* and hisba), Ibn Qayyim (*al-Turuq al-Hukmiyya*), Ibn Khaldun (*Muqaddimah*), al-Shatibi (*al-Muwafaqat*), Ahmed Cevdet Pasha (*Mecelle-i Ahkam-i Adliyye*), and monographs on Imam Abu Hanifa's istihsan method.

## 3. Psychometric Model and Asymmetric Normalization

Each case affects only the 1 to 3 of the 6 independent axes that are relevant to it. In the initial v4.0 audit, it was found that the symmetric denominator, which added a case's largest absolute root score to the largest absolute follow-up score across all branches, locked the positive ceiling of some axes at `+47%` and `+49%` because of mathematically unreachable combinations.

In v4.1 and v5.2, this distortion was eliminated with **Asymmetric Ceiling Normalization**. For each axis $a$, the reachable maximum positive ($M_{i,a}^+$) and minimum negative ($M_{i,a}^-$) contributions are computed separately for each case $i$ in the session, only over valid `(root option, that option's own follow-up branch)` pairs:

$$S_a = \sum_{i \in Q} \left(r_{i,a} + f_{i,a}\right) + \sum_{p \in C} m_{p,a}$$

$$\text{Score}_a = \begin{cases} \min\!\left(100,\; \text{round}\!\left(\frac{S_a}{\sum_i M_{i,a}^+} \cdot 100\right)\right), & S_a > 0 \\ \max\!\left(-100,\; \text{round}\!\left(\frac{S_a}{\left|\sum_i M_{i,a}^-\right|} \cdot 100\right)\right), & S_a < 0 \\ 0, & S_a = 0 \end{cases}$$

### Verified Psychometric Evidence (20-Case Full Pool and 12-Case Quick Round)

Condition: a deterministic scan was run with the `verify_psychometrics()` validator in the v5.2 build script over all 80 root options and 240 follow-up branches of the 20 cases.

| Axis | Bipolar Primary Cases (Full 20-Case Set) | Full Round Raw Range | Full Round Normalized Range | Quick Round (12-Case) Normalized Range |
|---|---|---|---|---|
| State Capacity vs. Individual Autonomy | 9 cases | `[-19.60, +19.50]` | `[-100%, +100%]` | `[-100%, +100%]` |
| Social Protection vs. Market Dynamics | 8 cases | `[-15.30, +13.50]` | `[-100%, +100%]` | `[-100%, +100%]` |
| Rule Discipline vs. Situational Equity | 4 cases | `[-14.20, +8.80]` | `[-100%, +100%]` | `[-100%, +100%]` |
| Centralization vs. Local Autonomy | 4 cases | `[-12.10, +7.60]` | `[-100%, +100%]` | `[-100%, +100%]` |
| Social Cohesion vs. Pluralism | 4 cases | `[-9.30, +8.70]` | `[-100%, +100%]` | `[-100%, +100%]` |
| National Sovereignty vs. Global Openness | 4 cases | `[-9.10, +10.10]` | `[-100%, +100%]` | `[-100%, +100%]` |

**What this evidence does not prove:** The validation above proves the mathematical ceiling symmetry of the scale, axis orthogonality, and text integrity in all three languages. It does not prove test-retest reliability, confirmatory factor analysis (CFA), or cross-cultural measurement invariance in real human samples; for those, empirical data must be collected through live anonymous telemetry.

## 4. Output Architecture: Socratic Cross-Examination Instead of a Personality Label

The result screen consists of 10 modules:

1. **Concrete Decision Footprint:** fastest reflex axis, highest inner-conflict axis (`average time + option changes * 4000 ms`), and the pressure type that broke the principle most.
2. **No-Escape Receipts (Cross-Examination From Your Own Answers):** the case where the participant hesitated longest, the concrete scene where they reversed course, and the decision where they accepted the heaviest cost are shown in their own words.
3. **Logic Filter (Organon Audit):** non-contradiction/distinguo distinction, law of identity audit, Modus Tollens premise revision, and decision-certainty assessment.
4. **Pressure-Type Matrix:** distribution of hold, middle path, and retreat across 4 trigger types (`emsal_tuzagi` Precedent Trap, `bedel_yuzlesmesi` Direct Cost Confrontation, `cikis_ve_sapma` Exit and Evasion, `taraf_degisimi` Role Reversal).
5. **Concrete Historical Counter-Examples (Steelman):** against the participant's two dominant tendencies, citing the case names that triggered that tendency, historical counter-cases are presented (Great Fire of London 1666, Weimar Article 48, Stockholm rent queues, Appenzell Switzerland 1990, Tanzania's Ujamaa, 2020/2022 export bans, etc.).
6. **Three Concrete Questions Left on the Table:** open philosophical questions derived from the session's decisions.
7. **Community Flow Mirror (Optional):** case-based participation and retreat percentages in the style of *Detroit: Become Human*.
8. **Mirror-Pair Analysis:** first-half and second-half decisions of the 6 pairs, follow-up summaries, and synthesis answers.
9. **6-Axis Profile Map:** dependency-free pure SVG 6-axis dial (`viewBox="0 0 560 560"`, 0 px overflow in all three languages) and axis bars.
10. **Telemetry and Sources:** active-time distribution along with each case's `result_insight` interpretation and verified `chunk_id` citations.

## 5. Privacy and Anonymous Community Telemetry

The app runs entirely in the browser by default and sends no data to an external server. The optional Cloudflare Worker + D1 component (`cloudflare_worker/`) for community comparison follows these design boundaries:

* **Zero personal data:** no IP address, cookie, browser fingerprint, user ID, or per-row individual session record is stored. Only aggregate option counters are incremented by `+1`.
* **Server-side k-anonymity (`n >= 30`):** if any demographic slice (country, gender, age, cultural background) has fewer than 30 sessions, the API does not return that slice's percentages; only overall totals (`ALL`) are returned.
* **Explicit opt-in:** at the end of the test, no request is sent unless the participant explicitly presses the "Add to Anonymous Counters" button; all demographic fields may be left empty.

## 6. Repository Tree

```text
.
├── index.html                           # Single-file v5.2 app (TR/EN/ES) with embedded data and locales
├── 404.html                             # Paper-and-ink not-found page
├── robots.txt                           # Crawler rules, including AI search bots
├── sitemap.xml                          # Single URL with tr/en/es hreflang alternates
├── llms.txt                             # Machine-readable summary and links for LLM agents
├── data/
│   └── cases_core.json                  # Language-neutral scoring matrix: 20 cases, 80 follow-ups, 6 mirror pairs
├── locales/
│   ├── tr.json                          # Turkish UI, case texts, source citations, and Organon/Steelman texts
│   ├── en.json                          # Full English language pack (zero Turkish leakage)
│   └── es.json                          # Full Spanish language pack (zero Turkish leakage)
├── assets/
│   ├── favicon.svg                      # Site icon
│   ├── og.png                           # Open Graph share image
│   └── fonts/                           # Self-hosted font files (no external CDN)
├── cloudflare_worker/
│   ├── cloudflare_worker_telemetry.js   # Zero-PII +1 counters and n>=30 k-anonymity API
│   └── telemetry_schema.sql             # Cloudflare D1 SQL schema
└── README.md
```

## 7. Quick Verification and Running

Prerequisite: Python 3.9 or higher, or Node.js with `npx`.

The v5.2 build verified the 20-case and 12-case ceiling tables, three-language text integrity, and psychometric bounds. This repository ships the built single-file site, so no build step is required.

```bash
# 1. Serve locally with a static server (choose one)
python3 -m http.server 8000
# or
npx serve .

# 2. Open in a browser and check the three languages
#    http://localhost:8000/
#    http://localhost:8000/?lang=tr
#    http://localhost:8000/?lang=en
#    http://localhost:8000/?lang=es
```

To connect optional community telemetry:

```bash
wrangler d1 create pil-telemetry
wrangler d1 execute pil-telemetry --file=cloudflare_worker/telemetry_schema.sql
# After deploying the Worker, put its URL into window.PIL_TELEMETRY_URL in index.html
```

## 8. Scope and Ethical Boundaries

* **Radical extremes are out of scope:** no scenario presents ethnic discrimination, incitement to violence, wholesale abolition of fundamental human rights, or unlawful use of force as a legitimate option.
* **Not a diagnostic tool:** the resulting decision time and option-change telemetry cannot be used as a clinical, psychological, or hiring assessment tool.
* **Cultural universality:** texts are written in comparative constitutional and public policy concepts, without depending on any country's current party politics or local judicial institution names.

## 9. Citation and License

To cite in academic or educational work:

```bibtex
@software{gunay2026political_dilemma_lab,
  author       = {G{\"u}nay, Muhammed Yusuf},
  title        = {Political Dilemma Lab: Socratic Cross-Examination and Organon-Grounded Political Decision Lab (v5.2)},
  year         = {2026},
  version      = {5.2.0},
  url          = {https://github.com/yusufgunay-esq/politik-ikilem}
}
```

Code and interface are under the MIT License; case texts and translation packs are under the CC BY-SA 4.0 license.

## Türkçe

Politik İkilem Laboratuvarı (Political Dilemma Lab), 6 eksenli, dallanan ve üç dilli (TR / EN / ES) açık kaynak bir politik ikilem testidir. Bu README'nin İngilizce sürümü ana belgedir; uygulama ve tüm vaka içeriği Türkçe olarak da çalışır (`?lang=tr`).
