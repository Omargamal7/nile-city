# My Home — rare companion

The rare Sphynx companion is a 150,000 earned-coin purchase (current catalogue price; previously 1,500). It has its own soft green bed, original low-poly hairless cat geometry with large ears and green eyes, and an optional petting action that makes the avatar crouch and stroke and the cat nod/wag its tail. It is a leisure item, not a pet-care simulator: no hunger, death, abandonment, daily quota, punishment or required maintenance. It can be placed in any normal residential zone and stored/re-placed with the normal host transactions.

Current companion behavior is described in [CAT-ROAM.md](CAT-ROAM.md): the placed owned cat may now roam along validated paths, visit an actually placed aquarium, return for feeding or rest, and recall to its own bed for the original petting action. The closed/hidden/reduced-motion experience remains quiet. There are no persistent pet timers, new prices, chores, health meters or rewards. The original bed-footprint animation remains the fallback for petting and non-roaming states.

`midterm/qa/homepettest.py` tests luxury earning, buying, placing, actual touch-based Pet cat, normal/reduced head/tail motion, joystick exit, storing/re-placing, reload and no extra coin consumption. The 15-item art stress remains under 15k triangles and 250 calls in all four quadrants. Physical Lenovo GPU/FPS unmeasured.
