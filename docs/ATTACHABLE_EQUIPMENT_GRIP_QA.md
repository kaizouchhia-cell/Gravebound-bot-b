# Attachable Equipment Grip and Kinematic QA Contract

**Status:** Permanent production and CI requirement  
**Origin:** Dread Bastion Sovereign equipment failure, v1.0.38 → corrective candidate v1.0.39  
**Applies to:** Every held weapon, shield, staff, polearm, tool, offhand object, and wearable attachment in Gravebound.

This contract exists because a structurally valid attachable can still render sideways, detached from the hand, behind the body, or below the floor. A successful JSON parse, matching item identifier, root binding string, pivot coincidence, or bounding-box overlap is not proof that equipment is correctly held.

## 1. Failure record: what went wrong

The Dread Bastion v1.0.38 failure exposed several separate faults:

1. **The binding existed.** Both attachables already used `q.item_slot_to_bone_name(context.item_slot)`. Re-adding the binding would not have corrected the placement.
2. **The maul's shaft was displaced in depth relative to the right palm.** Its lower end also extended too close to the floor during the attack.
3. **The shield inherited an incorrect left-arm brace transform.** Its item slot binding was valid, but the animated arm chain carried the shield into a bad orientation and behind the body.
4. **The previous grip validator gave false confidence.** It counted AABB intersections with several gauntlet/finger cubes. A long shaft could touch incidental armour geometry without genuinely passing through the palm.
5. **The first transform audit also used the wrong composition order.** It transformed through ancestors before the child-local transform. The correct matrix product is parent × child × point: apply the child-local transform first, then each ancestor.
6. **Static geometry checks were mistaken for visual proof.** They did not establish what Blockbench or the Bedrock renderer actually displayed.

The corrective v1.0.39 candidate therefore changed the two equipment meshes and relevant shield-arm animation data while preserving the approved Sovereign body, textures, attachable definitions, and render controller. Its local reports show 261/261 source checks and 44/44 package/reproducibility checks. Those results are static/kinematic evidence only; Blockbench, Creator Tools, Minecraft, and Android visual acceptance remain separate gates.

## 2. Mandatory attachment-reference chain

For every held object, CI must resolve and compare the complete chain:

`Behavior Pack item identifier
→ wearable slot and offhand permission
→ Resource Pack attachable identifier
→ attachable geometry reference
→ geometry identifier
→ root bone binding expression
→ holder's item-slot locator bone`

Required checks:

- The BP item identifier and RP attachable identifier must match exactly.
- `slot.weapon.mainhand` must bind to the holder's intended right-hand locator (normally `rightItem`); `slot.weapon.offhand` must bind to the intended left-hand locator (normally `leftItem`).
- Offhand items must explicitly allow offhand use where the item schema requires it.
- The client entity must enable attachables.
- The attachable geometry reference must resolve to exactly one existing geometry identifier.
- The root geometry bone must use the intended binding expression, or an explicitly documented direct-bone binding.
- The attachable root pivot and holder locator must be compared in the same model-space coordinate convention. A matching numeric pivot is a useful invariant, not proof of correct visible grip.
- Texture, render-controller, and animation references must resolve. No missing or stale identifier may be hidden by a successful JSON parse.
- Check the actual live entity and preview entity when both are shipped.

Do not claim that an attachment is fixed merely because this chain resolves. It proves that the model is routed to a slot, not that its shape and transform are correct.

## 3. Coordinate, pivot, and hierarchy contract

Before editing, establish the model's actual up, forward, and lateral axes using the body anatomy and labelled front/side/top views. Do not infer that a signed Z axis is forward from convention alone.

For a bound attachment:

- Record the holder's slot-bone pivot and the attachable root-bone pivot.
- Record the grip centre on the equipment and the actual centre/depth of the hand's palm.
- Express the equipment relative to the binding pivot; do not mix world/model-space coordinates with local offsets.
- Calculate the whole parent chain, including pelvis, torso, shoulder, upper arm, elbow, forearm, and gauntlet as applicable.
- Compose transforms as matrices in the actual hierarchy. For a chain represented root-to-leaf, apply leaf-local transforms first and ancestors afterwards. Do not reverse the order.
- Apply the documented Euler rotation order for the target geometry/animation format.
- Use finite transformed vectors and points. Check the object's forward normal, upright axis, and hand-contact location after the complete transform.

Do not cargo-cult a fixed offset (including a generic vertical `-24` correction), rotate a model by guesswork, or stack repeated sign flips. Derive every offset and rotation from the exact source geometry, binding pivot, and intended pose.

