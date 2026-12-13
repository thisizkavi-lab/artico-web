# Artico scene direction program

Artico is the source of truth for Sou. Spoken scenes: 289 across 145 lessons; lesson 74 also has a written email thread. 92 spoken scenes already have environment/blocking blueprints. That is not visual certification.

## First batch

Chapters 1–10 (20 spoken scenes) have explicit narrative facts, per-turn acting cues, and unresolved visual requirements in `sceneDirection.ts`. Every scene has a stable conversation ID and each cue has a stable turn and actor ID. The browser consumes those cues for gaze/head angle, expression and speaking gesture weight.

Chapter 8 demonstrates the new actor/wardrobe separation. Jake and Rohan retain their original portraits, voices and face rigs; the bakery scene transfers the jacket wardrobe to Rohan and sweater wardrobe to Jake. A bakery bread display and iced latte prop now have actual scene geometry. A dedicated sneaker asset, pointing, handing the latte over, queue extras, and visual continuity still require review; do not mark this scene complete merely because the renderer starts.

## Review gate for each scene

1. Read the actual setting and all dialogue turns, including preceding/following scene continuity.
2. Record narrative facts: location, time, actor identity and outfit, posture, relevant objects and recipient, action sequence, gaze and framing.
3. Implement real assets and motions; do not replace unmet requirements with invented narrative facts or a generic keyword match.
4. Render each turn in the browser; inspect wardrobe, prop ownership, visibility, scale, collisions, motion and audio synchronization. Check mobile framing and all supported languages.
5. Record independently reviewed evidence, list remaining issues, and only then approve.

Run `node scripts/audit-scene-direction.mjs` to generate a complete inventory with source dialogue, blueprint, direction and explicit review status. Missing direction and pending work remain visible. The first batch is authored, not yet visually approved. The rest of the curriculum is not yet curated at this level.

## Second batch

Chapters 11–20 and 47–56: 40 further conversations read and authored, with scene-specific acting cues and unresolved requirements. Chapters 47–56 now have explicit environment/blocking plans; the existing generic geometry is a staging approximation, not a final salon, shop, pub or messaging screen. Total authored: 60 of 289. A rig-fitted sneaker variant and a speech bubble layout with separate dialogue space address the bakery review. Visual evidence remains mandatory.

## Third batch

Chapters 21–33 (26 spoken scenes) have been read and authored. Total: 86 directed conversations. Thirteen specialized set families provide actual scene geometry for the retail and service scenes of chapters 47–56, including a pub, deli, checkout, fitting room, shoe store, return counter, salon chair and mirror, parcel counter, market stall, bank, leasing desk, and the apartment laundry. Their scene objects are validated in the inventory test and sampled in real browser renders. Remaining motion, wardrobe, silent background characters, and precise props are still tracked as pending; no global visual approval is implied.

## Fourth batch

Chapters 34–46: 26 more conversations individually read and authored, bringing the total to 112 of 289. Four verified text-message scenes now use a real message thread with audio narration instead of depicting spoken dialogue. Raju's running shoes are explicitly set in both Chapter 35 scenes. This batch remains a review candidate until validated in a browser.

## Fifth batch

Chapters 57–70: 28 additional individually read conversations and explicit staging plans. The candidate has 140 of 289 spoken scene directions. Dedicated transport, airport, move-in, maintenance, pharmacy, and clinic sets; car cabin with independently scrolling roadside and separate driver/front and passenger/rear seats; airplane cabin seats and overhead bin; fifth text-message scene. These are scene-specific functional renderings, not visual certification: exact prop handoffs, hand poses, camera blocking and silent extras still require review. The unchanged pooled material budget is a release gate.

## Sixth batch

