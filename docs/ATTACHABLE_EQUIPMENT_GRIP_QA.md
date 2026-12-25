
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

## v1.0.43 combat-arc, hand-grip and shield-response failure lessons

The Dread Bastion combat test caught defects the earlier copied-bone and locomotion checks did not cover. Treat these as permanent standards for every armed entity:

- Synchronize AI delayed-attack timing, hit-delay percentage, visible item swing and animation progress. Validate the strike frame; do not infer it from clip length alone.
- A real hammer attack must chamber the head overhead/behind the shoulder, drive it down and forward through impact, continue into a controlled follow-through, then recover. A small wrist-led oscillation is not an attack.
- Do not run weapon swing and shield bash simultaneously unless a combined move is deliberately designed with non-conflicting bone ownership. Audit body and every copied-bone attachable controller state.
- A hand is not accepted as gripping because the shaft merely intersects the palm or two finger AABBs. Require meaningful individual overlap from all intended finger segments, correct shaft depth and preserved hand-slot pivots. This is source-space evidence only; inspect the renderer before approval.
- A hurt animation after impact is not a defensive system. For projectile/attacker mitigation, use a supported before-hurt event, compute incoming direction from inverse projectile velocity, fall back to attacker position, and define the frontal arc explicitly.
- Do not add a minimum residual-damage floor that can increase a small incoming hit. Use proportional reduction and verify actual hurt/guard behavior in-game.
- A visible shield response must be wired to the higher-priority hurt/guard controller and copied offhand attachable. Verify panel orientation, lift and front-facing direction under combined hurt recoil and walking.
- Pin stable Script API versions supported by the target Bedrock engine. Test the actual event handler under a harness, but never confuse that harness with Bedrock execution.
- Each release report must distinguish static checks, model-space kinematics, JavaScript handler tests, mutation tests, package checks, CI, Blockbench and Android/Bedrock runtime acceptance.

Dread Bastion v1.0.43 candidate evidence: 463/463 source checks, 15/15 Node tests, 3/3 full-validator failure injections and 19/19 package checks. These do not constitute visual or gameplay acceptance; the Minecraft/Android/Blockbench gates were not run.

## v1.0.44 weapon trajectory, real grip and shield-response regression standard

The Dread Bastion v1.0.44 audit adds checks that previous source validators were missing. Keep these standards for all future armed Gravebound entities.

1. **Synchronize the attack envelope:** configure AI attack_duration, hit_delay_pct, body animation progress and copied-bone item progress coherently. The visual item's minecraft:swing_duration is not the AI cooldown.
2. **Do not guess attack progress normalization:** use Mojang's documented/vanilla variable.attack_time swing-progress mapping directly unless the target runtime's official semantics prove otherwise. Do not divide by an assumed duration. Copy the owner value to attachables before evaluating the same phase curves.
3. **Trace the complete weapon, not just the arm:** transform the full weapon head through every parent bone at rest, wind-up, impact, follow-through and recovery. Require a visibly high/rear chamber, downward/forward head travel, forward continuation and return to rest. Sweep the complete mesh against the floor across attack and movement layers.
4. **Hit at the downstroke:** sample the exact hit_delay_pct pose. Reject damage applying after the downstroke or at a pose whose head/shaft has not entered the impact path.
5. **One active move at a time:** do not play an independent shield bash during the maul's one-handed attack unless it is intentionally designed as a combined move with separately validated bone ownership. Delete obsolete clips and aliases rather than only removing them from the active controller.
6. **Grip tests must be individual:** inspect actual palm/shaft alignment and meaningful overlap of every intended maul finger segment. A shallow AABB intersection from two fingers is not a closed grip. Preserve calibrated item pivots absent renderer evidence. Mark these values as source-space, not visible-hand acceptance.
7. **Shield guard must visibly differ from brace:** sample the panel itself, not only shoulder rotation. Measure both upward and forward displacement and orientation during the combined hurt-recoil and walking layers. Keep the copied offhand attachable in exact owner-context pose parity.
8. **Guard behavior and mitigation are separate:** a hurt animation after damage is not a shield defense system. If directional mitigation is intended, use the supported stable before-hurt event, resolve projectile direction from inverse velocity and fallback to damaging-entity position, then explicitly test front, sides, rear, cone boundary and directionless environment.
9. **Do not create a minimum-damage floor:** use proportional mitigation that cannot increase a tiny incoming hit. Preserve only the intended residual damage for native hurt feedback.
10. **Report evidence levels separately:** static source assertions, complete-chain kinematics, Node event harness, mutation tests, package verification, CI, Blockbench GUI and Android/Bedrock runtime are independent. Never label source/model-space evidence as gameplay acceptance.

Dread Bastion v1.0.44 evidence: 469/469 source checks, 21/21 Node tests, six separate full-validator failure injections detected, 19/19 independent package checks. The aggregate mutation runner did not finish inside the local execution window. Blockbench GUI, Mojang Creator Tools, Minecraft client and Android runtime were not run.
