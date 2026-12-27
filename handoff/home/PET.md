# My Home — rare companion

The rare Sphynx companion is a 1,500 earned-coin purchase. It has its own soft green bed, original low-poly hairless cat geometry with large ears and green eyes, and an optional petting action that makes the avatar crouch and stroke and the cat nod/wag its tail. It is a leisure item, not a pet-care simulator: no hunger, death, abandonment, daily quota, punishment or required maintenance. It can be placed in any normal residential zone and stored/re-placed with the normal host transactions.

Motion is bounded to the bed footprint. The cat shifts its stance during existing active gameplay frames; it does not freely roam away, and it does not run an independent animation loop while idle/hidden. Reduced motion freezes the animations without disabling the activity. The exact same legal approach and old save format are retained. A future free-roaming pet needs autonomous pathfinding with reserved space and robust collision.

`midterm/qa/homepettest.py` tests luxury earning, buying, placing, actual touch-based Pet cat, normal/reduced head/tail motion, joystick exit, storing/re-placing, reload and no extra coin consumption. The 15-item art stress remains under 15k triangles and 250 calls in all four quadrants. Physical Lenovo GPU/FPS unmeasured.
