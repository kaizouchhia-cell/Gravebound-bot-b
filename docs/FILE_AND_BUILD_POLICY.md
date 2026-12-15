# Gravebound — File, Source and Build Policy

## 1. Principle

Keep editable source, design documentation, art assets, automation and distributable packages separate. GitHub is the durable project archive and source of truth.

## 2. Repository categories

| Location | Purpose |
|---|---|
| `Behavior_Pack/` | Editable gameplay source: scripts, entities, items, recipes, loot, functions and data-driven behaviour. |
| `Resource_Pack/` | Editable client assets: entity definitions, geometry, textures, animations, render controllers, particles, sounds and localization. |
| `docs/` | Master design, accepted decisions, system specifications, architecture, roster, testing, roadmap and changelog. |
| `scripts/` | Validation, build, packaging and maintenance automation. |
| `.github/workflows/` | Continuous integration and reproducible package workflows. |
| GitHub Actions artifacts | Temporary downloadable test-build ZIP archives. |
| GitHub Releases | Versioned public distribution assets such as the final `.mcaddon` and release notes. |

## 3. Source versus package

- Source files are the editable canonical project. Make changes to source, never by editing a previously packaged `.mcaddon`.
- A `.mcaddon` is a generated distribution package containing the required Behavior Pack and Resource Pack.
- A workflow artifact ZIP is normally a download wrapper around generated build output. It is not the source repository.
- Build outputs must be reproducible from a known commit and recorded workflow.
- Never describe a build as tested in Minecraft merely because CI packaged it successfully.

## 4. Naming and organisation

- Use clear, stable, descriptive filenames.
- Keep one authoritative specification per system and link it from [Project Index](PROJECT_INDEX.md).
- Keep implementation files organised by system and species. Avoid duplicate competing definitions.
- Use stable namespaced identifiers for entities, components, events and assets.
- Keep source assets at full working quality; let packaging workflows create compressed/distribution copies when appropriate.

## 5. Build and release policy

- CI validates source and creates test packages.
- Test packages should be clearly labelled with commit/build identity and should not be confused with a stable release.
- Release packages should be attached to a versioned GitHub Release after the required acceptance tests.
- Preserve prior release assets and changelogs; do not overwrite a release silently.
- Generated ZIPs and `.mcaddon` files should not be manually edited.
- Do not commit bulky generated archives to the source tree unless there is a deliberate archival reason. Prefer GitHub Actions artifacts for test builds and GitHub Releases for versioned public packages.

## 6. Session continuity

At the beginning of a new development session:
1. Read [Project Index](PROJECT_INDEX.md).
2. Read [Master Design](MASTER_DESIGN.md) and [Design Decisions](DESIGN_DECISIONS.md).
3. Read the system specification relevant to the current task.
4. Check [Roadmap](ROADMAP.md), recent commits and open pull requests.
5. Treat repository content as authoritative over incomplete chat recollection.
6. If a conflict exists, stop and ask the user rather than silently choosing one version.
