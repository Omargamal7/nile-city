# My Home garden and richer-room tranche

The veranda is no longer the edge of the world. A connected **12×4.1 m garden**
extends the existing home without moving any starter or saved item. It has a lawn,
stepping stones, a paved leisure terrace and an actual soil zone. The existing
swing, bench, table, plant, chair and lamp may be placed in the garden. Garden
flowers cost 25 earned coins, can only be planted in the soil strip and can be
watered for fun using a visible watering can and moving droplets. Watering is
optional, has no penalty, no timer pressure, and does not pretend to implement
persistent crop growth yet. Flower ownership/store/re-placement persists normally.

House, Garden and Follow are deliberate camera views, not teleports. Follow
keeps the avatar prominent while walking; the full-property Reset remains.
The room gets soft upholstered cushions and arms, draped bedding, oval coffee
table, original patterned rug, soft directional/contact shadows and ambient
background. All art is original procedural geometry/canvas drawing, no external
assets or audio. Smaller unseen tessellation recovered the original geometry
budget without blanking the richer shapes.

This milestone also improves real movement on lower-frame-rate devices. The
engine uses bounded, swept-collision time steps (no tunnelling), demand-driven
rendering and lowers pixel density only after a sustained series of slow active
frames. No forced autonomy, no new currency, no altered lesson or account data.
Old saves load under the expanded layout; as with new catalog items, a new
garden placement is only supported in this or later builds.

## Verification
- Actual Grade 6 build, real-time Chrome at 360×640 reduced and 962×601 /
  1366×700 normal: tap through the connected veranda, saved destination,
  Follow camera, one earned-coin flower purchase, grass placement refused,
  soil planting accepted, watering animation starts/exits, normal droplets
  move / reduced droplets remain still, store/re-place/reload with no lost
  coins. Existing swing in the expanded garden also passed real 360×640 reduced and 962×601 normal purchase/placement/access/ride/cancel/store/reload regressions. No browser errors. Water states are captured during the actual
  action so screenshot latency cannot miss a finite animation.
- Existing engine/host/NC2 checks passed. Pure production-layout test proves
  garden path and planting-zone permission; swing access corridor still
  protected. New camera/avatar/cutaway/furniture-card tests across four
  device sizes passed (starter 8,824 triangles / 152 draws).
- 15-item fully visible expanded-scene stress: 13,368–14,060 triangles,
  207–225 calls under 15k/250 budget, with all original mechanics retained.
- Physical target tablet hardware not measured; software WebGL cloud
  contention was high, so no hardware FPS claim. Actual behavior passed.
- Next: pool and Jacuzzi physical leisure interactions, then richer pets
  and optional persistent garden growth, cooking and wardrobe. The home is
  not finished simply because this release exists.
