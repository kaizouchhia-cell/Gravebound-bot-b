# Gravebound — Master Design

## Vision
A comprehensive dark-fantasy necromancy RPG add-on for Minecraft Bedrock Edition. The project must be integrated, persistent, stable, performant and usable on Android/mobile controls.

## Non-negotiable design rules
1. Preserve the established creature roster, names and archetypes. Do not invent replacements or silently remove features.
2. Individual undead must retain persistent identity and progression.
3. Systems must integrate through documented shared identifiers and APIs.
4. Do not label a feature complete until its gameplay, persistence, UI and tests are implemented.
5. Prefer stable Script APIs; experimental APIs require explicit design approval and clear world-experiment requirements.
6. No generic placeholder creature models in a claimed release.
7. Protect player/world data and provide migration and backup strategies.
8. The repository is the durable source of truth. Record approved decisions and specifications in version-controlled documents; do not rely on chat history alone.

## Established scope registry

### Necromancer and soul systems
- Seven Necromancer ranks: Initiate, Acolyte, Adept, Reaper, Archon, Lich Candidate, Lich.
- Eight Soul Lineages: Raw/Hollow, Beast/Feral, Warrior/Warbound, Arcane/Arcanist, Ancient/Elder, Sovereign/Sovereign, Void/Umbral, Refined/Transmuted.
- Eight mutations: Gravefire, Feral Blood, Cryptsteel, Voidglass, Sovereign Heart, Wraithsong, Soulweft, Hollow Crown.
- Four Soul Resonances: Feral, Bastion, Arcanist, Sovereign.

### Undead roster and progression
- Original 24-archetype roster is preserved. Initial release target is 10; exact membership is not yet approved. See [Undead Roster](UNDEAD_ROSTER.md).
- Persistent individual identity.
- Current approved five-rank Evolution sequence: Standard → Advanced → Elite → Champion → Legendary.
- Fixed species Tier is separate from individual Evolution Rank. Bone Guard is confirmed as Tier I.
- Two permanent Champion doctrine paths per species, selected by the player through a mandatory Grimoire decision before Champion evolution. The Bone Guard pair is Grave Bastion (approved visual design direction) and Dread Executioner (in development).
- Two corresponding Legendary branches per species.
- Up to two permanent inherited Soul Mutations per individual.
- Original additional progression systems remain preserved: Awakened/Ascendant/Exalted evolution stages; Reaver/Bastion/Soulweaver Legacies; five Instincts; four Legendary Temperaments; twelve Ascension Doctrines. Their integration with the new rank/doctrine architecture must be specified without deleting or conflating them.

### Legion command
- War Table; four squads and four generals.
- Formations: Vanguard Wedge, Battle Line, Marching Column, Grave Circle.
- Squad doctrines: Balanced Cohort, Ravaging Advance, Lasting Vigil, Relentless Pursuit.
- Manoeuvres: Adaptive Formation, Grave Advance, Twin-Scythe Flank, Sepulchral Encirclement, Ordered Withdrawal.
- Orders: Follow, Guard, Assault.
- Twenty permanent legion slots plus four temporary slots; hunting parties.

### Magic and rituals
- Nine spells: Veil Lance, Grave Chains, Bone Aegis, Wraith Step, Raise the Fallen, Soul Rend, Soul Nova, Phylactery Ward, Soulstorm.
- Four ritual tiers: Foundational Binding, Advanced Undead Forms, Champion Rites, Sovereign Rituals.

### World and structures
- Five functional Graveworks: Bone Shrine, Crypt Gate, Wraith Obelisk, Soul Well, Lich Sanctum.
- Three-wave trials.
- Three crypt architectural orders: Crown Ossuary, Veilbound Reliquary, Ashen Sepulchre.
- Hostile encounters and exploration systems.

### Endgame
- Lichdom.
- Crown of the Undying.
- Phylactery.

### Interface
- Nine Grimoire interface families: The Grimoire, The Dossier, The War Table, The Soul Vault, The Ritual Chamber, The Arcanum, The Bone Forge, The Sepulchre, The Veil.
- Mobile-friendly navigation and controls, including individual undead profiles and mandatory Champion path previews.

## Current approved creature decisions
- Skeletal Thrall is renamed **Bone Guard**.
- Crypt Guardian is renamed **Acolyte of Death**. It is a sideline/backline support unit focused on buffing other undead and defensively supporting the player.
- Bone Guard is confirmed as an example of a **Tier I** species.
- Creature art direction is **maximum practical high-fantasy ambition** within Bedrock's technical and mobile performance limits. No vanilla reskins, generic placeholder bodies or pasted-on armour.
- Initial release roster target: 10. This does not delete the remaining original roster.

## Detail authority
The user's original Gravebound Master Development Brief remains the source of truth for exact mechanics, behaviours, costs, progression values, creature identities and detailed requirements, except where a later user-approved decision is recorded in [Design Decisions](DESIGN_DECISIONS.md) and its relevant system specification.

## Specification index
Start with [Project Index](PROJECT_INDEX.md). Key specifications:
- [Recovered Original Scope & Name Registry](ORIGINAL_SCOPE_REGISTRY.md)
- [Design Decisions](DESIGN_DECISIONS.md)
- [Undead Evolution](UNDEAD_EVOLUTION.md)
- [Undead Tier Classification](UNDEAD_TIERS.md)
- [Creature Art Direction](CREATURE_ART_DIRECTION.md)
- [Undead Roster](UNDEAD_ROSTER.md)
- [File and Build Policy](FILE_AND_BUILD_POLICY.md)

Do not treat a design document as evidence that its feature has been implemented. Implementation status is tracked separately in [Roadmap](ROADMAP.md).
