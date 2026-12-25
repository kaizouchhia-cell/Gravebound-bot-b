# Bot-B lessons — Dread Bastion v1.0.47 cleave motion

## Corrections to prior diagnosis

- Do not claim the `rightItem` parent is missing: the cleaver and holder have a valid locator/parent chain.
- Do not add an extra hand bone: the gauntlet is already independent and contains palm/finger geometry; `rightItem` is a child locator.
- The cleaver's item-slot model binding is the supported attachment mechanism. A copied weapon skeleton is not needed.
- A source-space trajectory is not visual acceptance. Never claim Bedrock rendering or Android gameplay success based on Python geometry math.

## Motion principles learned

- The weapon's tip trajectory must be evaluated through all parent pivots, not just the wrist or the shoulder angle.
- Use a clear high/rear chamber, a substantial diagonal downstroke, a short post-impact follow-through, and smooth return to neutral.
- The arm must be driven across shoulder, upper arm, elbow, forearm and gauntlet. The body rig owns this motion exactly once; the attachable simply follows `rightItem`.
- Make sure the attack state's walking overlay does not animate the same arm channels.
- Keep AI hit timing, item swing duration, normalized `variable.attack_time`, and the impact pose aligned.
- Check blade/body separation and ground clearance during the entire relevant path.
- Sample the actual authored Molang expressions from JSON rather than trusting a duplicated pose table.

## v1.0.47 results

118/118 active-source validation checks, 23/23 regression tests, and 13/13 package checks passed. Kinematic samples: 12.190 units cutting-edge travel chamber-to-impact; 14.246 units crown-tip travel; 6.814 units downward crown motion; 10.956 units forward crown motion; 2.635 units follow-through; 8.015 units minimum floor clearance. The full weapon sample path returned to its exact rest endpoint.

The build is still an in-game test candidate. Android video and Bedrock content log remain necessary for visual acceptance.
