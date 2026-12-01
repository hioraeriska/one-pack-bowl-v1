import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_FILE = "entry.txt";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ENTRY_FILE), text, "utf8");
}

const outDir = resolveOutDir();

const RECIPE = `THE GOLDEN-CRUNCH BUTTER NOODLE BOWL
One pack, one pot, fifteen minutes — and the pack upgrades itself.

THE TWIST: before the noodles ever touch water, snap off a small handful of the dry block and fry it for 60 seconds in hot oil until golden. Those shards go on top at the end, so every spoonful has crunch against the rich broth. No extra shopping, no soggy bowl.

WHAT YOU NEED (one pack, one bowl)
- 1 pack instant noodles, any flavour (85 g block), seasoning sachet kept
- Broth boost: 15 g salted butter, 2 tsp soy sauce, 1 tsp black vinegar (or rice vinegar), 1 tsp chilli crisp with its oil, 1 tsp toasted sesame oil
- Protein: 80 g chicken thigh, sliced 3 mm thin, tossed with 1 tsp cornflour and a pinch of salt
- Vegetables: 2 spring onions (sliced), 40 g baby spinach, 3 tbsp frozen sweetcorn
- Egg: 1 large egg
- Toppings: the crispy noodle shards, 1 tsp toasted sesame seeds, extra chilli crisp to taste

COOK IT (15 minutes, one pot plus one small pan)
1. EGG FIRST, cold start. Put the egg in a small pan, cover with cold water, bring to a rolling boil over high heat (about 4 minutes), then boil exactly 6 minutes 30 seconds. Lift out into cold water. Peel when cool enough to hold — the yolk stays jammy.
2. CRUNCH, while the egg boils. Heat 1 tsp oil in the small pan over medium-high heat. Crumble in a small handful of dry noodles (about 10 g). Fry 60 seconds, stirring, until deep golden. Scoop out, salt lightly, set aside. This is the topping that saves the bowl from sogginess.
3. BROTH, 500 ml water in a medium pot, high heat. When it boils, whisk in the seasoning sachet, butter, soy sauce and vinegar. Taste it: salty, a little sour, a little rich — stronger than you think, because the noodles will drink it.
4. NOODLES AND CHICKEN, medium-high heat. Drop in the noodle block and the sliced chicken, spreading the chicken out so it cooks in 90 seconds. Cook the noodles 2 minutes 30 seconds, lifting and separating with chopsticks. In the last 30 seconds, stir in the spinach and sweetcorn until just wilted.
5. BOWL, off the heat. Stir in the sesame oil and chilli crisp. Ladle noodles and broth into a wide bowl. Halve the egg, place it cut-side up, scatter spring onions, sesame seeds and the crispy shards on top. Eat within 5 minutes, while the crunch is still crunch.

TWO WAYS TO CHANGE IT
- SPICY TOMATO: swap the butter for 1 tbsp tomato paste, fried 1 minute in the oil before the water goes in, plus a pinch of sugar. Tastes like shakshuka met ramen.
- BREAKFAST BOWL: skip the chicken, fry the egg sunny-side-up in butter instead of boiling it, and finish with a handful of grated cheese melting into the broth.

THREE RULES FOR A BOWL THAT STAYS RICH, BALANCED, NOT SOGGY
1. Broth first, noodles last. Season the water before the noodles go in, and pull the noodles at 2 minutes 30 seconds, a little underdone. They finish in the hot broth in the bowl.
2. Fat is the flavour. The butter and sesame oil carry the seasoning. Without them the broth tastes like salty water; with them it tastes like a restaurant bowl.
3. Crunch on top, never in. Keep the crispy shards, spring onion and sesame dry until the second you serve. Anything crunchy that goes in early turns to mush.
`;

writeEntry(outDir, RECIPE);
console.log(RECIPE);
