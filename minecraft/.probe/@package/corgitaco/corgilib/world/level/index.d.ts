import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $List } from "@package/java/util";

declare module "@package/corgitaco/corgilib/world/level" {
    export class $RandomTickScheduler {
    }
    export interface $RandomTickScheduler {
        corgilib$getScheduledRandomTicks(): $List<$BlockPos>;
        corgilib$scheduleRandomTick(arg0: $BlockPos_): void;
    }
}
