# Gravebound — Recovered Original Scope & Name Registry

**Purpose:** Preserve exact names, counts and scope recovered from the original Gravebound Master Development Brief and prior project discussion. This is a registry, not a substitute for detailed mechanics specifications. Where only a name or category was preserved, no missing function or balance value is invented.

## 1. Platform and vision
- Minecraft Bedrock Edition 26.70+.
- Dark-fantasy necromancy RPG combining persistent undead progression, soul systems, army management, magic, rituals, structures, exploration and eventual Lichdom.
- Android/mobile-friendly controls, stable persistence, integrated systems and performance-conscious implementation.

## 2. Necromancer progression
Seven player ranks, in order: Initiate, Acolyte, Adept, Reaper, Archon, Lich Candidate, Lich.

## 3. Soul system

### Eight Soul Lineages
| Lineage | Associated form/name |
|---|---|
| Raw Soul | Hollow |
| Beast Soul | Feral |
| Warrior Soul | Warbound |
| Arcane Soul | Arcanist |
| Ancient Soul | Elder |
| Sovereign Soul | Sovereign |
| Void Soul | Umbral |
| Refined Soul | Transmuted |

### Eight Soul Mutations
Gravefire; Feral Blood; Cryptsteel; Voidglass; Sovereign Heart; Wraithsong; Soulweft; Hollow Crown.

### Four Soul Resonances
Feral Resonance; Bastion Resonance; Arcanist Resonance; Sovereign Resonance.

The new approved individual mutation limit is two permanent mutations per undead. Exact lineage-combination recipes and detailed mutation effects remain to be specified.

## 4. Original undead roster — 24 archetypes

### Standard Legion — 15
1. Skeletal Thrall — current approved name: **Bone Guard**
2. Bone Archer
3. Grave Knight
4. Wraith
5. Crypt Guardian — current approved name: **Acolyte of Death**
6. Death Knight
7. Soul Colossus
8. Dread Cavalier
9. Grave Lancer
10. Grave Arcanist
11. Soulweaver
12. Soul Reaver
13. Crypt Chariot
14. Plague Hierophant
15. Archlich

### Unique Ritual Summons — 2
16. Eclipse Abomination
17. Grave Seraph

### Boss-Class Entities — 3
18. Crypt King
19. Hollow King
20. Abyssal Colossus

### Hostile Undead — 4
21. Ashen Revenant
22. Crypt Stalker
23. Soul Devourer
24. Void Revenant

The initial release targets 10 archetypes. The exact ten have not yet been selected by the user. This does not delete or rename the remaining original roster. The two approved name changes above are the only current roster renames.

## 5. Individual undead progression — original systems and current evolution decision

The original brief records four visual ranks: **Base, Elite, Champion, Legendary**. The latest user-approved primary Evolution Rank sequence is **Standard → Advanced → Elite → Champion → Legendary**. This five-rank sequence is now authoritative for the primary individual Evolution Rank system; Standard is the base summoned form. The old four-rank shorthand is preserved here for history, not as a second active rank ladder.

The original brief also records three named evolution stages: **Awakened, Ascendant, Exalted**. Their relationship to the new five-rank sequence remains to be reconciled before implementation; do not silently delete or conflate them.

Other original individual progression systems:
- Three Legacies: **Reaver Legacy** (offensive), **Bastion Legacy** (defensive), **Soulweaver Legacy** (support).
- Five Instincts: **Predator, Vengeful, Guardian, Keen-Sighted, Unbreakable**.
- Four Legendary Temperaments: **Resolute, Calculating, Vengeful, Zealous**.
- Twelve Ascension Doctrines: Grave Ravager; Oathbreaker; Bastion Warden; Grave Sentinel; Veil Stalker; Riftblade; Soul Sniper; Bone Ballista; Grave Cantor; Soul Shepherd; Soul Harbinger; Plague Oracle.

