import { $IntFunction } from "@package/java/util/function";
import { $HolderLookup$Provider } from "@package/net/minecraft/core";
import { $ChatFormatting } from "@package/net/minecraft";
import { $Codec } from "@package/com/mojang/serialization";
import { $Rarity } from "@package/net/minecraft/world/item";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Component } from "@package/net/minecraft/network/chat";
import { $Enum } from "@package/java/lang";
import { $ByteBuf } from "@package/io/netty/buffer";
import { $StringRepresentable } from "@package/net/minecraft/util";
import { $StreamCodec } from "@package/net/minecraft/network/codec";
export * as power from "@package/com/brandon3055/brandonscore/api/power";
export * as math from "@package/com/brandon3055/brandonscore/api/math";
export * as event from "@package/com/brandon3055/brandonscore/api/event";
export * as hud from "@package/com/brandon3055/brandonscore/api/hud";

declare module "@package/com/brandon3055/brandonscore/api" {
    export class $TechLevel extends $Enum<$TechLevel> implements $StringRepresentable {
        getHarvestLevel(): number;
        static values(): $TechLevel[];
        static valueOf(arg0: string): $TechLevel;
        getDisplayName(): $Component;
        getSerializedName(): string;
        static byIndex(arg0: number): $TechLevel;
        getTextColour(): $ChatFormatting;
        getRarity(): $Rarity;
        getRemappedEnumConstantName(): string;
        static CODEC: $Codec<$TechLevel>;
        static DRACONIC: $TechLevel;
        static TOOL_LEVELS: $TechLevel[];
        static DRACONIUM: $TechLevel;
        static BY_ID: $IntFunction<$TechLevel>;
        index: number;
        static VALUES: $TechLevel[];
        static CHAOTIC: $TechLevel;
        static WYVERN: $TechLevel;
        static STREAM_CODEC: $StreamCodec<$ByteBuf, $TechLevel>;
        get harvestLevel(): number;
        get displayName(): $Component;
        get serializedName(): string;
        get textColour(): $ChatFormatting;
        get rarity(): $Rarity;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $TechLevel}.
     */
    export type $TechLevel_ = "draconium" | "wyvern" | "draconic" | "chaotic";
    export class $IDataRetainingTile {
    }
    export interface $IDataRetainingTile {
        writeToItemStack(arg0: $HolderLookup$Provider, arg1: $CompoundTag_, arg2: boolean): void;
        readFromItemStack(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        saveToItem(): boolean;
    }
}
