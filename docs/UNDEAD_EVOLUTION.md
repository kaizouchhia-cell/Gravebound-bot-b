# Gravebound — Undead Evolution System

**Status:** Design approved; implementation not started.

## 1. Purpose

Evolution represents the development of an individual undead. It changes the creature's capabilities, appearance, abilities and combat behaviour. It is not merely a stat multiplier.

## 2. Five evolutionary ranks

Progression is:

**Standard → Advanced → Elite → Champion → Legendary**

- **Standard:** base summoned form; establishes the species' core role and identity.
- **Advanced:** improved attributes, appearance, equipment/anatomy and combat capability.
- **Elite:** substantial species-specific evolution with stronger capabilities and more pronounced visual changes.
- **Champion:** major evolution that unlocks a permanent player-selected combat doctrine.
- **Legendary:** final evolution of the selected Champion branch, with powerful abilities and a distinctive final appearance.

Every rank must have meaningful visible changes. A new rank cannot be represented by a name change, particle effect or stat increase alone.

## 3. Mandatory Champion path selection

When an individual meets Champion evolution requirements:
1. It becomes Champion-eligible, but does not automatically evolve.
2. The Grimoire presents a special Champion Path selection option tied to that individual.
3. The player can inspect both complete path previews.
4. The player chooses one path.
5. Only after confirmation can Champion evolution proceed.
6. The chosen doctrine is saved permanently and determines the individual's Legendary branch.

There is no automatic, random or default doctrine selection. An eligible undead remains at its current rank until the player makes the choice.

### Required preview information

Both options must expose enough information for an informed decision:

- Full path identity, theme and battlefield role.
- Projected Champion and Legendary appearance/model preview.
- Full projected statistics and stat differences from the current individual.
- Signature ability, passive abilities and other unlocked abilities.
- Combat priorities, targeting preferences, positioning and behaviour changes.
- Strengths, weaknesses, limitations and synergies.
- Mutation compatibility and how inherited mutations will manifest.
- The final Legendary form resulting from that path.
- Any evolution costs and requirements.

Preview values must be derived from the actual species, Tier, current individual data and chosen path. Do not show generic placeholder statistics.

### Permanent branch inheritance

The selected Champion doctrine carries into Legendary. It cannot be silently replaced or reset during evolution. Legendary A and Legendary B are the final forms of their corresponding Champion branches.

## 4. Champion doctrine model

Each species has two distinct Champion doctrines in the current design. Doctrines must be species-appropriate and materially change the individual:
- Combat role and priorities.
- Signature and supporting abilities.
- Relevant attribute distribution.
- Tactical behaviour.
- Equipment, anatomy details, armour and visual effects.
- Legendary branch and final form.

Example concept only — **Bone Guard**:
- Bulwark: defensive protection and formation holding.
- Executioner: aggressive offence and dangerous-target elimination.

These are illustrative working concepts, not final locked ability kits.

## 5. Soul Mutations

Mutations are independent inherited traits, not ranks or doctrines.

- An individual can have zero, one or two permanent mutations.
- Mutation inheritance comes from specific Soul Lineage combinations, to be designed in the soul-system specification.
- Each mutation can contribute passive bonuses, combat effects and visual characteristics.
- Mutations persist across Standard, Advanced, Elite, Champion and Legendary.
- Mutations must integrate with each species' anatomy and materials. They must not overwrite the species identity or turn unrelated species into the same generic creature.
- Two mutations must coexist without duplicating, erasing or breaking one another's effects.

## 6. Individuality and persistence

Each undead is an individual, not an interchangeable entity template. Its persistent record must cover at least:
- Stable individual ID and species ID.
- Species Tier (resolved from species definition).
- Current rank and rank progression.
- Champion eligibility and whether the player has selected a path.
- Permanent Champion doctrine, once selected.
- Up to two mutation IDs and their lineage provenance.
- Relevant abilities, statistics, combat behaviour configuration and history.
- Data schema version for migration.

Identity, rank, doctrine, mutations and progression must survive world save/reload, chunk unload/reload, pack updates and supported entity restoration workflows. Do not promise death restoration unless that separate mechanic is implemented and tested.

Evolution must update the existing individual's state safely. It must not create duplicate undead, duplicate inventory/equipment, reset progression or lose the stable identity.

## 7. Species-specific evolution and visual states

Every species requires its own rank designs and animations. A generic model shared across species is prohibited.

