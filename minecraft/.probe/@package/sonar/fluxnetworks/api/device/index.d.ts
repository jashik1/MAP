import { $MenuProvider } from "@package/net/minecraft/world";
import { $GlobalPos } from "@package/net/minecraft/core";
import { $ItemStack } from "@package/net/minecraft/world/item";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Component } from "@package/net/minecraft/network/chat";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $UUID } from "@package/java/util";
import { $Enum } from "@package/java/lang";

declare module "@package/sonar/fluxnetworks/api/device" {
    export class $IFluxProvider {
    }
    export interface $IFluxProvider extends $MenuProvider {
        getDisplayName(): $Component;
        onPlayerClosed(arg0: $Player): void;
        onPlayerOpened(arg0: $Player): void;
        getNetworkID(): number;
        get displayName(): $Component;
        get networkID(): number;
    }
    export class $IFluxDevice {
    }
    export interface $IFluxDevice extends $IFluxProvider {
        getGlobalPos(): $GlobalPos;
        writeCustomTag(arg0: $CompoundTag_, arg1: number): void;
        getTransferChange(): number;
        getMaxTransferLimit(): number;
        readCustomTag(arg0: $CompoundTag_, arg1: number): void;
        isChunkLoaded(): boolean;
        getDeviceType(): $FluxDeviceType;
        getDisableLimit(): boolean;
        isForcedLoading(): boolean;
        getRawLimit(): number;
        getSurgeMode(): boolean;
        getRawPriority(): number;
        getTransferBuffer(): number;
        getDisplayStack(): $ItemStack;
        getCustomName(): string;
        getOwnerUUID(): $UUID;
        get globalPos(): $GlobalPos;
        get transferChange(): number;
        get maxTransferLimit(): number;
        get chunkLoaded(): boolean;
        get deviceType(): $FluxDeviceType;
        get disableLimit(): boolean;
        get forcedLoading(): boolean;
        get rawLimit(): number;
        get surgeMode(): boolean;
        get rawPriority(): number;
        get transferBuffer(): number;
        get displayStack(): $ItemStack;
        get customName(): string;
        get ownerUUID(): $UUID;
    }
    export class $FluxDeviceType extends $Enum<$FluxDeviceType> {
        isController(): boolean;
        static values(): $FluxDeviceType[];
        static valueOf(arg0: string): $FluxDeviceType;
        getId(): number;
        isPlug(): boolean;
        static fromId(arg0: number): $FluxDeviceType;
        isStorage(): boolean;
        isPoint(): boolean;
        static STORAGE: $FluxDeviceType;
        mColor: number;
        static CONTROLLER: $FluxDeviceType;
        static VALUES: $FluxDeviceType[];
        static PLUG: $FluxDeviceType;
        static POINT: $FluxDeviceType;
        get controller(): boolean;
        get id(): number;
        get plug(): boolean;
        get storage(): boolean;
        get point(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $FluxDeviceType}.
     */
    export type $FluxDeviceType_ = "point" | "plug" | "storage" | "controller";
}