## 4. Physical hand-contact acceptance

### Weapons and tools

A held weapon must satisfy all of these:

- The grip section is inside the palm volume, not merely beside the hand or overlapping a wrist plate.
- The handle centreline passes through the intended palm grip centre and depth.
- The hand mesh visibly wraps the handle where its anatomy permits: palm contact, finger closure, and thumb opposition.
- The grip cross-section is physically appropriate for the hand; oversized collars must not impersonate a handle.
- The pommel, grip, crossguard/socket, head/blade, and counterweight are ordered correctly from the hand outward.
- The head faces the intended forward direction. It must not be hidden behind the forearm, turned sideways, reversed, or pointed into the floor.
- The complete weapon-and-hand silhouette must read as a deliberate hold at gameplay distance.

For two-handed equipment, both palms must contact the same continuous haft at intentional grip stations. Test each hand separately and together.

### Shields

A shield needs a real grip or strap relationship to the palm/forearm. The plate alone overlapping the forearm is not a grip. Validate:

- palm/handle or palm/strap contact;
- finger/gauntlet closure where modelled;
- plate normal relative to the holder's forward direction;
- up axis relative to world/model up;
- shield-to-torso clearance and left/right orientation;
- hand-to-shield relation throughout brace, walk, bash, and guard states.

A shield that faces forward at rest but turns edge-on during a bash or guard animation is a failed candidate.

### What overlap can and cannot prove

Axis-aligned bounding-box overlap is only a coarse filter. It can count unrelated cubes, ignore rotations, and report a false grip.

The validator must identify the exact palm and finger regions by stable bone/cube references, calculate positive-volume contact for those regions, and reject contact that occurs only on unrelated armour. If a relevant palm cube is rotated, compare transformed cuboid geometry (not its unrotated AABB alone). Retain a diagnostic with the hand and equipment together.

A numeric test is still not visual acceptance. The close-up must show actual hand contact in the exact candidate file.

## 5. Full animation and state-concurrency QA

Do not validate each animation independently when the controller plays several animations in one state. Resolve the actual controller and sample every active layer together with the correct blend semantics.

Minimum coverage:

| Controller state | Layers that must be considered together |
|---|---|
| Idle | living base, idle body motion, equipment brace |
| Walk | living base, locomotion, equipment brace |
| Attack | weapon swing, offhand bash/brace, conditional attack locomotion |
| Hurt/guard | hurt recoil, guard pose, conditional locomotion |

For every state that moves a bound hand:

1. Sample the complete active parent chain, not just the hand bone's local rotation.
2. Include all simultaneously active tracks that write to its ancestors.
3. Sample keyframes and interpolated intervals; test the full animation range, not only its endpoints.
4. Measure the equipment root/hand anchor, panel normal, upright axis, and relevant body clearance at each sample.
5. For long weapons, calculate the minimum transformed equipment height over attack and locomotion phases. Reject ground penetration or an unsafe clearance margin.
6. Check the weapon and shield simultaneously if the same controller state animates both.
7. Test hurt recoil with guard and movement together, not as isolated animations.
8. Record worst-case values and the exact progress/time that produced them.

When a new animation layer or state is added, the QA matrix must expand with it. A test suite that ignores a newly active layer is incomplete.

- For `minecraft:behavior.delayed_attack`, compare `attack_duration` (seconds), `hit_delay_pct`, the item swing duration, and the exact hit keyframe. The delayed hit time is `attack_duration × hit_delay_pct`; it must align with the authored strike pose and never exceed the attack duration.
- Use the built-in `variable.attack_time` for mob swing progress where documented; do not invent `query.attack_time`. Treat the exact runtime progress range and timing as an engine contract to validate on the target Bedrock version, not as proof supplied by a static timeline alone.

### 5.1 Controller-derived sampling, not hand-entered pose approximations

