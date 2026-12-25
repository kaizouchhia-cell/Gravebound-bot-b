# Bot-B lesson transfer — Dread Bastion v1.0.45 cleaver replacement

## Do not repeat the old failure pattern

- Do not treat source-space checks as proof of the Bedrock renderer or Android behavior.
- Do not adjust calibrated hand pivots from screenshots alone; inspect the complete bone hierarchy and the actual attachable binding method first.
- A copied-skeleton attachable can be valid. Do not falsely diagnose a missing parent bone without checking the complete bone list.
- Prefer item-slot model binding for a weapon intended to follow the holder's hand when the target rig supports it: `q.item_slot_to_bone_name(context.item_slot)`.
- A bound weapon should have local geometry around the hand anchor, not copied entity-world coordinates.
- The entity body rig should own arm/hand movement. Do not duplicate the same arm animation inside a weapon attachable.
- Test the whole blade trajectory and grip envelope, not one wrist angle or one AABB overlap.
- Keep visual attack timing, AI attack timing, item swing duration and hit delay explicitly synchronized, and validate the actual raw `variable.attack_time` convention against vanilla examples.

## v1.0.45 candidate result

The former Imperial Verdict mace was retired and replaced by the Sovereign Cleaver: new mesh, texture, item ID, attachable and diagonal cleave animation. The cleaver uses a slot-bound root and the entity's right-hand locator. Source QA passed 81/81 checks and 14/14 regression tests, including the executable shield-handler tests.

This remains a source/package candidate. Only a real Bedrock/Android test can accept visible grip, attachment, motion and shield response.
