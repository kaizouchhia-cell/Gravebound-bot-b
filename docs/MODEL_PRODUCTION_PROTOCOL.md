# Gravebound — 3D Model Production & Validation Protocol

**Status:** Mandatory production procedure for every new or edited model.
**Purpose:** Prevent avoidable transform, orientation, hierarchy, geometry, preview and handoff failures. This document supplements [Creature Art Direction](CREATURE_ART_DIRECTION.md); it does not replace species-specific approvals.

## 1. Non-negotiable working rules

1. **Inspect before editing.** Read the exact current source asset, its geometry identifier, texture dimensions, bone hierarchy, pivots, rotations, cube coordinates, inflate values, UVs and any linked animations. Do not infer structure from a screenshot or filename.
2. **Establish the coordinate system before modelling.** Identify which axis is vertical and which signed horizontal axis is the creature's forward direction in the actual project/Blockbench convention. Do not assume that +Z, -Z, or any other direction means forward.
3. **Use an explicit orientation reference.** Locate unmistakable front-facing features (face, eyes, chest, toes, existing front-facing equipment) and verify them in a labelled multi-view inspection. If the source does not make front/back unambiguous, create a temporary axis/reference marker in a separate diagnostic copy; never contaminate the production file.
4. **Never guess a transform sign.** For a rotated bone or object, calculate or test the transformed direction vector using the actual transform order and coordinate convention. Confirm the result against the character's verified forward vector. A mathematically plausible vector is not proof until its meaning is checked against the model.
5. **Change the smallest possible scope.** When fixing one part, preserve all unrelated geometry, UVs, textures, pivots, names, hierarchy and working features. Do not redesign adjacent parts unless requested or required and approved.
6. **Do not stack guesses.** If a revision fails, stop and diagnose the exact cause before making another. Do not make a chain of speculative sign flips or offsets.
7. **Keep known-good baselines immutable.** Never overwrite the last user-approved source. Branch or copy it, give every candidate a clear revision name, and retain the baseline for rollback and comparison.
8. **Be exact and honest.** A custom preview, JSON parse, structural validator, Blockbench import and Minecraft in-game test are different levels of evidence. State exactly which checks passed and which remain untested. Never claim a warning-free import or in-game success without that evidence.

## 2. Required preflight record

Before editing, record:

- Exact input path, revision/commit and file hash when available.
- Geometry identifier(s), texture atlas dimensions and model format/version.
- Bone count, relevant parent chain, pivots and rotations.
- The model's verified up, forward and lateral axes, including signed directions.
- The exact requested change and explicit out-of-scope elements.
- Existing warnings or known limitations, if supplied by the user.
- The last known-good baseline and where it is preserved.

If any fact essential to a safe edit is unknown, inspect further or ask one focused question. Do not fill the gap with an assumption.

## 3. Coordinate and orientation verification

This is a mandatory gate for weapons, shields, held tools, facing-dependent parts, limbs, mounts and any rotated assembly.

1. Open/parse the exact source model and inspect its hierarchy and local coordinate basis.
2. Identify the character's front from actual facial/chest anatomy and verify it in at least front, side and top views. Label camera directions; do not call a view "front" merely because it looks plausible.
3. Distinguish world axes from bone-local axes. A child bone inherits parent transforms; inspect the full parent chain and pivot locations.
4. Determine the editor's Euler rotation convention and order from the file format/editor behavior. Do not substitute an assumed rotation order.
5. Transform a known local direction vector through the complete hierarchy. Compare it to the verified body-forward vector and inspect the resulting world-space position.
6. Confirm the assembly is on the intended side of the hand/body and does not pass behind the gripping limb.
7. Render front, back, both sides, top and three-quarter views from the **same exact candidate file**. Use a visible front marker or the actual texture so front/back cannot be confused.
8. Only after those checks, open the exact candidate in Blockbench and inspect it there.

### Held weapon acceptance

A sword or similar weapon must read as a correctly held weapon, not a floating or backward attachment:

