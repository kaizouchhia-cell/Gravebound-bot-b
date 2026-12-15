# Gravebound — Accepted Design Decisions

This is the decision register. It records user-approved decisions separately from proposals and implementation status.

## Accepted project-wide decisions

- Gravebound is a comprehensive dark-fantasy necromancy RPG add-on for Minecraft Bedrock Edition.
- The user is a complete coding beginner working from Android. Development, coding, validation and packaging should be automated by the assistant wherever possible. In-game acceptance testing still requires the user to import and test on their device.
- The public GitHub repository `hero1230X/Gravebound` is the durable project source of truth.
- The established Master Development Brief and scope must be preserved. Do not silently remove, rename or replace established features or creatures.
- The initial playable undead roster target is reduced to 10 archetypes. This is a release-scope reduction, not deletion of the larger established roster. The exact final ten-member selection is not yet approved.
- Creature art direction is **C — maximum practical ambition**: pursue high-fantasy RPG creature quality within Bedrock's real technical and performance limits. Do not settle for vanilla reskins or generic placeholder models.

## Accepted undead naming and role changes

- **Bone Guard** replaces the working name **Skeletal Thrall**.
- **Acolyte of Death** replaces the working name **Crypt Guardian**.
- Acolyte of Death is a sideline / backline support unit. Its primary purpose is to buff other undead and provide defensive support to the player. It is not designed as a frontline damage dealer.

These name and role changes apply to the initial design going forward. Preserve the original names in this record so the change remains traceable.

## Accepted evolution architecture

- Evolution ranks are five stages: **Standard → Advanced → Elite → Champion → Legendary**.
- Species Tier is a separate, fixed species classification. It does not increase when an individual evolves.
- Tier determines species starting-stat foundations and contributes to natural potential, progression expectations and hierarchy. It is not a universal multiplier that makes every higher-tier creature better at every role.
- Champion requires a mandatory player decision through a special Grimoire option. The undead must not evolve into Champion until the player chooses one of its two Champion paths.
- The player must be able to inspect complete profiles for both Champion paths before choosing, including statistics, abilities, role, combat behaviour, strengths, weaknesses, visual identity and the resulting Legendary form.
- The chosen Champion doctrine is permanent and carries into the corresponding Legendary form.
- Each species has two Champion paths and therefore two possible Legendary branches in the current design.
- An undead may inherit up to two permanent Soul Mutations through specific soul-lineage combinations. Mutations remain separate from rank and doctrine and persist through all later evolutions.
- Rank evolution, Tier, Champion doctrine and Soul Mutations are separate but interconnected systems.
- Individual undead retain persistent identity and meaningful individual progression.
- Evolution must be species-specific. Archers evolve as archers, knights as knights, mages as mages, cavalry as cavalry, and so on. No generic shared evolution model or simple recolours.

## Approved design implications

- With two Champion branches, each species needs at least seven planned rank/path visual states: Standard, Advanced, Elite, Champion A, Champion B, Legendary A and Legendary B. Mutation combinations may add compatible visual variations; they do not replace the species identity.
- Champion path selection is a deliberate, informed and permanent player choice, not a random roll or automatic upgrade.
- A lower-tier undead must retain meaningful specialised and tactical value. Higher Tier must not make every lower-tier species obsolete.

## Open decisions — not yet approved

- Number and names of Undead Tiers; exact species-to-tier assignments beyond the confirmed example below.
- **Bone Guard is Tier I** (confirmed example).
- Exact stat formulas, XP thresholds, resource costs, rank requirements and balancing values.
- Exact Champion doctrine names and abilities for each species.
- Exact final ten-creature initial roster selection.
- Exact soul-lineage combinations that produce each mutation.
- Technical implementation details for storing and rendering individual evolution/mutation combinations.

## Change control

When the user changes an established decision:
1. Update this register.
2. Update the affected system specification.
3. Preserve the superseded choice in the history above or in a dated change entry.
4. Do not change source code until the revised design is sufficiently specified.

## Original progression terminology preserved for reconciliation

The recovered original brief also listed:
- Four visual ranks: Base, Elite, Champion, Legendary. The latest approved primary Evolution Rank sequence is Standard, Advanced, Elite, Champion, Legendary; Standard is the base summoned form. The newer five-rank sequence is authoritative for the active primary rank system.
- Three evolution stages: Awakened, Ascendant, Exalted.
- Three Legacies: Reaver Legacy (offensive), Bastion Legacy (defensive), Soulweaver Legacy (support).
- Five Instincts: Predator, Vengeful, Guardian, Keen-Sighted, Unbreakable.
- Four Legendary Temperaments: Resolute, Calculating, Vengeful, Zealous.
- Twelve Ascension Doctrines: Grave Ravager, Oathbreaker, Bastion Warden, Grave Sentinel, Veil Stalker, Riftblade, Soul Sniper, Bone Ballista, Grave Cantor, Soul Shepherd, Soul Harbinger, Plague Oracle.

