import { $INBTSerializable } from "@package/net/neoforged/neoforge/common/util";
import { $HolderLookup$Provider } from "@package/net/minecraft/core";
import { $MCDataOutput, $MCDataInput } from "@package/codechicken/lib/data";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $IMCDataSerializable, $IValueHashable } from "@package/com/brandon3055/brandonscore/lib";
import { $IEnergyStorage } from "@package/net/neoforged/neoforge/energy";
import { $Object, $Runnable_, $Runnable } from "@package/java/lang";
import { $BlockEntity } from "@package/net/minecraft/world/level/block/entity";

declare module "@package/com/brandon3055/brandonscore/api/power" {
    export class $OPStorage implements $INBTSerializable<$CompoundTag>, $IValueHashable<$OPStorage$ComparableValue>, $IMCDataSerializable, $IOPStorage {
        setMaxTransfer(arg0: number): $OPStorage;
        setIOTracker(arg0: $IOTracker | null): void;
        setChangeListener(arg0: $Runnable_): $OPStorage;
        getOPStored(): number;
        getMaxOPStored(): number;
        setIOMode(arg0: boolean, arg1: boolean): $OPStorage;
        setIOMode(arg0: boolean): $OPStorage;
        modifyEnergyStored(arg0: number): number;
        getIOInfo(): $IOInfo;
        receiveOP(arg0: number, arg1: boolean): number;
        extractOP(arg0: number, arg1: boolean): number;
        markDirty(): void;
        setCapacity(arg0: number): $OPStorage;
        canExtract(): boolean;
        canReceive(): boolean;
        getValueHash(): $OPStorage$ComparableValue;
        setReceiveOnly(): $OPStorage;
        setExtractOnly(): $OPStorage;
        deSerializeMCD(arg0: $MCDataInput): void;
        serializeMCD(arg0: $MCDataOutput): void;
        checkValueHash(arg0: $Object): boolean;
        setMaxReceive(arg0: number): $OPStorage;
        maxExtract(): number;
        maxReceive(): number;
        deserializeNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        setMaxExtract(arg0: number): $OPStorage;
        receiveEnergy(arg0: number, arg1: boolean): number;
        getEnergyStored(): number;
        getMaxEnergyStored(): number;
        extractEnergy(arg0: number, arg1: boolean): number;
        constructor(arg0: number);
        constructor(arg0: $BlockEntity, arg1: number);
        constructor(arg0: number, arg1: number);
        constructor(arg0: $BlockEntity, arg1: number, arg2: number, arg3: number);
        constructor(arg0: number, arg1: number, arg2: number);
        constructor(arg0: $BlockEntity, arg1: number, arg2: number);
        set maxTransfer(value: number);
        set IOTracker(value: $IOTracker | null);
        set changeListener(value: $Runnable_);
        get OPStored(): number;
        get maxOPStored(): number;
        get IOInfo(): $IOInfo;
        set capacity(value: number);
        get valueHash(): $OPStorage$ComparableValue;
        get energyStored(): number;
        get maxEnergyStored(): number;
    }
    export class $IOTracker implements $IOInfo, $Runnable {
        static averageLongArray(arg0: number[], arg1: number): number;
        energyExtracted(arg0: number): void;
        currentOutput(): number;
        run(): void;
        energyModified(arg0: number): void;
        currentInput(): number;
        syncClientValues(arg0: number, arg1: number): void;
        energyInserted(arg0: number): void;
        constructor(arg0: number);
        constructor();
    }
    export class $IOPStorage {
    }
    export interface $IOPStorage extends $IEnergyStorage {
        getOPStored(): number;
        getMaxOPStored(): number;
        modifyEnergyStored(arg0: number): number;
        getIOInfo(): $IOInfo;
        receiveOP(arg0: number, arg1: boolean): number;
        extractOP(arg0: number, arg1: boolean): number;
        canExtract(): boolean;
        canReceive(): boolean;
        receiveEnergy(arg0: number, arg1: boolean): number;
        getEnergyStored(): number;
        getMaxEnergyStored(): number;
        extractEnergy(arg0: number, arg1: boolean): number;
        maxExtract(): number;
        maxReceive(): number;
        get OPStored(): number;
        get maxOPStored(): number;
        get IOInfo(): $IOInfo;
        get energyStored(): number;
        get maxEnergyStored(): number;
    }
    export class $IOInfo {
    }
    export interface $IOInfo {
        currentOutput(): number;
        currentInput(): number;
    }
    export class $OPStorage$ComparableValue {
    }
}
