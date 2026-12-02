import { $IntFunction } from "@package/java/util/function";
import { $HolderLookup$Provider } from "@package/net/minecraft/core";
import { $Codec } from "@package/com/mojang/serialization";
import { $Tag_, $Tag } from "@package/net/minecraft/nbt";
import { $Enum } from "@package/java/lang";
import { $ByteBuf } from "@package/io/netty/buffer";
import { $StringRepresentable } from "@package/net/minecraft/util";
import { $StreamCodec } from "@package/net/minecraft/network/codec";

declare module "@package/com/enderio/enderio/content/machines/powered_spawner" {
    export class $MobSpawnMode extends $Enum<$MobSpawnMode> implements $StringRepresentable {
        getName(): string;
        static values(): $MobSpawnMode[];
        static valueOf(arg0: string): $MobSpawnMode;
        save(arg0: $HolderLookup$Provider): $Tag;
        static parse(arg0: $HolderLookup$Provider, arg1: $Tag_): $MobSpawnMode;
        getSerializedName(): string;
        getRemappedEnumConstantName(): string;
        static NEW: $MobSpawnMode;
        static CODEC: $Codec<$MobSpawnMode>;
        static BY_ID: $IntFunction<$MobSpawnMode>;
        static COPY: $MobSpawnMode;
        static STREAM_CODEC: $StreamCodec<$ByteBuf, $MobSpawnMode>;
        get serializedName(): string;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $MobSpawnMode}.
     */
    export type $MobSpawnMode_ = "entity_type" | "copy";
}