- Read the exact active controller state and its ordered animation aliases from the client entity's referenced controller JSON. Do not decide active layers from memory or from a similar animation state.
- Freeze an explicit expected state-to-layer map for every hand-relevant state (at minimum idle, walk, attack, hurt/guard). Compare the candidate controller's actual layer sets against it; additions, removals, or unresolved aliases must fail until the QA matrix is updated.
- Preserve and compare the ordered controller entries, including conditional expressions such as `query.is_moving`; a layer that remains present but loses its intended condition or changes position in the array is a regression requiring review.
- Resolve every active alias through the client entity's animation map and confirm the final identifier exists in the animation definitions. Do not treat a correct alias string as proof that its target exists.
- Numerically sample the composed idle state as well as walk, attack, and hurt/guard. Idle breathing and pelvis/torso motion can still change hand orientation and equipment presentation.
- Resolve every alias to the concrete animation identifier before simulation. Include only the layers active in that exact state, with the target engine's actual additive/override semantics accounted for.
- Derive animation curves, keyframes, pivots, parent chains, and geometry coordinates from the candidate source files. Do not duplicate authored angle curves as constants in a separate audit script.
- Test combined states, not isolated animations. Example: attack may combine `maul_swing + shield_bash + attack_walk`; hurt/guard may combine `hurt_recoil + shield_guard + attack_walk`. If the hurt controller does not activate `living_walk`, do not apply its torso curve to hurt/guard samples.
- Record the controller state, resolved active aliases, source-asset hashes, sampling counts, worst-case phase/time, and the exact metric for every minimum.
- Independently assert that the attachable root pivot equals the matching body hand-slot pivot within a documented tolerance; also check the grip shaft's principal axis and center against the anchor, plus the shield panel's width/height/thickness axes. Palm intersection alone is not sufficient to prove correct anchoring. Also assert that the long-weapon head remains centered on the weapon-hand X axis and that the shield panel is materially forward of its handle along the model's forward axis; a merely wide flat cube is not proof of a correctly faced shield.
- Add a regression assertion that the state-to-layer map still matches the source controller. When the controller changes, the audit must fail until the test matrix is deliberately updated.
- A source-driven Molang evaluator must use an allowlisted expression parser, not `eval` or executable arbitrary source. Unsupported expressions must fail closed rather than silently becoming zero.
- Clearly label analytical interpolation/normalized-progress assumptions. Dense numeric samples do not prove runtime timing, Bedrock blending behavior, Blockbench rendering or final in-game grip.

- For project archives, enforce bounded member count, total expanded size, per-file size and compression ratio before extraction; validate CRCs; reject duplicate/canonical/case-folded path aliases, absolute paths, traversal, symlinks and special files; and test the extractor with malicious ZIP fixtures.

## 6. Regression and scope control

- Keep the last user-approved model immutable.
- If the user requests equipment-only repair, freeze the body, arms, hands, texture, rig, and all unrelated bones.
- Record SHA-256 pins for the frozen body and textures, plus changed equipment and animation assets.
- Compare the revised source against the baseline and list the exact changed files.
- Keep the Resource Pack geometry and Blockbench geometry export byte-identical.
- Keep the Blockbench reference animation/controller/client-entity files synchronized with the actual pack source.
- Never silently move the hand or reshape the body to make an equipment validator pass.
- If the fixed hand pose physically prevents an acceptable weapon angle, stop and report the constraint rather than shipping a compromise.

## 7. Required local validator and GitHub Actions gates

The release validator must be bundled with the exact editable source archive and work from a clean extraction. At minimum it must check:

1. JSON parse, duplicate keys, manifests, UUIDs, references, geometry IDs, parent cycles, cube dimensions, UVs, textures, and ZIP integrity.
2. BP item → slot → attachable → geometry → binding → holder locator consistency.
3. Exact palm/finger contact regions and grip-centre/depth alignment.
4. Child-to-parent transform composition with a small deterministic transform-order regression test.
5. Shield brace/guard/bash orientation under inherited pelvis/torso/arm motion.
6. Simultaneous maul swing + shield bash + locomotion and hurt recoil + shield guard + locomotion.
7. Weapon upright orientation and minimum ground clearance through attack and walk samples.
8. Frozen-asset hashes, Blockbench/RP parity, and deterministic clean-extraction reports.
9. Package rebuild equivalence for BP, RP, MCAddon, Blockbench exports, and complete source archive.

GitHub Actions should run, in order:

- safely extract the exact versioned source ZIP;
- run the bundled deterministic validator;
- rebuild packs and the MCAddon from editable source;
- run the clean-extraction/package-equivalence verifier;
- run the repository-wide Bedrock cross-file gate;
- run Mojang Creator Tools validation on the normalized project;
- render the body and held-equipment models as separate diagnostics;
- upload logs, reports, renders, and rebuilt packages even on failure;
- fail the job if any required static, kinematic, packaging, or Creator Tools step fails.

Do not auto-fix assets inside the validation job. A failing gate must stop promotion and preserve the release baseline.

### Workflow input and archive security

