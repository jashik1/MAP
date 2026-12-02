import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $List } from "@package/java/util";

declare module "@package/dev/corgitaco/ohthetreesyoullgrow/world/level/chunk" {
    export class $RandomTickScheduler {
    }
    export interface $RandomTickScheduler {
        ohthetreesyoullgrow$scheduleRandomTick(arg0: $BlockPos_): void;
        ohthetreesyoullgrow$getScheduledRandomTicks(): $List<$BlockPos>;
    }
}
