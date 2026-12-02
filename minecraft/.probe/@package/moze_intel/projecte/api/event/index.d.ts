import { $Event, $ICancellableEvent } from "@package/net/neoforged/bus/api";
import { $ItemInfo } from "@package/moze_intel/projecte/api";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $UUID_, $UUID } from "@package/java/util";

declare module "@package/moze_intel/projecte/api/event" {
    export class $EMCRemapEvent extends $Event {
        constructor();
    }
    export class $PlayerAttemptCondenserSetEvent extends $Event implements $ICancellableEvent {
        getPlayer(): $Player;
        getReducedInfo(): $ItemInfo;
        getSourceInfo(): $ItemInfo;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $ItemInfo, arg2: $ItemInfo);
        get player(): $Player;
        get reducedInfo(): $ItemInfo;
        get sourceInfo(): $ItemInfo;
    }
    export class $PlayerKnowledgeChangeEvent extends $Event {
        getPlayerUUID(): $UUID;
        constructor(arg0: $Player);
        constructor(arg0: $UUID_);
        get playerUUID(): $UUID;
    }
    export class $PlayerAttemptLearnEvent extends $Event implements $ICancellableEvent {
        getPlayer(): $Player;
        getReducedInfo(): $ItemInfo;
        getSourceInfo(): $ItemInfo;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $ItemInfo, arg2: $ItemInfo);
        get player(): $Player;
        get reducedInfo(): $ItemInfo;
        get sourceInfo(): $ItemInfo;
    }
}
