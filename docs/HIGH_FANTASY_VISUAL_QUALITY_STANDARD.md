# Gravebound — High-Fantasy Visual Quality Standard

**Status:** User-approved project-wide visual target.
**Applies to:** Every undead species, rank, Champion/Legendary branch, boss, weapon, armour set, magical effect, animation and creature presentation.
**Relationship:** This document expands the approved Direction C in [Creature Art Direction](CREATURE_ART_DIRECTION.md) and is mandatory alongside the [Model Production & Validation Protocol](MODEL_PRODUCTION_PROTOCOL.md).

## 1. Creative ambition

Gravebound must pursue the visual quality and design ambition associated with premium dark-fantasy action RPGs: memorable creature identities, commanding silhouettes, authored anatomy, elaborate but coherent equipment, rich materials, expressive animation and supernatural presence.

The target is a **high-fantasy dark-fantasy creature collection translated deliberately into Minecraft Bedrock**, not photorealistic imitation and not a set of ordinary Minecraft mobs with extra blocks attached. References to games such as Elden Ring describe the level of imagination, craft and atmosphere sought; they are not permission to copy their protected characters, artwork, names or signature designs.

Bedrock's actual geometry, texture, rendering, animation, particle and mobile-performance limits must be respected. Those limits define the translation challenge; they do not justify bland silhouettes, crude proportions, generic armour or placeholder weapons.

## 2. Design the creature, not a stack of cubes

Every creature must be conceived as one intentional design.

- Establish a distinct silhouette and visual hierarchy before adding small details.
- Design anatomy, mass, stance, joints, head, hands, feet and locomotion as a coherent whole.
- Armour must follow the anatomy and appear purpose-built for that creature. It must not look like unrelated rectangular plates pasted onto a generic body.
- Use layered construction, controlled tapering, stepped bevel effects, overlapping plates, shaped profiles, negative space, ornament and carefully authored texture to create sculptural depth within Bedrock's supported geometry.
- Avoid crude box heads, featureless rectangular torsos, thin placeholder limbs, random protrusions and noisy decoration.
- Details must reinforce form and identity. Remove detail that becomes visual clutter at normal gameplay distance.
- A model must remain recognisable from its silhouette before its texture, particles or labels are considered.

## 3. Evolution means becoming a different creature

The five-rank sequence remains **Standard → Advanced → Elite → Champion → Legendary**. Every rank needs a meaningful species-specific visual evolution, not only increased statistics, a recolour or added equipment.

Champion and Legendary forms have a stricter blank-sheet rule:

- Start with a new creature design, new anatomy and a new rig planned for that form.
- Do not reuse the Standard Bone Guard body, skull, neck, ribcage, pelvis, limb geometry, proportions or skeleton/rig as the base.
- Do not make a Champion or Legendary by covering the previous rank with more armour.
- Do not inherit geometry or a rig from a rejected candidate.
- Earlier ranks may inform ancestry through lore, motifs, heraldry, material echoes, fighting role or carefully chosen visual references. They are references, not construction templates.
- The new form must make sense as a complete creature before armour, weapons, runes or particles are added.

This does not erase species ancestry. It means the ancestry is expressed through a deliberate evolved identity rather than literal reuse of the old body.

## 4. Equipment is independently authored and physically fitted

Weapons and shields are major design assets, not accessories added at the end.

- Design each major weapon and shield independently before integrating it with the creature.
- Give every weapon a clear functional silhouette, deliberate proportions, recognisable construction, material treatment and role-specific ornament.
- A hammer/maul must read immediately as a hammer: a substantial head with distinct striking faces, a properly oriented head-to-haft relationship, a structurally credible socket, a continuous handle, a deliberate grip and a pommel where appropriate. The striking direction must be verified against the creature's actual forward axis.
- A shield must be designed from both front and rear. Its rear handgrip/handle must be placed where the hand is intended to hold it—normally around the grip position required by its centre of mass—not accidentally at a far edge. The actual hand must meet and visibly wrap or overlap the grip.
- A large Champion shield must have enough scale to read as a defining piece of equipment at gameplay distance; do not silently shrink it to make modelling or rendering easier.
- Check the complete equipment assembly from front, rear, both sides, top and three-quarter views. Isolated previews are useful but do not replace the assembled inspection.
- Reject equipment that is sideways, hidden, merged into the arm, floating, held at the wrong point, visually ambiguous or badly scaled even when its JSON hierarchy is valid.

## 5. Material and colour discipline

Every species and evolved form needs a deliberate material hierarchy.

- Use a limited, coherent set of dominant materials with clear roles: primary body/armour material, secondary metal or structural material, restrained trim, cloth, natural detail and magical illumination.
- Establish visual dominance. Accent colours must not compete equally with the primary material.
- Avoid muddy grey/brown/mustard combinations, random cyan panels, inconsistent metallic hues, excessive brass, and decorative colours without a clear purpose.
- Texture surfaces should communicate material: forged metal, worn edges, engraved channels, layered cloth, bone ornament, leather wrapping, stone or other species-appropriate substances.
- Use controlled highlights, weathering, edge definition, engraving and surface variation. Avoid flat colour blocks and noisy speckling that destroys form readability.
- Choose atlas resolution and texel density according to the creature's real detail needs and mobile budget; do not assume one texture size fits every asset.
- Magical colours must be intentional and consistent with the established Soul Lineage and creature-role identity. They must not recolour the entire creature indiscriminately.

