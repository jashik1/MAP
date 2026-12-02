import { $IntList } from "@package/it/unimi/dsi/fastutil/ints";
import { $LongList } from "@package/it/unimi/dsi/fastutil/longs";
import { $ItemStack } from "@package/net/minecraft/world/item";
import { $Logger } from "@package/org/slf4j";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $IFluxProvider, $IFluxDevice } from "@package/sonar/fluxnetworks/api/device";
import { $FluxDeviceConfigComponent_ } from "@package/sonar/fluxnetworks/common/data";
import { $AccessLevel, $SecurityLevel_, $NetworkMember, $SecurityLevel } from "@package/sonar/fluxnetworks/api/network";
import { $Player, $Inventory } from "@package/net/minecraft/world/entity/player";
import { $UUID, $List, $Set, $UUID_, $Collection } from "@package/java/util";
import { $TileFluxDevice } from "@package/sonar/fluxnetworks/common/device";
import { $GlobalPos_, $NonNullList } from "@package/net/minecraft/core";
import { $FriendlyByteBuf } from "@package/net/minecraft/network";
import { $DataSlot, $Slot, $ContainerSynchronizer, $MenuType, $ContainerListener, $AbstractContainerMenu } from "@package/net/minecraft/world/inventory";

declare module "@package/sonar/fluxnetworks/common/connection" {
    export class $FluxMenu extends $AbstractContainerMenu {
        quickcraftSlots: $Set<$Slot>;
        dataSlots: $List<$DataSlot>;
        remoteCarried: $ItemStack;
        static QUICKCRAFT_HEADER_START: number;
        remoteSlots: $NonNullList<$ItemStack>;
        static QUICKCRAFT_HEADER_CONTINUE: number;
        static QUICKCRAFT_TYPE_CLONE: number;
        containerId: number;
        static QUICKCRAFT_TYPE_CHARITABLE: number;
        mProvider: $IFluxProvider;
        carried: $ItemStack;
        stateId: number;
        lastSlots: $NonNullList<$ItemStack>;
        static QUICKCRAFT_TYPE_GREEDY: number;
        static QUICKCRAFT_HEADER_END: number;
        slots: $NonNullList<$Slot>;
        static CARRIED_SLOT_SIZE: number;
        static SLOT_CLICKED_OUTSIDE: number;
        quickcraftType: number;
        synchronizer: $ContainerSynchronizer;
        remoteDataSlots: $IntList;
        static LOGGER: $Logger;
        menuType: $MenuType<never>;
        containerListeners: $List<$ContainerListener>;
        quickcraftStatus: number;
        mOnResultListener: $FluxMenu$OnResultListener;
        constructor(arg0: number, arg1: $Inventory, arg2: $IFluxProvider);
    }
    export class $NetworkStatistics {
        startProfiling(): void;
        stopProfiling(): void;
        readNBT(arg0: $CompoundTag_): void;
        writeNBT(arg0: $CompoundTag_): void;
        getConnectionCount(): number;
        fluxPointCount: number;
        energyInput: number;
        static CHANGE_COUNT: number;
        fluxPlugCount: number;
        energyOutput: number;
        totalEnergy: number;
        averageTickMicro: number;
        fluxControllerCount: number;
        fluxStorageCount: number;
        totalBuffer: number;
        energyChange: $LongList;
        constructor(arg0: $FluxNetwork);
        get connectionCount(): number;
    }
    export class $FluxNetwork {
        changeMembership(arg0: $Player, arg1: $UUID_, arg2: number): number;
        getMemberByUUID(arg0: $UUID_): $NetworkMember;
        getAllConnections(): $Collection<$IFluxDevice>;
        setNetworkName(arg0: string): boolean;
        getSecurityLevel(): $SecurityLevel;
        setSecurityLevel(arg0: $SecurityLevel_): boolean;
        setNetworkColor(arg0: number): boolean;
        getBufferLimiter(): number;
        getLogicalDevices(arg0: number): $List<$TileFluxDevice>;
        canPlayerAccess(arg0: $Player, arg1: string): boolean;
        canPlayerAccess(arg0: $Player): boolean;
        writeCustomTag(arg0: $CompoundTag_, arg1: number): void;
        enqueueConnectionRemoval(arg0: $TileFluxDevice, arg1: boolean): void;
        enqueueConnectionAddition(arg0: $TileFluxDevice): boolean;
        getConnectionByPos(arg0: $GlobalPos_): $IFluxDevice;
        readCustomTag(arg0: $CompoundTag_, arg1: number): void;
        isValid(): boolean;
        onEndServerTick(): void;
        onDelete(): void;
        getAllMembers(): $Collection<$NetworkMember>;
        getPlayerAccess(arg0: $Player): $AccessLevel;
        getNetworkID(): number;
        getNetworkColor(): number;
        getNetworkName(): string;
        getStatistics(): $NetworkStatistics;
        getOwnerUUID(): $UUID;
        static STORAGE: number;
        static OWNER_UUID: string;
        static NETWORK_COLOR: string;
        static MEMBERS: string;
        static MAX_NETWORK_NAME_LENGTH: number;
        static NETWORK_NAME: string;
        static PLUG: number;
        static CONNECTIONS: string;
        static INVALID: $FluxNetwork;
        static ANY: number;
        static SECURITY_LEVEL: string;
        static CONTROLLER: number;
        static POINT: number;
        static MAX_PASSWORD_LENGTH: number;
        get allConnections(): $Collection<$IFluxDevice>;
        get bufferLimiter(): number;
        get valid(): boolean;
        get allMembers(): $Collection<$NetworkMember>;
        get networkID(): number;
        get statistics(): $NetworkStatistics;
        get ownerUUID(): $UUID;
    }
    export class $FluxMenu$OnResultListener {
    }
    export interface $FluxMenu$OnResultListener {
        onResult(arg0: $FluxMenu, arg1: number, arg2: number): void;
    }
    /**
     * Values that may be interpreted as {@link $FluxMenu$OnResultListener}.
     */
    export type $FluxMenu$OnResultListener_ = ((arg0: $FluxMenu, arg1: number, arg2: number) => void);
    export class $TransferHandler {
        writeCustomTag(arg0: $CompoundTag_, arg1: number): void;
        applyConfiguration(arg0: $FluxDeviceConfigComponent_, arg1: number): void;
        onNetworkChanged(): void;
        changeSettings(arg0: $CompoundTag_): boolean;
        readCustomTag(arg0: $CompoundTag_, arg1: number): void;
        setPriority(arg0: number): boolean;
        getPriority(): number;
        setLimit(arg0: number): void;
        getLimit(): number;
        getBuffer(): number;
        writePacketBuffer(arg0: $FriendlyByteBuf, arg1: number): void;
        setDisableLimit(arg0: boolean): void;
        setSurgeMode(arg0: boolean): boolean;
        getDisableLimit(): boolean;
        getRawLimit(): number;
        getSurgeMode(): boolean;
        getRawPriority(): number;
        getChange(): number;
        getRequest(): number;
        readPacketBuffer(arg0: $FriendlyByteBuf, arg1: number): void;
        static PRI_GAIN_MAX: number;
        static PRI_USER_MIN: number;
        static STORAGE_PRI_DIFF: number;
        static PRI_GAIN_MIN: number;
        static PRI_USER_MAX: number;
        get buffer(): number;
        get rawLimit(): number;
        get rawPriority(): number;
        get change(): number;
        get request(): number;
    }
}