- The grip sits naturally inside the hand/fist, with the hand visibly wrapping the handle where the model allows.
- The pommel, grip, crossguard and blade are distinct and in the correct order from the hand outward.
- The crossguard sits just beyond the fist; the blade extends away from the fist in the character's forward-facing direction unless the approved pose specifies otherwise.
- The blade is a recognisable, appropriately proportioned weapon with a clear cutting profile and point—not a short saber, stub, flat slab or ambiguous bar.
- It is not hidden behind the wielding arm, aimed sideways, reversed, or growing unnaturally out of the forearm.
- Check front, side, top and three-quarter views. A single view is insufficient.

Apply equivalent role-specific physical checks to bows, staffs, shields, polearms, claws, wings, tails, mounted equipment and held objects.

## 4. Geometry, anatomy and rig quality

- Build around a readable silhouette and believable anatomy before adding decorative detail.
- Check proportions, symmetry/asymmetry intent, joint placement, limb clearance, foot contact and centre of mass.
- Ensure armour follows and attaches to the underlying anatomy; avoid floating plates, clipping, unexplained gaps and pieces that intersect during intended movement.
- Check cube dimensions, negative/zero dimensions, accidental overlaps, duplicate faces, unintended gaps, degenerate geometry and excessive thin slivers.
- Use bone pivots at meaningful joints. Keep child-parent relationships intentional and avoid unnecessary transform nesting.
- Give bones and geometry stable, descriptive names. Preserve identifiers relied on by animations, controllers or entity definitions.
- Avoid gratuitous cube/bone proliferation. Detail must remain legible at normal gameplay distance and be feasible on Android.
- Do not simplify a required silhouette or weapon shape merely to make construction easier.

## 5. Texture and UV checks

- Inspect the actual texture atlas alongside the geometry. A geometry-only preview cannot establish final material quality.
- Verify every visible face has intentional UV placement, correct orientation and no accidental atlas bleed.
- Check for mirrored, stretched, overlapping or out-of-bounds UVs unless overlap is deliberate.
- Confirm material regions align with the intended surfaces; inspect seams, pixel scale, contrast and readability at gameplay distance.
- Preserve texture dimensions and existing UV layout when the task is limited to geometry or transforms.
- Review the model with its real texture in multiple views. An untextured diagnostic render must be labelled as such and never used to claim final visual acceptance.

## 6. Animation and collision checks

For any model intended to animate:

- Inspect the complete rig and all relevant animation references before changing bone names, parents or pivots.
- Check rest pose, idle, locomotion, attacks, ability actions, hit reaction and death poses as applicable.
- Inspect full motion ranges, not just keyframes: watch for clipping, detached parts, weapon/hand separation, ground penetration and self-intersection.
- Confirm equipment remains attached and faces the intended direction throughout the motion.
- Check hitbox/collision assumptions separately; visual geometry is not automatically a gameplay hitbox.
- Keep species-specific motion and physicality. Do not reuse an animation solely because two creatures share a rig shape.

## 7. Candidate build and validation sequence

Every candidate must pass the applicable checks in this order:

1. **Source integrity:** parse the file; confirm expected geometry identifiers and texture references.
2. **Structural checks:** unique bone names, valid parent references, valid cube data, sensible dimensions, finite coordinates/rotations, valid pivots and no unintended missing references.
3. **Transform checks:** calculate full hierarchy transforms and verify forward/up/lateral directions and attachment positions.
4. **Visual checks:** render the exact candidate in front, back, left, right, top and three-quarter views. Include textured views for appearance review.
5. **Regression comparison:** compare candidate against the immutable baseline. Confirm only intended parts changed.
6. **Editor check:** import/open the exact candidate file in Blockbench. Record warnings exactly; do not silently dismiss them.
7. **User/device check:** provide the exact file and a concise test instruction. The user verifies import and, where relevant, Minecraft behavior on Android.
8. **Acceptance:** only mark approved after the user confirms the requested result and any required runtime test passes.

A script passing is not proof that a model looks right. A preview passing is not proof Blockbench accepts it. Blockbench opening is not proof Minecraft renders or animates it correctly.

## 8. Preview and file identity discipline

