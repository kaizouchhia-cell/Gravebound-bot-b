# Gravebound — Undead Tier Classification

**Status:** Core separation approved; tier count, names, thresholds and most assignments remain undecided.

## 1. Purpose

Tier is the inherent classification of an undead species. It is independent of an individual's Evolution Rank.

- **Tier** describes the species' natural foundation, starting-stat profile, potential and place in the undead hierarchy.
- **Evolution Rank** describes how far one individual of that species has developed.

Tier does not increase when the individual evolves.

Confirmed example: **Bone Guard = Tier I**.

## 2. Tier is species-defined

Each species definition must declare a fixed Tier and its own base-stat profile. An individual inherits its species Tier; the player does not level the Tier through ordinary evolution.

Tier data should influence:
- Starting health, damage, defence, movement and other species-relevant attributes.
- Natural potential and expected development range.
- Evolution scaling and the cost/effort expectations for that species.
- Ability complexity and capability budget.
- Legion hierarchy and strategic classification.

The exact number of tiers, their names, ranges and all assignments are open decisions. Do not invent or hard-code a tier ladder before it is approved.

## 3. No universal multiplier

Tier must not be implemented as a single percentage multiplier applied equally to every statistic.

Each species needs a distinct stat profile. A durable lower-tier guardian may have more defence than a higher-tier fragile archer. A higher-tier mage may have exceptional magical capability without becoming physically resilient.

Tier informs potential; it does not guarantee superiority in every role or encounter.

## 4. Tier and Evolution Rank interaction

An individual's effective progression is determined by its species profile and its current rank, with doctrine and mutations contributing independently.

Conceptual relationship:

`Individual combat profile = species base profile + rank growth + doctrine effects + mutation effects`

This is a design relationship, not a final numeric formula. The implementation must avoid double-counting effects and must define clear stacking rules.

Tier determines the species base profile and permitted potential envelope. Rank growth is species-specific. Champion doctrine redistributes or adds capabilities around a role. Mutations add their defined inherited effects.

## 5. Preserve lower-tier value

Higher Tier must not make lower-tier species obsolete. Lower-tier undead should retain meaningful value through role specialisation, squad synergy, availability, support utility, resource efficiency or other deliberately designed strengths.

For example, the Acolyte of Death's support role should remain tactically useful even when the player recruits higher-tier frontline units.

## 6. Grimoire display

The individual profile should display Species Tier separately from Evolution Rank. The player must be able to understand:
- What Tier the species belongs to.
- What its base strengths and weaknesses are.
- What its natural potential means.
- How its current rank has developed it.
- Which capabilities come from doctrine or mutations.

## 7. Open design work

Before implementation, define:
- Tier count and tier names.
- Classification principles and power hierarchy.
- Species-to-tier assignments for the approved initial roster.
- Base-stat templates by species.
- Tier-sensitive evolution growth and potential limits.
- Tier-related soul-resource costs, if any.
- Balance protections for lower-tier strategic relevance.
