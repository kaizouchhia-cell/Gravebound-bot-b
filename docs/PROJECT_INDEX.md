# Gravebound — Project Index

This repository is the durable source of truth for Gravebound. Use this index at the start of every development session before changing design or code.

## Read first
1. [Master Design](MASTER_DESIGN.md) — project vision and complete scope registry.
2. [Recovered Original Scope & Name Registry](ORIGINAL_SCOPE_REGISTRY.md) — original names, counts and established systems.
3. [Design Decisions](DESIGN_DECISIONS.md) — accepted decisions and change-control history.
4. [Roadmap](ROADMAP.md) — implementation status and next milestones.
5. [Architecture](ARCHITECTURE.md) — pack boundaries and technical constraints.
6. [File and Build Policy](FILE_AND_BUILD_POLICY.md) — source, assets, documentation and packaged builds.

## System specifications
- [Undead Evolution](UNDEAD_EVOLUTION.md) — ranks, Champion path selection, Legendary branches, mutations and individuality.
- [Bone Guard Champion Branches](BONE_GUARD_CHAMPION_BRANCHES.md) — approved Grave Bastion design direction and Dread Executioner development brief.
- [Dread Executioner Champion Production](DREAD_EXECUTIONER_CHAMPION_PRODUCTION.md) — retained Champion creature design, weapon-only halberd correction, materials, magic, animation and acceptance requirements.
- [Undead Tier Classification](UNDEAD_TIERS.md) — independent species tiers, starting stats and natural potential.
- [Creature Art Direction](CREATURE_ART_DIRECTION.md) — high-fantasy modelling and animation quality bar.
- [High-Fantasy Visual Quality Standard](HIGH_FANTASY_VISUAL_QUALITY_STANDARD.md) — mandatory premium dark-fantasy visual ambition, blank-sheet evolved forms, independent equipment design, magic, animation and acceptance criteria.
- [3D Model Production & Validation Protocol](MODEL_PRODUCTION_PROTOCOL.md) — mandatory coordinate, rig, geometry, texture, preview, regression and acceptance workflow.
- [Attachable Equipment Grip and Kinematic QA](ATTACHABLE_EQUIPMENT_GRIP_QA.md) — mandatory BP/RP binding, palm/finger contact, hierarchy transforms, animation-layer, ground-clearance, GitHub Actions and editor/runtime acceptance checks.
- [Dread Executioner Concept 29 Failure Analysis](MODEL_FAILURE_ANALYSIS_DREAD_EXECUTIONER_CONCEPT_29.md) — exact weapon defects, root causes, preservation rule and weapon-only correction history.
- [Undead Roster](UNDEAD_ROSTER.md) — all 24 original archetypes, initial-release scope and approved name changes.

## Source and build locations
- `Behavior_Pack/` — authoritative gameplay and Script API source.
- `Resource_Pack/` — entity client definitions, geometry, textures, animations, render controllers, particles, sounds and localization.
- `assets/models/bone_guard/tier_i.geo.json` — approved Bone Guard Tier I in-game design geometry. The previous accepted working model is retained separately as an archival baseline at `assets/models/bone_guard/tier_i_original_working_baseline.geo.json`; it is not the active design.
- `scripts/` — validation and packaging automation.
- `.github/workflows/` — CI and reproducible build workflows.
- GitHub Actions artifacts / GitHub Releases — generated distributable ZIP and `.mcaddon` packages. These are build outputs, not editable source.

## Project record rules
- Record each approved decision in the decision register and relevant specification.
- Mark proposals as proposals; never present them as approved.
- Preserve superseded decisions and original names for traceability.
- Update the roadmap only when implementation status actually changes.
- Never claim a feature is implemented because its design document exists.
- At the start of a new session, read this index and the linked authoritative documents instead of relying on chat history.


- **Dread Executioner rank reference assignment:** first user-uploaded antlered warlord image = Champion; second assistant-generated, more reinforced antlered concept = Legendary visual reference. Champion's weapon direction is one two-handed halberd. The user explicitly likes the current Concept 29 creature design and instructed that only its weapon be fixed; do not restart or redesign the creature body for this task. Concepts 31–33 are rejected or superseded; Concept 34 is the current unapproved weapon-only review candidate, based on the retained body. The user's preferred creature design is unchanged. See [Bone Guard Champion Branches](BONE_GUARD_CHAMPION_BRANCHES.md) and [Dread Executioner Champion Production](DREAD_EXECUTIONER_CHAMPION_PRODUCTION.md).


- **Concept 32 independent audit (2026-12-14): FAILED visual review; not approved.** The ZIP and JSON hashes match the documented values and ZIP integrity/JSON parsing pass, but the supplied custom review render visibly shows a bulky rectangular head that reads closer to a blocky hammer than a clearly profiled halberd axe; the haft runs diagonally across and obscures the torso; and the included grip-alignment diagnostic is blank (only its caption is rendered), so it does not prove hand contact. The shaft-centreline/palm-centre check is mathematical only, not proof that the palms visibly wrap the haft in Blockbench. No Blockbench or Minecraft validation has occurred. Do not describe Concept 32 as a successful weapon fix. Preserve it as an audit-failed candidate and repair from it or Concept 30 without touching the approved body. See the production brief and failure analysis.


- **Concept 34 weapon-only candidate (2026-12-14):** improved broad-bearded halberd head, narrower wood haft and deeper two-hand palm seating. It preserves the Concept 30 creature/body and exact texture. It remains unapproved pending Blockbench Android inspection; see the Dread Executioner production brief and failure analysis.


- **Concept 34 second audit (2026-12-14): NOT ACCEPTED.** Geometry/ZIP structural checks and Bedrock format-level plausibility pass, but the visual blade/pose/grip fail. The geometry identifier is stale (`v33` inside a Concept 34 package), and the ZIP lacks entity integration and animation files. Blockbench Android and Minecraft runtime tests were not performed. See the Dread Executioner production brief and model failure analysis.


- **Dread Executioner weapon repair status (2026-12-14):** Concept 34 is rejected; Concepts 35/36 are local experiments only and are not project assets. Root cause of repeated failure is recorded: the authoritative Champion source was not versioned in GitHub, preview-only custom renders were treated as editor evidence, grip checks relied on centreline/AABB proxies, and no full Bedrock integration/runtime test existed. Stop preview-only iteration. The next valid pass requires the frozen source in GitHub and actual Blockbench inspection before Minecraft integration/testing. See the Dread Executioner production brief, failure analysis and model production protocol.


- **Dread Executioner frozen source recovered (2026-12-14):** the exact Concept 30 Bedrock geometry and matching 512×512 texture were recovered from the original Concept 30 package, byte-compared, and archived in the persistent Library at `/Gravebound/Dread Executioner/Concept30 Frozen Creature Source.zip`. Geometry SHA-256: `de4c5c21d8dc2bbe6eda68f00ca724d9de74ea13a42870e6c510368ad4337af5`; texture SHA-256: `da1895d0a7f3072427ab49e5348103792296cd00392c6ce4fa50e9b606d1d9e4`; original package SHA-256: `0d0547281e1a8602e50e4d2fa2cac8bbbc1b709805756bf9e4ea3e883be12fc2`. This is a Bedrock geometry export, not a native `.bbmodel` project. Concepts 34–36 remain unapproved local experiments; no new weapon fix is claimed.