These original systems are preserved. Their precise relationship to the newly approved five-rank Evolution sequence, the two Champion paths, and Soul Mutations must be designed explicitly before implementation. Do not silently discard, rename or merge them.


## Newly accepted project-wide visual quality standard

- The project adopts the [High-Fantasy Visual Quality Standard](HIGH_FANTASY_VISUAL_QUALITY_STANDARD.md) as a mandatory expansion of Direction C: premium dark-fantasy RPG creature-design ambition, deliberately translated into Minecraft Bedrock rather than reduced to generic block assemblies.
- Creature quality is judged by identity, silhouette, anatomy, proportions, integrated construction, texture/material craft, equipment, magic, animation and gameplay-distance readability—not by JSON validity or cube count alone.
- Champion and Legendary forms must be designed from a blank creature foundation with new anatomy and a new rig. They must not reuse the Standard Bone Guard body, skull, neck, ribcage, pelvis, limbs, proportions or rig. Earlier forms may provide ancestry references and visual motifs only, not construction templates.
- Major weapons and shields must be independently designed, correctly scaled, correctly oriented and physically fitted to the intended grip. Shield rear grips/handles must be positioned for the actual hand and intended centre of mass. A structurally valid but visually wrong attachment is rejected.
- Magic and animation are required parts of the creature's identity. Models must plan effect locators and animation needs early; runtime particles, emissive rendering and animation implementation must be separately validated.
- The Grave Bastion is the first proof case for this standard: a fully evolved defensive undead war-knight, not a skeleton in upgraded armour.



## Bone Guard Champion branch decisions — latest update

- The selected Champion branch pair is **Grave Bastion** (defensive) and **Dread Executioner** (offensive).
- **Grave Bastion is approved at the visual design-direction level.** It is a fully evolved, fully enclosed defensive undead war-knight with only Warding Teal eyes visible; a large mobile Great Bulwark Shield held by a centrally placed rear grip; and a substantial one-handed Bastion Maul. Its material hierarchy is dark obsidian/cold gunmetal, restrained pale-bone ornament and antique-metal trim, deep-violet cloth, with Warding Teal reserved for defensive magic.
- Grave Bastion's identity is a mobile frontline guardian using interception, warding, shield defence and heavy counterattacks—not an immobile wall. Heavy maul animation and visible defensive magical effects are required parts of its intended in-game presentation.
- This approval is for the **design direction**, not technical acceptance of a particular geometry file. No Champion model has yet been accepted as an in-game asset, integrated into the Resource Pack or tested in Minecraft. The previously failed Champion candidates remain rejected and are not baselines.
- **Dread Executioner is the next branch under design.** Its user-approved reference direction is a primal, scarred, antler-crowned armoured brute that preserves the Elite Grave Warden's antler ancestry while becoming a distinct blank-sheet Champion creature. Remove the shield. The Champion's latest user-approved equipment direction is one substantial two-handed halberd, held by both hands and carried forward of the torso. Its exact weapon-head profile, palette, abilities and final model remain in development and are not yet approved.
- Detailed branch status and constraints are recorded in [Bone Guard Champion Branches](BONE_GUARD_CHAMPION_BRANCHES.md).



## Dread Executioner reference direction — current development decision

- The supplied antler-crowned armoured warlord image is the visual reference for Dread Executioner. The intended identity is a primal, scarred, predatory brute, retaining the Elite Grave Warden's antler motif as ancestry while becoming a new Champion creature.
- The Dread Executioner is fully armoured with an enclosed elongated mask/helm and narrow visible eye apertures. Its anatomy and rig are designed independently; do not reuse the Standard Bone Guard, Elite Grave Warden or Grave Bastion body/rig.
- Its silhouette should be forward-driving and powerful, with thick limbs, layered dark armour, ribbed neck protection, deliberate asymmetry and long torn dark cloth elements.
- Remove the shield. The Champion's current weapon direction is a single two-handed halberd, held by both hands in a forward-facing ready guard. This supersedes the earlier paired-polearm exploration for Champion.
- The reference's red-orange energy is not yet an approved colour choice. Dread Executioner must have a distinct combat-magic identity separate from Grave Bastion's Warding Teal.
- This is an approved reference direction for design exploration, not approval of a finished model, final weapon design, abilities, animation, Resource Pack integration or Minecraft runtime.
- Detailed constraints are recorded in [Bone Guard Champion Branches](BONE_GUARD_CHAMPION_BRANCHES.md).