- The preview must be generated from the exact file being delivered, not an earlier source, sibling revision or separately reconstructed approximation.
- Record the candidate filename and, when practical, its hash beside the preview and validation report.
- If a renderer does not reproduce Blockbench's exact transforms, UVs, materials or camera convention, state that limitation prominently.
- Never use an untextured render to decide which side is the creature's face if the face is only identifiable by texture.
- Keep diagnostic markers and scripts outside the production asset.
- Package only the intended candidate and clearly label the immutable baseline separately. Avoid ambiguous filenames such as "final-final-fixed".

## 9. Revision and regression policy

- Start each edit from the latest approved baseline unless the user explicitly chooses another source.
- Save each meaningful candidate as a separate revision until accepted.
- Keep a short change log: what changed, why, files touched, checks run, known limitations.
- Compare the candidate to baseline to catch accidental changes outside scope.
- If a change causes a regression, revert to the known-good baseline and diagnose; do not keep patching a corrupted candidate.
- Once the user confirms a candidate works, preserve that exact accepted file in GitHub through the repository's normal branch/PR workflow. Never replace the original baseline; add a new revision or accepted asset path.

## 10. User communication and handoff

- Do not rush or promise speed. Accuracy and repeatability matter more than producing many revisions.
- Do not ask the user to perform technical editing that can be done safely by the assistant.
- Ask only for information that cannot be established from the source or a focused screenshot/test.
- Before handoff, state: exact file, what changed, what was validated, what was not validated, and the one user-side check still needed.
- If the user reports a defect, treat it as evidence. Reopen and inspect the exact delivered file and their screenshot; do not argue from the assistant's intended transform.
- Never say "fixed", "tested", "zero warnings" or "works in Minecraft" unless the corresponding evidence exists.

## 11. Model acceptance checklist

- [ ] Species silhouette and proportions match the approved design.
- [ ] Front, back, sides, top and three-quarter views inspected.
- [ ] Forward/up/lateral axes explicitly verified.
- [ ] Bone hierarchy, pivots and transforms inspected.
- [ ] Anatomy, joints, equipment attachment and clearances checked.
- [ ] Held objects are correctly gripped, shaped and oriented.
- [ ] Geometry integrity and dimensions validated.
- [ ] Actual texture and UVs inspected.
- [ ] Relevant animation poses and full motion checked.
- [ ] Candidate compared against immutable baseline.
- [ ] Exact delivered file opened in Blockbench; warnings recorded.
- [ ] Android/Minecraft test status recorded accurately.
- [ ] User acceptance recorded before calling the asset approved.

## 12. Lessons from the Bone Guard sword correction

The Bone Guard sword required repeated revisions because the signed forward direction was assumed incorrectly and the candidate was not anchored to an unambiguous front-facing reference early enough. Reversing a rotation sign can be a tiny edit, but choosing the wrong coordinate convention makes every subsequent adjustment wrong.

Permanent lessons:

- Never equate a signed axis with "front" without proving it from the model.
- Never infer front/back from an untextured rear/side render when the face is identified by texture.
- Never rely on a single projection to judge a 3D attachment.
- Never claim a fix based only on a calculated vector; inspect the transformed object relative to the actual body.
- Never repeatedly flip rotations without diagnosing local axes, parent transforms, pivot and Euler order.
- Preserve the working body/model while isolating a local equipment correction.
- The exact final file—not the intention, script, or a similar preview—is the object that must pass review.

This protocol applies to every Gravebound model, from the next Bone Guard revision to all future undead, bosses, mounts, props and equipment.


## 13. Rigid held-weapon assembly and two-hand grip gate

This section is mandatory for every held weapon, especially long weapons, polearms, staves, mauls and two-handed equipment.

### Rigid assembly construction