- Treat every `workflow_dispatch` input, archive path, and artifact name as untrusted data.
- Never interpolate `${{ inputs.* }}` or values derived from user-controlled input directly into a `run:` shell script. Pass values through step-level environment variables and quote every shell expansion.
- Resolve source paths canonically (for example, with `realpath -e`) and verify that the resolved path remains inside `$GITHUB_WORKSPACE`.
- Reject absolute paths, traversal components, symlinks where not explicitly required, empty files, and non-regular archive inputs.
- Before extraction, reject duplicate and aliased archive members, non-canonical paths (including `.` and repeated separators), absolute paths, parent-directory traversal, Windows drive-like prefixes, control/NUL bytes, symlink/special-file entries, inconsistent file/directory modes, encrypted members, excessive member counts, oversized members/archives, suspicious compression ratios, and CRC failures. Set explicit, project-appropriate limits (the v1.0.39 gate uses 512 members, 64 MiB total expanded size, 16 MiB per member, and a 500:1 compression-ratio ceiling). Validate every entry before extracting any entry.
- Do not use `eval`, unquoted expansion, or shell string concatenation to turn workflow inputs into commands.

### 7.1 Reuse one hardened archive extraction

- Validate the complete archive first, then extract it once into a clean, bounded, canonical workspace.
- Every downstream static/reference validator must consume that already-validated extracted directory, not reopen the original untrusted ZIP through a second extractor with weaker limits or different path semantics.
- If a downstream tool requires the archive itself, verify ZIP structure/CRC separately without extracting it again.
- For a project containing both `behavior_packs/` and `resource_packs/`, run platform validation in single-project mode (for example, Creator Tools `validate <suite> -i <project> --single`) so the two packs are evaluated as one add-on rather than accidentally as unrelated project candidates.
- Record the exact extraction path and validator input path in CI logs so a future change cannot silently bypass the hardened workspace.

## 8. Separate editor and runtime acceptance gates

These are distinct evidence levels:

1. JSON/schema/static source checks.
2. Hierarchy and kinematic simulation.
3. Automated preview/render.
4. Exact geometry import into Blockbench and actual in-editor inspection.
5. Exact package loaded in the target Bedrock build.
6. In-game inspection of idle, walking, guarding, bash, attack, held-item orientation, collisions, and Android performance.

A pass at one level does not imply a pass at the next. Mark equipment **candidate** until the exact source is imported and reviewed in Blockbench. Mark it **gameplay accepted** only after testing the exact packaged add-on in the target Minecraft client and the user confirms the visible result.

If the editor or client is unavailable, state the blocker and stop the acceptance claim. Never substitute an improvised renderer for Blockbench or Minecraft.

## 9. Stop condition after repeated regressions

After two failed equipment candidates, stop making speculative offsets and rotations. Re-open the exact source; inspect the binding, pivots, coordinate basis, hierarchy, palm surfaces, attachable root, controller state, and all active animation layers. Identify the root cause before another candidate is created.

The goal is not to get the checker green by loosening thresholds. The goal is for a physically correct, visibly held object to pass a meaningful checker and then pass editor/runtime review.


## 7. v1.0.40 regression: copied-bone entity-specific attachment

The Dread Bastion screenshot after the v1.0.39 pivot/calculation checks showed that the right-hand object still rendered detached and the shield still did not read as securely held. This disproved the assumption that matching pivots plus a valid `q.item_slot_to_bone_name(context.item_slot)` expression were sufficient. The holder uses a custom multi-bone arm chain, and the generic item-slot binding path did not produce an acceptable Bedrock render.

For a held item restricted to one custom entity and one slot, evaluate Microsoft's documented **Attaching by copying bones** method before adding another helper rig or repeatedly changing pivots:

- Copy the complete holder bone list into each attachable geometry.
- Preserve every source bone's exact name, parent, pivot, rotation and other transform metadata.
- Remove all copied holder cubes. The attachable must contain only its own equipment mesh as visible geometry.
- Remove the dynamic `binding` expression from the equipment mesh root.
- Parent the equipment mesh directly to the copied hand anchor (`rightItem` for main hand, `leftItem` for offhand).
- Confirm the equipment root pivot is exactly equal to that target anchor; confirm all copied hierarchy references resolve and are acyclic.
- Diff the source body geometry and copied attachment skeleton field-by-field so future arm-hierarchy edits cannot silently desynchronize them.
- Keep weapon and shield geometry separate. Never bake the equipment mesh into the body model.

For Dread Bastion v1.0.40 this produced 41 copied bones per attachable, with zero copied body cubes, maul root parent `rightItem`, and shield root parent `leftItem`. The initial structural pass recorded 273/273; after adding the required copied-bone animation synchronization and its regression checks, the final candidate recorded 285/285 source checks and 48/48 package checks. Those are structural/package results only; Minecraft and Android screenshots are still required to establish actual hand contact through idle, walk, attack, bash and hurt/guard.

