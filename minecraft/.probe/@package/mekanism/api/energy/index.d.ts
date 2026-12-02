import { $INBTSerializable } from "@package/net/neoforged/neoforge/common/util";
import { $HolderLookup$Provider, $Direction_, $Direction } from "@package/net/minecraft/core";
import { $CompoundTag } from "@package/net/minecraft/nbt";
import { $List } from "@package/java/util";
import { $IContentsListener, $AutomationType_, $Action_ } from "@package/mekanism/api";

declare module "@package/mekanism/api/energy" {
    export class $IStrictEnergyHandler {
    }
    export interface $IStrictEnergyHandler {
        getEnergy(arg0: number): number;
        setEnergy(arg0: number, arg1: number): void;
        getNeededEnergy(arg0: number): number;
        getMaxEnergy(arg0: number): number;
        insertEnergy(arg0: number, arg1: number, arg2: $Action_): number;
        insertEnergy(arg0: number, arg1: $Action_): number;
        extractEnergy(arg0: number, arg1: $Action_): number;
        extractEnergy(arg0: number, arg1: number, arg2: $Action_): number;
        getEnergyContainerCount(): number;
        get energyContainerCount(): number;
    }
    export class $IMekanismStrictEnergyHandler {
    }
    export interface $IMekanismStrictEnergyHandler extends $ISidedStrictEnergyHandler, $IContentsListener {
        getEnergy(arg0: number, arg1: $Direction_): number;
        setEnergy(arg0: number, arg1: number, arg2: $Direction_): void;
        getEnergyContainers(arg0: $Direction_): $List<$IEnergyContainer>;
        getNeededEnergy(arg0: number, arg1: $Direction_): number;
        getEnergyContainer(arg0: number, arg1: $Direction_): $IEnergyContainer;
        canHandleEnergy(): boolean;
        getMaxEnergy(arg0: number, arg1: $Direction_): number;
        insertEnergy(arg0: number, arg1: $Direction_, arg2: $Action_): number;
        insertEnergy(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): number;
        extractEnergy(arg0: number, arg1: $Direction_, arg2: $Action_): number;
        extractEnergy(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): number;
        getEnergyContainerCount(arg0: $Direction_): number;
    }
    export class $ISidedStrictEnergyHandler {
    }
    export interface $ISidedStrictEnergyHandler extends $IStrictEnergyHandler {
        getEnergy(arg0: number): number;
        getEnergy(arg0: number, arg1: $Direction_): number;
        setEnergy(arg0: number, arg1: number, arg2: $Direction_): void;
        setEnergy(arg0: number, arg1: number): void;
        getNeededEnergy(arg0: number, arg1: $Direction_): number;
        getNeededEnergy(arg0: number): number;
        getMaxEnergy(arg0: number, arg1: $Direction_): number;
        getMaxEnergy(arg0: number): number;
        insertEnergy(arg0: number, arg1: $Direction_, arg2: $Action_): number;
        insertEnergy(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): number;
        insertEnergy(arg0: number, arg1: number, arg2: $Action_): number;
        extractEnergy(arg0: number, arg1: number, arg2: $Action_): number;
        extractEnergy(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): number;
        extractEnergy(arg0: number, arg1: $Direction_, arg2: $Action_): number;
        getEnergySideFor(): $Direction;
        getEnergyContainerCount(): number;
        getEnergyContainerCount(arg0: $Direction_): number;
        get energySideFor(): $Direction;
    }
    export class $IEnergyContainer {
    }
    export interface $IEnergyContainer extends $INBTSerializable<$CompoundTag>, $IContentsListener {
        setEmpty(): void;
        extract(arg0: number, arg1: $Action_, arg2: $AutomationType_): number;
        insert(arg0: number, arg1: $Action_, arg2: $AutomationType_): number;
        isEmpty(): boolean;
        getNeeded(): number;
        getEnergy(): number;
        setEnergy(arg0: number): void;
        getMaxEnergy(): number;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        get needed(): number;
        get maxEnergy(): number;
    }
}