1. Design and inspect the weapon independently before attaching it to a creature.
3. Establish one weapon assembly root with a meaningful pivot. All rigid components must be descendants of this root so root motion/rotation moves the complete weapon together.
4. Individual cubes may use their own centre as a cube-rotation pivot; they do **not** all need the same cube pivot. The requirement is that each component's rest-pose transform is deliberate and that all pieces remain positioned correctly relative to the shared weapon root.
5. Do not use arbitrary off-centre cube pivots to compensate for detached or badly positioned geometry. If a component needs independent articulation, give it an explicit child bone under the weapon root and validate the complete transform chain. Do not confuse a shared parent bone with automatic correction of each cube's rest-pose coordinates.
6. Do not rely on AABB overlap alone to prove that the blade, socket, haft, ferrules, hook, spike or butt cap connect. Inspect actual solid geometry and all joins in close-up views.
7. A weapon head must read immediately as its intended weapon type at gameplay distance. Reject clusters of rectangular blocks that do not form a clear blade profile, socket, spike and poll/hook.
8. Preserve deliberate weapon proportions: blade/head size, haft thickness, total length, grip spacing and counterweight must work as one coherent design. Do not shorten or thin a weapon merely to make attachment easier.

### Two-handed grip construction

1. Design the two grip zones on the weapon first; then place the creature's hands around those zones.
2. The shaft centreline must pass through the centre of both palm grips, not merely touch wrist armour, finger ornaments or the outer edge of a hand bounding box.
3. Both hands must visibly close around the same continuous haft. Where the hand geometry allows it, show palm contact, curled fingers and opposing thumb contact.
4. A grip locator must be at the actual grip centre and depth. A locator offset from the palm is not a valid grip reference.
5. Validate the grip using transformed mesh surfaces and close-up views from front, rear, left, right and top. Numeric pivot distance and bounding-box intersection are supporting diagnostics only.
6. Inspect the complete weapon-and-hands silhouette at gameplay distance. The viewer must immediately understand that the creature is holding one weapon with both hands.
7. During animation, animate the weapon root and both arm/hand chains as a coordinated rig. Check the entire attack arc, anticipation, impact, follow-through and recovery; never validate only the rest pose.

### Mandatory visual rejection conditions

Reject the candidate immediately if:
- the weapon head appears detached, floating, overgrown or as an unreadable block cluster;
- the haft reads as a thin stick or does not visibly connect to the head socket;
- either hand does not visibly grip the same shaft;
- the shaft crosses the body awkwardly, points into the floor, or obscures the creature's intended silhouette;
- the weapon is only correct in one camera view;
- the exact Blockbench import contradicts the custom preview.

### Blank-sheet Champion and Legendary body rule

For any branch whose approved design requires a blank-sheet evolved form, a rejected skeleton-derived blockout must never become the next model's construction baseline. Build new anatomy and a new rig. Preserve ancestry through silhouette motifs, species features, material language and lore—not by carrying forward the rejected body's narrow proportions, exposed skeletal anatomy or old bone hierarchy.

### Failure recurrence rule

When the user reports the same defect class more than once, stop the current construction method. Reopen the exact delivered file, compare it with the exact user screenshot, identify the transform/geometry/process cause, record it in the failure analysis and update this protocol before making another candidate. Do not make another speculative offset revision.


## 14. User-directed scope preservation — weapon-only repairs

This rule applies whenever the user says they like an existing creature/model and asks to fix or replace one item of equipment.

1. Treat the existing creature as a frozen visual baseline. Do not restart, redesign, regenerate, proportionally adjust or cosmetically revise its body, head, armour, cloth, arms, hands, legs, rig or texture unless the user explicitly asks for those changes or a specific body change is unavoidable and separately authorized.
2. Make a source copy and compare the output against it. For a weapon-only revision, the only permitted changes are the weapon geometry/bones, weapon-specific locators/attachments, necessary weapon identifier metadata and documented package files. Do not modify the hands or arm pose merely to make a weapon easier to fit.
3. Fit the weapon to the existing anatomy. Start from the actual hand/palm positions and surfaces. The shaft must pass through both actual palm volumes; a locator centreline or finger-ornament intersection by itself does not establish a two-handed grip.
4. A small weapon-only depth/position correction is permitted when necessary to seat it in the original hands, but it must be measured against the unchanged palm blocks and must not cause the weapon to disappear into the torso or pass behind the body.
5. When the user has explicitly preserved a design, do not invoke the general blank-sheet Champion/Legendary rule as permission to rebuild that design. Blank-sheet design applies when creating a new evolved body; it does not override a current, explicit instruction to keep a liked body and repair equipment only.
6. Record exactly which bones/cubes changed and compare all unrelated geometry against the immutable source. If any unrelated body geometry differs, reject the candidate and rebuild from the frozen source.
7. The custom preview must include the entire retained creature, the isolated weapon, and readable close-ups of both grip positions. Still label it diagnostic until the exact candidate is opened in Blockbench.



