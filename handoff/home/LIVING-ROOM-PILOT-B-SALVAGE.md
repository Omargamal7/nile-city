# Remaining pilot B visual details

This narrow replacement for #217 derives only the still-unapplied sofa upholstery/piping/pillow colors, sofa contact shadow and neutral woven-rug tint from the owner-selected pilot B. The living-room mural, parquet, curtains and window frames were already delivered as individually owned finishes by #224; do not reintroduce the permanent finishes. Keep #217 open until this replacement passes review and merges.

The current main has a second, offset radial shadow layer. Preserve that layer with its original radial texture while giving only the primary sofa shadow the contact texture. Non-sofa shadows are unchanged. Existing texture tracking/disposal, material fallback, dimensions, navigation, ownership and prices remain unchanged. No catalogue or save changes.

## Validation

Base: `1e0165b8738db71ffe7dc2493efe54134d213559`. The exact original art section occurs once in each existing public Grade 5/6 HTML entry, and only that section was replaced for offline guest tests. JavaScript syntax and diff whitespace checks pass. Both grades pass the existing material regression including daylight tied to real openings, curtain UVs and sofa/bed materials. Primary/secondary shadow centre alpha 143/168 with transparent edges. Actual Grade 5 phone (360x640) and Grade 6 tablet (962x601) entry, material probes, camera rotation, zero balance change and exact guest snapshot reload passed without page errors. Existing material test extended to cover the specific sofa colors, two shadow layers and neutral rug tint. Full CI, broader placement and real-device performance remain release gates.