With two Champion paths, the planned visual states per species are:
1. Standard.
2. Advanced.
3. Elite.
4. Champion Path A.
5. Champion Path B.
6. Legendary Path A.
7. Legendary Path B.

Mutation visuals are compatible modifications layered into species-specific art, not a substitute for these forms.

## 8. Progression and eligibility

Progression should recognise each species' role. For example, a support Acolyte of Death must earn meaningful progress through successful support and protection, not only damage dealt.

Candidate experience sources include combat participation, relevant kills, support actions, protection, survival and legion objectives. These sources and their weights remain to be balanced.

Evolution may require a combination of individual progression, species-specific achievement, soul-resource cost and Grimoire confirmation. Exact thresholds, costs and eligibility rules remain open design values.

## 9. Grimoire integration

The individual profile must display:
- Species, Tier, current rank and progression.
- Current attributes, abilities and combat role.
- Mutations and their effects.
- Champion selection status.
- Selected doctrine and Legendary destination, if chosen.
- Individual record and relevant achievements.

Champion-eligible individuals receive a dedicated selection flow. The player can compare both paths and inspect their Legendary outcomes before committing. The interface must be readable and navigable on Android touch screens.

## 10. Acceptance criteria

Do not mark this system implemented until tests verify:
- All five ranks and species-specific transitions.
- Champion evolution is blocked until player selection.
- Both path previews show correct individual-specific information.
- Choice is permanent and survives save/reload.
- Legendary form matches the selected Champion doctrine.
- Zero, one and two mutations persist through every rank.
- Mutation effects and visuals coexist correctly.
- Species-specific combat behaviour changes with rank and doctrine.
- Individual identity and progression survive supported reload/migration scenarios.
- Grimoire selection and inspection work on mobile.
- No duplicate entities, lost data or unintended progression resets occur.


## 11. Bone Guard Champion branch status

The selected Bone Guard Champion pair is Grave Bastion and Dread Executioner.

- **Grave Bastion:** approved visual design direction. Fully enclosed defensive undead war-knight; only Warding Teal eyes visible; large centrally gripped Great Bulwark Shield; substantial one-handed Bastion Maul; dark obsidian/cold gunmetal armour, restrained pale-bone and antique-metal ornament, deep-violet cloth; strong defensive magic and weighty weapon/guard animations.
- **Dread Executioner:** next branch in development. Its reference direction is a primal, scarred, antler-crowned armoured brute, preserving the Elite Grave Warden's antler ancestry but using wholly new anatomy and rig. The shield is removed; the working signature equipment is a matched pair of long-shafted bladed polearms, one in each hand (provisional shorthand: war-glaives). Exact weapon design, magic palette, abilities, combat values and Legendary form remain open.
- Approval of the Grave Bastion design direction does not mean its model geometry, animations, particles, Resource Pack integration or Minecraft runtime have been accepted or tested.

See [Bone Guard Champion Branches](BONE_GUARD_CHAMPION_BRANCHES.md) for the full branch brief and remaining design work.



## Dread Executioner visual reference progression — user-approved assignment

- **Champion:** use the user's first uploaded antlered warlord reference image as the primary visual basis. Preserve its animal-headed antlered brute identity, enclosed muzzle, layered dark armour and torn cloth. The Champion's current user-approved equipment direction is one substantial two-handed halberd, held with both hands on the same continuous haft and carried forward of the torso. The old shield and paired-polearm arrangements are not retained for Champion.
- **Legendary:** use the second assistant-generated, more heavily reinforced antlered concept image as the primary visual target. It represents the more advanced, more reinforced evolution beyond Champion. Its eventual equipment evolution remains to be reconciled; do not silently inherit the old paired-polearm arrangement.
- The Legendary must retain recognizable Dread Executioner lineage while evolving anatomy, armour massing, silhouette and detailing. It is not merely Champion with extra armour pieces.
- The two reference assignments are fixed: first image = Champion; second, more reinforced generated image = Legendary. Do not swap them.
- Both images are concept references only; neither assignment constitutes approval of finished geometry, texture, rig, animation or Minecraft integration.
- **Concept 29 is rejected** and cannot serve as the next model baseline. The next Champion must restart from blank anatomy and rig. See [Concept 29 Failure Analysis](MODEL_FAILURE_ANALYSIS_DREAD_EXECUTIONER_CONCEPT_29.md).