## 17. Held weapon visual acceptance — required after Concept 31 failure

A weapon is not considered fitted merely because its shaft line intersects two hand pivots, its AABBs overlap palm cubes, or its JSON validates.

1. **Weapon identity:** the isolated silhouette must read instantly as the intended weapon type at game scale. For a halberd, show one dominant axe blade with a readable cutting edge, compact socket, opposite poll and top spike. A cluster of rectangular blocks is not an acceptable substitute.
2. **Forward placement:** distinguish the model's forward/depth axis from its front-view diagonal. Place the weapon in front of the torso with enough depth separation to remain legible; do not solve a front-view pose by merely sliding Z a fraction of a unit.
3. **Grip proof:** inspect the actual rendered mesh and hand geometry from front, side and three-quarter views. Both hands must visibly close around the haft at intentional grip zones. Check palm/haft intersection, hand occlusion and whether the shaft appears to pass through the hands rather than float beside them.
4. **Pose coherence:** the weapon must look intentionally carried/ready, not like a rod laid diagonally across the chest and legs. The hand positions, shaft angle and weapon head direction must form one coherent pose.
5. **Editor verification:** a custom renderer or JSON transform check is not Blockbench verification. Open the exact exported geometry in Blockbench, inspect the final assembled creature, and retain editor screenshots as evidence before claiming success.
6. **Artifact integrity:** verify that the exact geometry JSON, matching texture and ZIP exist at their claimed paths; compute hashes from those exact files; list ZIP contents; and re-open the geometry from the ZIP. Never report a package as delivered based on a texture-only file or a generated preview.
7. **Preservation:** compare every non-weapon bone/cube/pivot/material against the frozen approved source. Any unrelated change rejects the candidate.

Concept 31 is rejected under this protocol. Do not repeat a small shaft-depth offset as the next attempt; first rebuild the weapon silhouette and its forward-facing pose from the last verifiable source.


## 17. Dread Executioner halberd lessons — 2026-12-14

- Do not equate a weapon shaft axis passing through two palm-centre coordinates with a convincing grip. Also inspect the actual palm volume, finger plates, depth overlap and front/side/three-quarter views.
- Keep the handle's cross-section appropriate to the hand; a wide rectangular beam reads as a plank, not a polearm haft. Preserve the required full weapon length while tuning its section.
- A halberd head must be deliberately asymmetric and legible: narrowed throat, broad axe belly/cutting edge on one side, compact poll/pick on the opposite side, top thrusting spike and a mechanical socket. A square slab or symmetric hammer-like block cluster is rejected.
- When the existing arms/hands are frozen by user instruction, fit the weapon to their actual surfaces. Do not silently move or reshape hands to make a grip validator pass.
- Custom renderer face topology must be checked against a valid cube vertex ordering. A preview with crossed/bow-tie quads invalidates any visual judgement based on it.
- A non-empty close-up must show the actual two original hands, relevant forearms and weapon together; a caption-only panel or isolated shaft is not grip evidence.
- A successful geometry/ZIP/hash check proves file integrity, not visual quality, Blockbench rendering or in-game correctness.

Concept 34 is the current unapproved weapon-only candidate. It is based on the exact Concept 30 creature/body and texture. The next review gate is exact Android Blockbench import and the user's visual acceptance, followed by Minecraft runtime testing. Do not mark the candidate approved based on custom renders alone.


## Concept 34 audit lessons — 2026-12-14

