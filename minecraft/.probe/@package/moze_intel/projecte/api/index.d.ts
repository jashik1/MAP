import { $ItemLike_ } from "@package/net/minecraft/world/level";
import { $Holder_, $Holder } from "@package/net/minecraft/core";
import { $ItemStack, $Item, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $MapCodec, $Codec } from "@package/com/mojang/serialization";
import { $RegistryFriendlyByteBuf } from "@package/net/minecraft/network";
import { $DataComponentPatch, $DataComponentType_, $DataComponentPatch_ } from "@package/net/minecraft/core/component";
import { $NSSItem } from "@package/moze_intel/projecte/api/nss";
import { $StreamCodec } from "@package/net/minecraft/network/codec";
export * as event from "@package/moze_intel/projecte/api/event";
export * as nss from "@package/moze_intel/projecte/api/nss";

declare module "@package/moze_intel/projecte/api" {
    export class $ItemInfo {
        hasModifiedComponents(): boolean;
        static fromItem(arg0: $Holder_<$Item>): $ItemInfo;
        static fromItem(arg0: $ItemLike_): $ItemInfo;
        static fromItem(arg0: $Holder_<$Item>, arg1: $DataComponentPatch_): $ItemInfo;
        static fromItem(arg0: $ItemLike_, arg1: $DataComponentPatch_): $ItemInfo;
        getOrNull<T>(arg0: $DataComponentType_<T>): T;
        static fromNSS(arg0: $NSSItem): $ItemInfo;
        itemOnly(): $ItemInfo;
        toNSS(): $NSSItem;
        getItem(): $Holder<$Item>;
        static fromStack(arg0: $ItemStack_): $ItemInfo;
        getComponentsPatch(): $DataComponentPatch;
        createStack(): $ItemStack;
        static CODEC: $Codec<$ItemInfo>;
        static MAP_CODEC: $MapCodec<$ItemInfo>;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $ItemInfo>;
        get item(): $Holder<$Item>;
        get componentsPatch(): $DataComponentPatch;
    }
}
