# Political Dilemma · Politik İkilem

**How much does your principle weigh?** Seal your decision, put it on a brass balance, and watch the costs drop into the other pan.

![A brass balance on an oak table: a sealed letter in one pan, a portrait, a key and an iron weight in the other](assets/og.png)

[Live site](https://yusufgunay-esq.github.io/politik-ikilem/) · [Method and references](https://yusufgunay-esq.github.io/politik-ikilem/yontem.html)

## How it works

| Step | What happens |
|---|---|
| 1 | A short case and two options. No middle way. |
| 2 | Up to three costs of your choice arrive one at a time: a **number**, one person's **face**, your own **stake**. Hold, or let go. |
| 3 | After 12 cases: which kind of cost moves you, and did a principle weigh the same when the winners and losers changed? |

Six principles, each tested by two twin cases that are always six cases apart. Order of twins and options is randomised per session.

| Principle | Twin cases |
|---|---|
| Rule or outcome | Flood night / Warrantless search |
| Privacy or security | Tracking in a pandemic / Open bank accounts |
| Tolerance or peace | Religious gathering / Youth festival |
| Local choice or common standard | Conservative province / Progressive city curriculum |
| Protection or free market | Rent cap / Taxi drivers and the app |
| International law or national will | Halted dam / Challenged health law |

## Measurement

Each case records a side and a firmness: 1, 2 or 3 for the cost at which you let go, 4 if you never did. Twins with different sides are "changed pans"; the same side with a firmness gap of 2 or more is "two weights". The let-go rate of a cost kind is the times you let go at it over the times it appeared; the order of kinds is balanced so each appears four times in every position. The code is in [`assets/olcum.js`](assets/olcum.js).

**Limits.** This is not a validated psychometric scale. Two cases per principle give a snapshot, the costs are not calibrated by a pilot study, and it must not be used to assess individuals. See the method page for the full list.

## Privacy

No server, no cookies, no analytics, no third-party requests. Answers stay in `localStorage`. The optional share link carries them after `#`, which browsers do not send to the server.

## Run and test

A static site: no framework and no server.

```bash
npm install
npx playwright install chromium
npm run serve   # http://127.0.0.1:8000/
npm test        # measurement core + real-browser run
npm run build   # src/sahne.js -> assets/sahne.js
```

The models are built by a script in Blender, not by hand:

```bash
blender --background --factory-startup --python src/model.py
```

```
index.html         the test
yontem.html        method, limits, references (TR/EN/ES)
assets/olcum.js    design, scoring, share code (no DOM)
assets/app.js      interface; the HTML works without the 3D stage
assets/dil-*.js    language packs: all case texts live here
assets/model/      geometry, textures and the room the brass reflects
src/sahne.js       the three.js stage
src/model.py       the Blender script that builds the models
tests/             node:test and Playwright
```

## Design decisions

- The first case is on the landing page: deciding is how the test starts.
- One screen, one decision. Explanations live on the method page, not in the flow.
- No personality label and no left/right axis. The result is about consistency and weight.
- The stage is one still life lit by one window. The wall takes the colour of the principle being weighed.
- Version 5.2 (20 cases, branching follow-ups) is kept under the `v5.2` tag.

## Cite

```bibtex
@software{gunay2026political_dilemma,
  author  = {G{\"u}nay, Muhammed Yusuf},
  title   = {Political Dilemma: The Weight of a Principle},
  year    = {2026},
  version = {7.0},
  url     = {https://github.com/yusufgunay-esq/politik-ikilem}
}
```

Textures: [Poly Haven](https://polyhaven.com) (CC0). Fonts: Bodoni Moda and Figtree (OFL). 3D: [three.js](https://threejs.org) (MIT).

Code and models: MIT ([LICENSE](LICENSE)). Case texts and translations: CC BY-SA 4.0 ([LICENSE-TEXTS](LICENSE-TEXTS)).

---

**Türkçe:** İlken kaç kilo çeker? 12 ikilem, 6 ikiz çift. Kararını mühürle, kefeye koy; karşısına sayılar, bir insanın yüzü ve kendi payın insin. Hangisinin seni döndürdüğü ve aynı ilkeyi iki durumda aynı ağırlıkta tutup tutmadığın sonuçta çıkar. Cevaplar cihazından çıkmaz. [Türkçe aç](https://yusufgunay-esq.github.io/politik-ikilem/?lang=tr)
