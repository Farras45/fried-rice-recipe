// Kampung Blanket Rice — tamarind-anchovy fried rice folded in a soft
// omelette blanket. Writes the recipe text to /output/entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const recipe = `KAMPUNG BLANKET RICE — tamarind-anchovy fried rice, omelette blanket.
RICE 400g day-old jasmine. SAUCE 1 tbsp kecap manis, 1 tbsp soy, 1 tsp tamarind, 1 tsp fish sauce. PROTEIN 150g chicken; 30g anchovies. VEG 80g beans, 60g carrot. EGG 3. AROMATICS 3 garlic, 2 shallots, 1 red chilli.
1. Mix sauce. Fry anchovies, 1 tbsp oil, high heat, 2 min, crisp; set aside.
2. High heat, 1 tbsp oil: chicken 3 min; aromatics 30 sec; beans, carrot 2 min.
3. Rice in, high heat, toss 2 min; sauce round the edge, toss 2 min till separate, smoky. Egg in a corner, 30 sec, fold in.
4. Blanket: clean pan, medium, 1 tsp oil; 2 beaten eggs, swirl 40 sec till set. Rice in centre, fold over, slide out. Cut open at the table; scatter anchovies.
VARIATIONS Prawn: 150g prawns, 2 min. Veggie: 150g tofu, 40g peanuts.
TIPS 1. Cold day-old rice; break clumps — grains stay separate. 2. Screaming-hot wok; rice rests 30 sec — smoky, not steamed. 3. Sauce round the edge, never on rice; toss till dry — never soggy.`;

mkdirSync("/output", { recursive: true });
for (const f of readdirSync("/output")) rmSync(`/output/${f}`, { recursive: true, force: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
