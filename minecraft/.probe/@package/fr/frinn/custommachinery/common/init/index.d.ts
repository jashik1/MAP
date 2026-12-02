import { $Level_ } from "@package/net/minecraft/world/level";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $ClientboundBlockEntityDataPacket } from "@package/net/minecraft/network/protocol/game";
import { $MachineComponentManager } from "@package/fr/frinn/custommachinery/common/component";
import { $UpgradeManager } from "@package/fr/frinn/custommachinery/common/upgrade";
import { $MachineTile } from "@package/fr/frinn/custommachinery/api/machine";
import { $Consumer_ } from "@package/java/util/function";
import { $HolderLookup$Provider, $BlockPos_ } from "@package/net/minecraft/core";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $ISyncableStuff, $ISyncable } from "@package/fr/frinn/custommachinery/api/network";
import { $CustomMachine, $MachineAppearance } from "@package/fr/frinn/custommachinery/common/machine";

declare module "@package/fr/frinn/custommachinery/common/init" {
    export class $CustomMachineTile extends $MachineTile implements $ISyncableStuff {
        getUpgradeManager(): $UpgradeManager;
        getStuffToSync(arg0: $Consumer_<$ISyncable<never, never>>): void;
        stopInteracting(arg0: $ServerPlayer): void;
        startInteracting(arg0: $ServerPlayer): void;
        static serverTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $CustomMachineTile): void;
        getAppearance(): $MachineAppearance;
        setId(arg0: $ResourceLocation_): void;
        getMachine(): $CustomMachine;
        loadAdditional(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        saveAdditional(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        getComponentManager(): $MachineComponentManager;
        static clientTick(arg0: $Level_, arg1: $BlockPos_, arg2: $BlockState_, arg3: $CustomMachineTile): void;
        getUpdatePacket(): $ClientboundBlockEntityDataPacket;
        static ATTACHMENTS_NBT_KEY: string;
        static DUMMY: $ResourceLocation;
        constructor(arg0: $BlockPos_, arg1: $BlockState_);
        get upgradeManager(): $UpgradeManager;
        get appearance(): $MachineAppearance;
        set id(value: $ResourceLocation_);
        get machine(): $CustomMachine;
        get componentManager(): $MachineComponentManager;
        get updatePacket(): $ClientboundBlockEntityDataPacket;
    }
}