- Always distinguish axis/pivot math from visible hand contact. Transform grip locator pivots and compare with hand pivots, but separately inspect the shaft and finger plate depth intervals; do not report overlap when there is a gap.
- A grip sleeve that contacts the fingers is not automatically a natural grasp. Inspect whether the hand wraps the actual haft or merely intersects a large squared collar.
- Inspect the isolated weapon silhouette. A collection of cubes with a nominal cutting edge may still read as a hammer; the blade must have a continuous and unmistakable cutting-edge profile.
- A correct Bedrock geometry schema version and valid JSON do not prove Blockbench Android import or Minecraft runtime compatibility.
- Geometry identifier strings must be synchronized with the concept version and every client_entity/render/animation reference. A stale v33 identifier inside a v34 package is a packaging/integration defect even if syntactically valid.
- A model-only ZIP is not a complete Bedrock entity package. Verify the presence and references of client_entity, geometry, texture, render controller, manifest and animation assets before claiming in-game readiness.
- No animation JSON means a weapon bone can be animated in principle, but no actual attack motion is delivered or tested.


## 18. Hard stop after repeated preview-only failures — 2026-12-14

When two consecutive weapon candidates fail user visual review, do not continue producing numbered revisions using the same custom renderer. Diagnose the production pipeline first.

- The authoritative editable source must be stored in GitHub alongside its texture and export. Local temporary artifacts are not the project source of truth.
- A custom renderer is only a geometry diagnostic. It cannot substitute for Blockbench import or Minecraft runtime rendering.
- Numeric centreline/AABB tests are necessary checks only. They cannot certify a natural grip, weapon readability, silhouette or pose.
- A model-only ZIP is not an in-game feature. Require client entity, render controller, animation definitions, pack manifests and reference consistency for a full entity deliverable.
- If the user freezes the body/hand pose, do not secretly alter it. If the frozen pose forces an unwanted weapon line, identify the conflict explicitly; do not hide it with repeated tiny depth offsets.
- Do not ask the user to review another candidate unless the exact source and actual editor render have been inspected. Do not claim compatibility without importing/testing the exact artifact.
- If Blockbench/Minecraft execution is unavailable, report the blocker and stop speculative iterations.


## Recovered Dread Executioner frozen source — 2026-12-14

The Concept 30 source is now recovered and archived in the persistent Library at `/Gravebound/Dread Executioner/Concept30 Frozen Creature Source.zip`. It contains the exact Bedrock geometry JSON and matching 512×512 texture. Its hashes are recorded in the Dread Executioner production brief. This source is a Bedrock geo export, not a native Blockbench .bbmodel project.

Do not claim editor verification from custom previews. The current execution workspace has no Blockbench executable and its local Chromium has no outbound DNS/network access, so Blockbench itself cannot be launched here. If the current task requires real editor validation, obtain the user's native .bbmodel project or perform one exact Blockbench import/review on the user's device after a properly prepared candidate. Do not produce more numbered custom-render iterations as a substitute.


## 19. Mandatory attachable equipment grip and kinematic QA

The Dread Bastion v1.0.38 regression demonstrated that a valid `q.item_slot_to_bone_name(context.item_slot)` binding and incidental gauntlet AABB intersections do not prove a correct hold. A shield may inherit a backwards arm-brace pose; a weapon may be displaced from the palm or extend into the floor while static checks still pass.

The permanent, full acceptance contract now lives in [Attachable Equipment Grip and Kinematic QA](ATTACHABLE_EQUIPMENT_GRIP_QA.md). It is mandatory for every held object. In particular:

- Verify the complete BP item → wearable slot → RP attachable → geometry → binding → hand-locator chain. Do not blindly re-add a binding that already exists.
- Fit the actual handle/strap to the palm and relevant finger surfaces. Do not count forearm or unrelated armour intersection as proof of grip.
- Compose model-space hierarchy transforms child-to-parent (parent × child × point), using the actual pivots and Euler order.
- Simulate every animation layer active in the controller state together. Include inherited pelvis/torso/arm motion and measure orientation, contact, clearance, and ground penetration throughout the sequence.
- Pin the approved body and textures; record exact asset changes; preserve the last accepted baseline.
- Require exact Blockbench inspection and target Bedrock runtime review before equipment is called accepted. A static or custom preview pass is not editor/gameplay acceptance.

After two failed equipment candidates, stop speculative offset/rotation changes and audit the complete attachment and animation pipeline before creating another candidate.
