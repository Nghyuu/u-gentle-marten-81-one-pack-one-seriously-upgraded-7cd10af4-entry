// One Pack, One Seriously Upgraded Bowl
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (UTF-8, 1-1000 chars).
// Node.js stdlib only. Resolves nothing via process.cwd().

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const recipe = [
  "Brown-Butter Miso Ramen - 1 pack instant noodles.",
  "",
  "Broth: 1 tbsp white miso, 1 tsp soy sauce, 1 tsp sesame oil, 1 tsp rice vinegar, 400 ml water.",
  "Protein: 100 g chicken thigh, sliced. Veg: 60 g mushrooms, 40 g spring onion, 30 g spinach.",
  "Egg: 1 large. Toppings: 1 tsp chilli oil, 1 tsp fried garlic, 1 lime wedge.",
  "",
  "1. Boil 500 ml water; cook egg 6 min 30 sec, chill, peel.",
  "2. Brown 15 g butter on medium 2 min; fry chicken 3 min.",
  "3. Boil 400 ml water on high; stir in seasoning, miso, soy, vinegar; add noodles, cook 3 min.",
  "4. Add mushrooms, spinach for last 1 min; bowl noodles, pour over broth.",
  "5. Top with chicken, egg, spring onion, chilli oil, garlic and lime.",
  "",
  "Variations: (1) Spicy peanut - swap miso for 1 tbsp peanut butter and 1 tsp sriracha. (2) Veggie - swap chicken for 120 g tofu, fried 4 min.",
  "Tips: (1) Never cook noodles past 3 min - they go soggy. (2) Acid goes in last so it stays bright. (3) 6 min 30 sec gives a jammy yolk; hard yolk dries the bowl.",
].join("\n");

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`entry length ${recipe.length} out of range 1-1000`);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, recipe, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // chmod is best-effort only; the file content is what matters.
}
