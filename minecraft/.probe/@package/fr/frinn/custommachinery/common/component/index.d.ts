import { $Level } from "@package/net/minecraft/world/level";
import { $Consumer_, $Supplier } from "@package/java/util/function";
import { $HolderLookup$Provider, $Direction } from "@package/net/minecraft/core";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $ITickableComponent, $IMachineComponentManager, $MachineComponentType, $ISideConfigComponent, $IMachineComponent, $IDumpComponent, $ISerializableComponent, $IComparatorInputComponent, $MachineComponentType_, $IMachineComponentTemplate } from "@package/fr/frinn/custommachinery/api/component";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $ISyncableStuff, $ISyncable } from "@package/fr/frinn/custommachinery/api/network";
import { $IComponentHandler } from "@package/fr/frinn/custommachinery/api/component/handler";
import { $UpgradeableComponentValue } from "@package/fr/frinn/custommachinery/common/upgrade";
import { $List, $Map, $List_, $Collection } from "@package/java/util";
import { $CustomMachineTile } from "@package/fr/frinn/custommachinery/common/init";

declare module "@package/fr/frinn/custommachinery/common/component" {
    export class $MachineComponentManager implements $IMachineComponentManager {
        hasComponent(arg0: $MachineComponentType_<never>): boolean;
        getConfigComponents(): $Collection<$ISideConfigComponent>;
        getDumpComponents(): $List<$IDumpComponent>;
        getStuffToSync(arg0: $Consumer_<$ISyncable<never, never>>): void;
        getComparatorInputComponents(): $List<$IComparatorInputComponent>;
        getUpgradeableComponentValue(arg0: $MachineComponentType_<never>, arg1: string, arg2: string): ($UpgradeableComponentValue) | undefined;
        getConfigComponentById(arg0: string): ($ISideConfigComponent) | undefined;
        addUpgradeableComponentValue(arg0: $IMachineComponent, arg1: string, arg2: number, arg3: number, arg4: number, arg5: $Consumer_<number>): $Supplier<number>;
        getLevel(): $Level;
        getTile(): $CustomMachineTile;
        serverTick(): void;
        getSyncableComponents(): $List<$ISyncableStuff>;
        getSerializableComponents(): $List<$ISerializableComponent>;
        getTickableComponents(): $List<$ITickableComponent>;
        markDirty(): void;
        getComponent<T extends $IMachineComponent>(arg0: $MachineComponentType_<T>): (T) | undefined;
        getComponentHandler<T extends $IMachineComponent>(arg0: $MachineComponentType_<T>): ($IComponentHandler<T>) | undefined;
        clientTick(): void;
        getComponents(): $Map<$MachineComponentType<never>, $IMachineComponent>;
        facing(): $Direction;
        getServer(): $MinecraftServer;
        deserializeNBT(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        constructor(arg0: $List_<$IMachineComponentTemplate<$IMachineComponent>>, arg1: $CustomMachineTile);
        get configComponents(): $Collection<$ISideConfigComponent>;
        get dumpComponents(): $List<$IDumpComponent>;
        get comparatorInputComponents(): $List<$IComparatorInputComponent>;
        get level(): $Level;
        get tile(): $CustomMachineTile;
        get syncableComponents(): $List<$ISyncableStuff>;
        get serializableComponents(): $List<$ISerializableComponent>;
        get tickableComponents(): $List<$ITickableComponent>;
        get components(): $Map<$MachineComponentType<never>, $IMachineComponent>;
        get server(): $MinecraftServer;
    }
}
