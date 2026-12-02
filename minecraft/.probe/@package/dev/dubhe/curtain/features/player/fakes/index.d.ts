import { $Level_, $Level } from "@package/net/minecraft/world/level";
import { $BlockPos, $BlockPos_, $Direction_, $Direction } from "@package/net/minecraft/core";
import { $Channel } from "@package/io/netty/channel";
import { $EntityPlayerActionPack } from "@package/dev/dubhe/curtain/features/player/helpers";

declare module "@package/dev/dubhe/curtain/features/player/fakes" {
    export class $IClientConnection {
    }
    export interface $IClientConnection {
        setChannel(arg0: $Channel): void;
        set channel(value: $Channel);
    }
    /**
     * Values that may be interpreted as {@link $IClientConnection}.
     */
    export type $IClientConnection_ = ((arg0: $Channel) => void);
    export class $IPistonBlock {
    }
    export interface $IPistonBlock {
        publicShouldExtend(arg0: $Level_, arg1: $BlockPos_, arg2: $Direction_): boolean;
    }
    /**
     * Values that may be interpreted as {@link $IPistonBlock}.
     */
    export type $IPistonBlock_ = ((arg0: $Level, arg1: $BlockPos, arg2: $Direction) => boolean);
    export class $IServerPlayer {
    }
    export interface $IServerPlayer {
        getLanguage(): string;
        invalidateEntityObjectReference(): void;
        isInvalidEntityObject(): boolean;
        getActionPack(): $EntityPlayerActionPack;
        get language(): string;
        get invalidEntityObject(): boolean;
        get actionPack(): $EntityPlayerActionPack;
    }
    export class $IEntity {
    }
    export interface $IEntity {
        setPublicNetherPortalCooldown(arg0: number): void;
        getPublicNetherPortalCooldown(): number;
        setPermanentVehicle(arg0: boolean): void;
        getMainYaw(arg0: number): number;
        getPortalTimer(): number;
        setPortalTimer(arg0: number): void;
        isPermanentVehicle(): boolean;
    }
}