Chapters 71–85: 29 spoken conversations individually authored (lesson 74's email thread is already rendered as written correspondence). Candidate total: 169 of 289. Adds education/administrative/clinical sets, exam submission objects, remote phone and video props, and explicitly renders the support chat as text. Dedicated sets and visual samples remain subject to the same release gates. Remote phone hand poses and background actors are still pending.

### Render review corrections

The Chapter 50 fitting-room render showed Minho in a shirt despite the jacket dialogue, so his wardrobe now explicitly uses the jacket variant. Mei uses a blazer in Chapter 21's post-interview conversation. The Chapter 62 pickup trunk begins closed and opens on the driver's fourth line, rather than showing the outcome before the request. Chapter 59 adds an actual caller-side sink, shut-off valve and visible water, with the valve turning on the fourth line. The Chapter 75 found earbud case is placed on the host's side. Actual hand-object contact remains unresolved and must not be claimed as implemented.

## Seventh batch

Chapters 86–100 add 30 individually read and directed scenes, taking the authored count to 199. Explicit written Slack conversations and sick-day messages, phone and video modes, office visitor/seated-owner blocking, presentation screen with a schematic May spike, standup board, and the pickup counter's panini appears on the fourth line. These are implementation and review candidates, not finished cinematography. The source does not provide the presentation's exact values, so the chart is illustrative only.

## Eighth batch

Chapters 101–115 add 30 individual conversation directions, taking the candidate to 229/289. Special sets cover the changing neighborhood, bookstore, compost bin, conversations centered on a phone, patio and a more legible car cutaway. Explicit remote-call and text-message modes follow the source context. Actual hand-object contact and complex movement remain review items. Removed repeated decorative section-heading artwork separately; conversation and explanatory illustrations remain.

## Ninth batch: all spoken scenes have authored direction

Chapters 116–145 add the final 60 scenes. The candidate now contains 289/289 explicit narrative directions and environment blueprints; the audit fails if even one source conversation lacks them. Includes matcha, sandwich counter and timed tip tablet, chip packet, secondhand coffee table and pasta maker, riverfront, packed bag, iced drinks, stapler, ramen, vintage camera, summit registration and Room 302, neon-lime versus sage test patches, and broken umbrella. These are rendered staging/prop implementations; precise carrying, contact, extras and full per-turn visual approval are still unresolved. The actual curriculum remains the authority, and narrated events must not be misrepresented as current scene events.

## Visual-review pass 1

A passing scene inventory is not visual sign-off. Browser screenshots exposed an incorrect rear-seat placement in the friends' music conversation, a counter intersecting customers and obscuring the payment tablet, paint patches behind a character, and an under-dressed presentation room. The music scene now has a separate front-row cabin; drivers use named steering-wheel grip targets with two-bone wrist aiming. Counters used by two customers have a clear footprint, important props have turn-specific attention cues, and paint and presentation props are repositioned. The Pages workflow uses unique attempt-specific artifacts and waits for indexing before deployment. Hand orientation, full body choreography, actual walking and silent extras remain separate review items.

The separate complete-scene atlas workflow captures all turns in ten independent chapter shards. Its manifests retain render failures and its contact sheets are review evidence, not automatic aesthetic approval. Desktop coverage is the first complete capture; mobile and visual inspection must still be evaluated separately.

### Second round of screenshot corrections

Supported formerly floating seats with physical legs and added cabin floor/rails in the airplane cutaway. Side-by-side passengers now turn toward the conversation rather than addressing the camera. Corrected the shared move-in set: the router and jack belong only to the installation scene, the cable becomes visible after setup, and the unrelated move-in thank-you scene no longer displays that equipment. The exam-room radiograph is absent until the post-X-ray scene. Added contextual gaze cues and regression assertions for these distinctions.

## Genuine locomotion pilot

Imported the actual MIT-licensed Rocketbox stroll, wave and phone action takes from the same pinned animation release. Three explicitly walking park conversations (118.2, 125.1, 135.2) use the recorded gait, a common walking pace, and tracking scenery. Other scenes remain unchanged pending visual review. The release gate checks leg motion in both rigs and browser rendering; reduced-motion users retain static standing. The extracted wave and phone takes are not yet used by the curriculum.