## Dread Executioner animal-mask clarification — 2026-12-13

- The user explicitly clarified that the enclosed face must resemble an animal, not simply be a closed helmet. This is a mandatory identity requirement.
- Current design exploration: a stag/cervid-predator head language with an elongated muzzle, distinct nasal bridge and nose, shaped brow, recessed narrow eye apertures, cheek/jaw anatomy and antlers integrated into the head silhouette. The exact animal influence and facial proportions remain open for concept review.
- The face is the evolved creature's own animalistic head identity; it must not look like a human soldier wearing a sealed greathelm, a generic flat faceplate, a beak-only mask or an exposed skeleton skull.
- This clarification does not approve a final model. The generated concept imagery is exploratory only; geometry, rig, texture, animation and Minecraft integration remain pending.


## Dread Executioner Champion / Legendary reference assignment — 2026-12-13

The user explicitly assigned the first uploaded antlered warlord reference image to the Dread Executioner **Champion** form, and the second assistant-generated, more heavily reinforced antlered concept image to the **Legendary** form. Preserve this rank mapping. The first image establishes the Champion's primal animal-headed, antlered armoured-brute identity; its shield and paired weapon arrangement are not retained. The Champion's latest weapon direction is one two-handed halberd. The second image remains the Legendary visual target for the more reinforced evolution; its weapon evolution must be reconsidered during Legendary equipment design. Both images are design references, not approved final model assets.


## Dread Executioner Champion equipment change — 2026-12-13

- The user replaced the previous paired-polearm weapon direction with a **single two-handed halberd** for the Dread Executioner Champion.
- The halberd must be long and imposing, held by both hands on one continuous haft, and carried diagonally in front of the torso in a forward-facing ready guard. The shaft must visibly pass through both hands; the broad axe blade, top spike and rear hook must be mechanically connected to the haft and face the verified forward direction.
- This supersedes the earlier paired-polearm direction for Champion only. Concepts 25–28 remain archived, unapproved candidates and are not overwritten.
- The Legendary reference image assignment remains unchanged, but its weapon evolution is open for reconciliation with the Champion's new halberd identity. Do not assume the old paired-polearm arrangement is still locked for Legendary.
- Concept 29 is a modelling candidate only. It is not user-approved, has not been imported into Blockbench on Android and has not been tested in Minecraft.


## Dread Executioner current modelling scope clarification — 2026-12-13

- The user explicitly stated that they like the existing Concept 29 creature design and instructed: **keep the design/body; fix the weapon only; do not rebuild from scratch.**
- This instruction supersedes the earlier Concept 29 failure-analysis recommendation to restart the current Champion body. For this task, preserve the current preferred creature body, head, antlers, armour, cloth, arm pose, hands, legs and rig exactly.
- The two-handed halberd remains the Champion's weapon direction. Concepts 29–33 remain historical, unaccepted or superseded weapon candidates; Concept 34 is the current unapproved weapon-only candidate.
- Current Concept 34 revisions may change the weapon assembly and weapon-specific locators/metadata only. Do not move or reshape hands/arms, and do not revise the creature body, unless the user explicitly changes the scope.
- The broader blank-sheet rule for new evolved creature designs remains in force; it does not authorize replacing a body the user has explicitly chosen to retain during a weapon-only correction.
- Concept 31 has not yet been imported/tested in Blockbench on the user's Android device or tested in Minecraft. It is not approved.


## Dread Executioner current weapon candidate — 2026-12-14

- The Champion weapon direction remains one two-handed halberd; the user's preferred Concept 29/30 creature/body is preserved and must not be rebuilt for this weapon-only task.
- Concepts 31–33 are rejected or superseded. Concept 34 is the current unapproved weapon-only candidate based on the Concept 30 body/texture source. Its halberd uses a full-length 0.74×0.72 ironwood haft, two original grip stations, a broad-bearded axe blade, continuous cutting edge, poll pick, socket, top spike and butt cap.
- All non-weapon/non-locator bones are exact object-equal to Concept 30 and the 512×512 texture is byte-identical. No arm/hand repositioning is included.
- Concept 34 is not approved or tested in Blockbench/Minecraft. User review remains required.
