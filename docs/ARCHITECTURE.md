# Architecture

## Planned pack boundary
- Behavior Pack: authoritative gameplay logic, entities, items, recipes, loot and scripts.
- Resource Pack: client entity definitions, geometry, textures, animations, render controllers, particles, sounds and localization.

## Planned script domains
- `core/`: initialization, capability checks, event routing, persistence, migrations and diagnostics.
- `player/`: necromancer progression and player state.
- `souls/`: lineage, mutation, resonance and soul economy.
- `legion/`: undead identity, progression, squads, War Table and orders.
- `combat/`: spells, targeting, damage and encounter logic.
- `rituals/`: ritual progression and execution.
- `world/`: Graveworks, crypts, trials and encounters.
- `interface/`: Grimoire UI and mobile navigation.

## Engineering constraints
- Verify every API against the exact installed stable Script API declarations.
- Avoid unsupported or beta-only APIs in the stable release track.
- Use namespaced identifiers and central registries.
- Persist versioned data with migration handling and defensive validation.
- Keep expensive entity scans and per-tick work bounded.
- Make UI flows usable on touch screens.
- Keep gameplay logic independent from presentation wherever possible.
