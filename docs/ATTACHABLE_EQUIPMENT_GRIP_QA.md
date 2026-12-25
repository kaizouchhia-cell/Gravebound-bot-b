
## v1.0.42 statue-like entity and active locomotion regression

The v1.0.41 test showed correctly positioned equipment but a visually static creature. This revealed a different class of defect from grip placement: the entity had no no-target movement goal, the idle animation used imperceptible high-frequency movement, and the walk state did not move the weapon/shield arms. Animation files existing in the pack did not prove they were played by the live controller.

Every entity-specific equipment candidate must now validate:

- An intentional no-target locomotion goal if ambient roaming is required, with priority below hostile target/attack behavior and explicit speed/interval/destination limits. Do not mistake random stroll for summoner-follow.
- Identical live and preview behavior configuration, including path navigation/jump support and absence of accidental daylight burning.
- A readable idle breathing/weight-shift frequency and amplitude, not subpixel jitter.
- A meaningful lower-body walk cycle and dedicated two-arm walk cycle. Do not retain static mainhand/offhand carry poses as concurrent arm writers during walking.
- Mutually exclusive controller layers for idle carry versus walk arms, with explicit state clip membership.
- Copied-bone attachables that animate both complete hand chains from owner-synchronized movement clocks. Never use the item-local movement query for the holder's gait.
- Weapon and shield kinematic checks across moving poses, not only at idle. Preserve the hand root and ensure a more active arm cycle cannot rotate gear into the floor, sideways or away from the hand.
- Regression mutations for missing patrol, wrong patrol speed, micro-vibration, missing arm clip, missing shield-arm channel, invalid attachable alias, missing jump, daylight burn, weakened hip gait and weak foot lift.

v1.0.42 local evidence: 447/447 source assertions; 93/93 independent package assertions; 25/25 deliberate source mutations rejected individually/in small batches; 12/12 repository ZIP-security cases passed. Five-case combined local invocation timed out and was not counted as a pass. Mojang Creator Tools, Blockbench editor import and Android runtime are still separate acceptance gates.



## v1.0.42 copied-bone attachable validation correction

Microsoft's Bedrock attachables guide documents two distinct valid approaches: dynamic item-slot binding, or copying the holder skeleton into the attachable geometry, removing the holder's body cubes, and parenting the visible item mesh directly to the copied `rightItem` or `leftItem` bone. A validator must not require dynamic `item_slot_to_bone_name` binding for the copied-bone method.

For a copied-bone attachable, validate all of the following instead:

- The item's wearable slot resolves to the correct hand anchor: mainhand to `rightItem`, offhand to `leftItem`.
- The hand anchor exists and has a valid parent in the copied rig.
- Exactly one visible equipment mesh root is directly parented to that hand anchor.
- The copied body bones have no visible body cubes; only the equipment mesh remains visible.
- The complete copied skeleton exactly matches a declared holder geometry after excluding cubes: bone-name set, parent hierarchy, pivots, rotations, and locators.
- Mutations of any copied pivot, parent, locator, missing bone, wrong hand, duplicate mesh root, or copied body cube are rejected.

The v1.0.42 repository cross-file gate now implements this distinction, and a dedicated 13-case regression module covers both generic binding and copied-bone parity. The actual Dread Bastion maul and shield each pass the strict copied-rig comparison; deliberate pivot mutations fail. This gate correction changes validation only, not the add-on's equipment geometry or hand transforms.

Reference: https://learn.microsoft.com/en-us/minecraft/creator/documents/attachables?view=minecraft-bedrock-stableBehavior references: https://learn.microsoft.com/en-us/minecraft/creator/reference/content/entityreference/examples/entitygoals/minecraftbehavior_random_stroll?view=minecraft-bedrock-stable and https://learn.microsoft.com/en-us/minecraft/creator/reference/content/entityreference/examples/entitycomponents/minecraftcomponent_jump.static?view=minecraft-bedrock-stable