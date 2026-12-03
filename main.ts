import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `ONE POUND, ONE PERFECT BANANA CAKE

One pound each: 1 lb (454 g) flour, 1 lb (454 g) butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs (ten large), 1 lb (450 g) very ripe bananas.

Heat oven to 175C. Line a 23 cm loaf pan. Cream butter and sugar 3 minutes, pale; beat in the eggs one at a time; whisk in the mashed bananas. Fold in the flour, 2 tsp baking powder, 1/2 tsp baking soda, 1/2 tsp salt. Bake 50 minutes, until a skewer comes out with moist crumbs; cool in the pan 15 minutes, then turn out.

Variations: fold in 60 g toasted walnuts and 40 g dark chocolate chips; or swap 90 g flour for 90 g almond flour.

Fail-proof tips: mash the bananas until almost smooth so the banana flavour comes through; cream the butter and sugar the full 3 minutes, pale, for an even rise; fold the flour in gently, just until combined, for a moist crumb.

Sweet, dense, banana-scented; the kind of cake that makes you sneak a warm slice at midnight.`;

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(dir, { recursive: true });

writeFileSync(join(dir, "entry.txt"), entry + "\n");
