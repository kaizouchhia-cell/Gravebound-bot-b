# Testing Strategy

## Automated checks
- Parse every JSON file.
- Syntax-check every JavaScript module.
- Validate required identifiers and cross-pack references as registries are added.
- Check required pack manifests and dependency declarations before packaging.
- Produce a build artifact only when both pack manifests are present.

## Android in-game checks
- Import behavior and resource packs.
- Create a disposable test world and enable the packs.
- Verify world loads without content-log errors.
- Test each feature's normal, edge and failure cases.
- Exit and re-enter the world to verify persistence.
- Test touch controls, screen scaling and UI navigation.
- Re-test existing systems after integration changes.

## Release gate
No feature is declared complete without a reproducible test record and user-confirmed in-game result.