For the Grave Bastion specifically, the established Warding Teal is reserved for defensive magic: enclosed eye slits, ward sigils, focused runes, magical cores and effects. It is not a general armour paint colour. Its core material identity is a dark, cohesive defensive war-knight palette with restrained bone and metal ornament and deep violet cloth.

## 6. Magic is part of the creature's identity

Powerful ranks must look and feel supernatural even when idle. Magical effects are not an optional afterthought.

- Plan effect attachment points/locators during rig and model design for eyes, chest/core, hands, weapons, shields, armour sigils and ground/aura effects as appropriate.
- Distinguish authored texture/geometry details from actual runtime emissive rendering, particles and animated effects. A painted bright pixel is not proof of a working emissive material.
- Design idle presence, movement traces, attack effects, defensive responses, signature abilities, damage responses and death effects as a coherent visual language.
- Champion magic should be clearly present and strongly integrated into combat, while remaining below the scale and spectacle of its eventual Legendary form.
- Legendary should escalate the same branch identity into a more extraordinary, distinctive expression—not merely increase particle counts.
- Effects must communicate gameplay state and ability purpose, remain legible in combat and be bounded for mobile performance.

## 7. Animation and physicality are required design work

A static model alone is not a finished creature.

Each creature needs motion that expresses its anatomy, weight, temperament and role. At minimum, plan and validate appropriate idle, locomotion, turn, attack, ability, guard/block, hit reaction and death behaviour. Add transitions, anticipation, impact, recovery, cloth movement, armour motion and equipment follow-through where appropriate.

For the Grave Bastion, the animation/effect plan must include a heavy, composed idle; weighty locomotion; shield raise and sustained guard; maul wind-up, strike and recovery; interception; defensive counter; ward/aura pulse; and its signature protective field. The shield and maul must remain correctly gripped, oriented and clear of the body throughout the full motion, not only at the rest pose.

## 8. Production sequence

Follow this order; do not jump directly to armour decoration:

1. **Identity brief:** role, lore, silhouette language, mass, anatomy, materials, magic and evolution context.
2. **Silhouette exploration:** multiple readable shape directions; select the strongest before detailed construction.
3. **Independent anatomy and rig:** build the creature from a blank design foundation where required; place meaningful joints and plan motion.
4. **Equipment studies:** independently design and inspect major weapons/shields, including their actual hand-grip mechanics and scale.
5. **Integrated armour:** design armour for that anatomy and equipment, not the other way around.
6. **Texture/material pass:** establish coherent material hierarchy, deliberate UV layout and gameplay-distance readability.
7. **Magic preparation:** create locators/attachment points and plan runtime effects.
8. **Animation blockout and refinement:** validate poses and full motion with equipment attached.
9. **Technical validation:** geometry, hierarchy, transforms, UVs, texture, render setup, effect and animation references.
10. **Visual acceptance:** inspect the exact candidate at close range and normal gameplay distance from all required views; compare against the art brief.
11. **Blockbench and Android review:** exact-file import and user-device check, followed by Minecraft runtime/performance test where applicable.

## 9. Acceptance gate — no lowering the bar

A creature or major equipment asset is not accepted merely because its JSON parses, its cube count is high, a custom renderer can display it, or it has been placed in a ZIP.

Acceptance requires all relevant items:

- [ ] The design brief and intended role are recognisable in the silhouette.
- [ ] Anatomy and proportions feel intentional and physically coherent.
- [ ] The creature is not a generic reused body with added plates.
- [ ] Champion/Legendary blank-sheet requirements are met.
- [ ] Armour integrates with anatomy and leaves no unexplained gaps or collisions.
- [ ] Weapons and shields are independently well-designed, correctly scaled, correctly oriented and visibly gripped at the intended points.
- [ ] Front, back, left, right, top and three-quarter views have been inspected.
- [ ] The real texture/UVs have been inspected at close and gameplay distances.
- [ ] Magical attachments and intended effect states are documented and correctly placed.
- [ ] Relevant animations have been inspected through their full motion ranges.
- [ ] Exact delivered candidate identity/hash is tied to its previews and validation report.
- [ ] Exact candidate has been opened in Blockbench; warnings and limitations are recorded.
- [ ] Android/Minecraft runtime and performance status is stated honestly.
- [ ] The user has approved the actual result.

If any major visual criterion fails, return to design or modelling. Do not disguise the failure as a technical pass, call a weak candidate final, or ask the user to accept it because the geometry is structurally valid.

## 10. Grave Bastion application

The Grave Bastion is the first proof of this raised standard.

Its Champion identity is a fully evolved defensive undead war-knight—not a skeleton wearing armour. It has an independent body and rig, a fully enclosed great-helm with only Warding Teal eyes visible, complete integrated armour, a purpose-built Great Bulwark Shield, a clearly recognisable forward-facing Bastion Maul, deep violet cloth, restrained bone/metal ornament and a strong defensive magical presence.

The rejected skeleton-derived and earlier failed Champion candidates are not approved baselines. The next accepted Grave Bastion must be built and judged against this standard from the blank design foundation.

