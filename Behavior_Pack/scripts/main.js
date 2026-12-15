import { world } from "@minecraft/server";

// Foundation smoke test: confirms the behavior pack script loaded.
// This is diagnostic only; Gravebound gameplay systems are not implemented yet.
world.afterEvents.playerSpawn.subscribe((event) => {
  if (event.initialSpawn) {
    event.player.sendMessage("§5[Gravebound] §7Foundation loaded. Gameplay systems are coming in later builds.");
  }
});