The new approved evolution system also establishes:
- Species Tier is fixed and separate from an individual's Evolution Rank.
- Bone Guard is confirmed as Tier I.
- Champion path selection is mandatory and player-controlled through the Grimoire; no Champion evolution before selection.
- Each species has two Champion paths and two corresponding Legendary branches.
- Up to two permanent Soul Mutations persist through evolution.
- Individual identity and progression persist.
- Species-specific models, abilities and combat behaviour are required at every evolution form.

## 6. War Table and legion command
- War Table.
- Four squads: Squad I, Squad II, Squad III, Squad IV.
- Four formations: **Vanguard Wedge**, **Battle Line**, **Marching Column**, **Grave Circle**.
- Four squad doctrines: **Balanced Cohort**, **Ravaging Advance**, **Lasting Vigil**, **Relentless Pursuit**.
- Five manoeuvres: **Adaptive Formation**, **Grave Advance**, **Twin-Scythe Flank**, **Sepulchral Encirclement**, **Ordered Withdrawal**.
- Orders: **Follow, Guard, Assault**.
- Four generals (one associated with each squad in the established design).
- Twenty permanent legion slots plus four temporary slots.
- Hunting parties.

The named formations, doctrines, manoeuvres and orders must have meaningful tactical effects. Exact detailed rules and numerical tuning remain to be specified from the original brief.

## 7. Spells — nine
Veil Lance; Grave Chains; Bone Aegis; Wraith Step; Raise the Fallen; Soul Rend; Soul Nova; Phylactery Ward; Soulstorm.

Detailed costs, targeting, cooldowns and exact mechanics must be specified in the spell-system document; do not invent them from names alone.

## 8. Ritual progression — four tiers
1. Tier I — Foundational Binding
2. Tier II — Advanced Undead Forms
3. Tier III — Champion Rites
4. Tier IV — Sovereign Rituals

Ritual progression is an independent system. Its relationship to species Tier and Evolution Rank must be explicit; do not conflate these uses of the word Tier.

## 9. Functional Graveworks — five
Bone Shrine; Crypt Gate; Wraith Obelisk; Soul Well; Lich Sanctum.

All five are intended to be functional gameplay structures, not decorative-only builds. Exact recipes, interaction loops and mechanics require their own specification.

## 10. Trials and crypts
- Three-wave trials.
- Three crypt architectural orders: **Crown Ossuary**, **Veilbound Reliquary**, **Ashen Sepulchre**.
- Crypt exploration and hostile encounters are part of the established world gameplay.

## 11. Endgame
- Lichdom.
- Crown of the Undying.
- Phylactery.

These are established endgame pillars. Their exact unlock requirements, costs, mechanics and failure states must be recovered from the full design brief when available and specified before implementation.

## 12. Grimoire — nine interface families
The Grimoire; The Dossier; The War Table; The Soul Vault; The Ritual Chamber; The Arcanum; The Bone Forge; The Sepulchre; The Veil.

The Grimoire must integrate the individual undead profile and mandatory Champion path comparison/selection flow. All navigation must be mobile-friendly.

## 13. Implementation constraints
- Target Bedrock stable APIs; verify APIs against the selected stable Script API version.
- Keep Behavior Pack gameplay authority separate from Resource Pack presentation assets.
- Persist individual undead identity, progression and inherited traits with versioned data and migration handling.
- Use species-specific geometry, textures, animations, render controllers and effects.
- Bound expensive scans and per-tick work.
- Do not claim completion without automated validation and in-game acceptance testing.
- A CI-created ZIP or .mcaddon is a package, not editable source and not proof of in-game functionality.

## 14. Gaps to fill from the complete brief
This registry preserves the names and scope available from the original conversation record. It does not contain every original ability description, stat value, recipe, cost, spawn rule, structure interaction, boss mechanic, UI screen detail or technical implementation rule. Those details must be recovered from the original full brief or explicitly designed and approved; they must not be fabricated.
