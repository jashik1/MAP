import { $Direction_ } from "@package/net/minecraft/core";
import { $IMekanismHeatHandler, $HeatAPI$HeatTransfer, $IHeatHandler } from "@package/mekanism/api/heat";

declare module "@package/mekanism/common/capabilities/heat" {
    export class $ITileHeatHandler {
    }
    export interface $ITileHeatHandler extends $IMekanismHeatHandler {
        simulateEnvironment(): number;
        updateHeatCapacitors(side: $Direction_): void;
        incrementAdjacentTransfer(currentAdjacentTransfer: number, tempToTransfer: number, side: $Direction_): number;
        getAmbientTemperature(side: $Direction_): number;
        getAdjacent(side: $Direction_): $IHeatHandler;
        simulateAdjacent(): number;
        simulate(): $HeatAPI$HeatTransfer;
    }
}