Reference: https://learn.microsoft.com/en-us/minecraft/creator/documents/attachables?view=minecraft-bedrock-stable#attaching-by-copying-bones


## v1.0.40 copied-bone pose synchronization requirement

Microsoft's copied-bone method requires an attachable-side animation after copying the skeleton; a static copied hierarchy does not by itself prove the item follows the holder's active arm pose. Each affected attachable must run a controller that animates its copied pelvis/torso/arm chain using the same states and source clips as the holder, or an explicitly verified equivalent.

For Dread Bastion v1.0.40, both held items now run the original locomotion/attack/hurt controller and reuse the existing body clips. The main and preview client entities expose `variable.attack_time`, `variable.sovereign_windup`, `variable.sovereign_strike`, `variable.sovereign_recover`, and `variable.hurt_weight` as public values. CI checks controller/alias resolution, public-variable declarations, and that each clip's animated bones exist in the copied skeleton. Local QA is 285/285 source checks and 48/48 package checks; these remain source/package evidence, not rendered Minecraft acceptance.

## v1.0.41 owner-context and copied-pose regression

Public variables on the holder do not become attachable-local variables. Read owner values explicitly through `context.owning_entity->...`, and export only variables marked public on the holder.

For each copied-bone attachment: copy the full holder skeleton, preserve all hierarchy/transform metadata, remove all copied body cubes, and parent the equipment mesh directly to the intended copied item bone. The copied skeleton needs its own attachable controller and pose clips; it does not move automatically with the holder.

Minimize public variables. Export raw attack-time input when needed and derive dependent swing phases/hurt weight in the attachable. Read movement, hurt, lifetime and modified distance moved from the owner. Keep `pre_animation` assignments in a verified dependency order. If a clip uses local `query.anim_time`, set `anim_time_update` from the explicit owner movement clock.

Check exact controller state priorities/layers, aliases, channel-to-bone resolution, clip parity, complete copied-bone equality, culling bounds and true hand/finger intersections. Inject mutations for all of those contracts; a happy-path validator is not enough.

v1.0.41 local QA: 407/407 source assertions, 62/62 independent package assertions, 12/12 full-validator mutations detected, 12/12 ZIP security regressions passed. These are source/package checks, not renderer proof. Blockbench and target Bedrock/Android acceptance remain mandatory.

Microsoft reference: https://learn.microsoft.com/en-us/minecraft/creator/documents/attachables?view=minecraft-bedrock-stable#attaching-by-copying-bones


## v1.0.41 attack-progress normalization and exact hit frame

Use `variable.attack_time` directly as normalized animation progress (0–1); do not divide by attack duration or `query.modified_swing_duration`. Keep the animation timeline's seconds separate from normalized progress. For the Dread Bastion's 2.45-second delayed attack, `hit_delay_pct: 0.62` produces an exact impact time of 1.519 seconds. The shield-bash animation must have its impact pose keyed at that exact time on the shoulder/upperarm/elbow chain. Regression tests must reject both a duration division and a shifted impact keyframe.

The v1.0.41 final static QA is 409/409; package verification 62/62; mutation suite 14/14 detected; ZIP security suite 12/12 passed. Blockbench and target Bedrock/Android rendering remain required before visual acceptance.

## v1.0.42 living-entity and animation-liveness production gate

A correctly positioned weapon/shield does not make a living combat entity. If a summon is intended to wander without a target, the Behavior Pack must contain a bounded no-target movement goal at lower priority than hostile targeting/combat. The client entity must start the locomotion controller; controller states must assign the full idle/walk/attack/hurt clip set; and those clips must have visible, non-conflicting animation channels.

Reject malformed Molang expression strings even when their containing JSON parses. Check for high-frequency/subpixel idle movement, near-zero gait, missing jump/navigation support, duplicate channels across active layers, missing `scripts.animate` controller entry, and attack/guard clips defined but never assigned to the active state.

Copied-bone attachables must animate independently while reading the owner's movement clock. `living_walk` and `attack_walk` must use the owner modified-distance value for their local animation clock. Verify exact body-to-attachable clip parity, especially shield-bash impact; reject local item queries that freeze the copied holder skeleton.

v1.0.42 local QA: 434/434 full source assertions; 74/74 independent package assertions; 14/14 owner-context and 15/15 living-entity mutation cases detected individually. No Bedrock renderer acceptance is implied by those checks.