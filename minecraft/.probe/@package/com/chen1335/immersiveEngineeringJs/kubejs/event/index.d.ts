import { $Level_, $Level } from "@package/net/minecraft/world/level";
import { $TemplateMultiblock } from "@package/blusunrize/immersiveengineering/api/multiblocks";
import { $BlockPos, $BlockPos_, $Direction_, $Direction } from "@package/net/minecraft/core";
import { $ICancellableEvent } from "@package/net/neoforged/bus/api";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $IEEvent } from "@package/com/chen1335/immersiveEngineeringJs/api";

declare module "@package/com/chen1335/immersiveEngineeringJs/kubejs/event" {
    export class $CreateStructureEvent extends $IEEvent implements $ICancellableEvent {
        getSide(): $Direction;
        getWorld(): $Level;
        getMultiblock(): $TemplateMultiblock;
        getPos(): $BlockPos;
        getPlayer(): $Player;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(multiblock: $TemplateMultiblock, world: $Level_, pos: $BlockPos_, side: $Direction_, player: $Player);
        get side(): $Direction;
        get world(): $Level;
        get multiblock(): $TemplateMultiblock;
        get pos(): $BlockPos;
        get player(): $Player;
    }
}
