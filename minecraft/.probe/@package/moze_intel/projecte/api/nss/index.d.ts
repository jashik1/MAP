import { $ItemLike_ } from "@package/net/minecraft/world/level";
import { $TagKey_ } from "@package/net/minecraft/tags";
import { $Consumer_ } from "@package/java/util/function";
import { $Holder_ } from "@package/net/minecraft/core";
import { $Item, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $MapCodec } from "@package/com/mojang/serialization";
import { $ResourceLocation_, $ResourceKey_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $TriConsumer_ } from "@package/org/apache/logging/log4j/util";
import { $DataComponentPatch, $DataComponentPatch_ } from "@package/net/minecraft/core/component";
import { $Set } from "@package/java/util";
import { $Object } from "@package/java/lang";

declare module "@package/moze_intel/projecte/api/nss" {
    export class $AbstractNSSTag<TYPE> implements $NSSTag {
        static clearCreatedTags(): void;
        getResourceLocation(): $ResourceLocation;
        representsTag(): boolean;
        forEachElement<CONTEXT, DATA>(arg0: CONTEXT, arg1: DATA, arg2: $TriConsumer_<CONTEXT, $NormalizedSimpleStack, DATA>): void;
        forEachElement(arg0: $Consumer_<$NormalizedSimpleStack>): void;
        static getAllCreatedTags(): $Set<$NSSTag>;
        forSelfAndEachElement<CONTEXT, DATA>(arg0: CONTEXT, arg1: DATA, arg2: $TriConsumer_<CONTEXT, $NormalizedSimpleStack, DATA>): void;
        forSelfAndEachElement(arg0: $Consumer_<$NormalizedSimpleStack>): void;
        get resourceLocation(): $ResourceLocation;
        static get allCreatedTags(): $Set<$NSSTag>;
    }
    export class $NSSItem extends $AbstractDataComponentHolderNSSTag<$Item> {
        static createItem(arg0: $ResourceLocation_, arg1: $DataComponentPatch_): $NSSItem;
        static createItem(arg0: $ItemLike_): $NSSItem;
        static createItem(arg0: $ItemStack_): $NSSItem;
        static createItem(arg0: $Holder_<$Item>): $NSSItem;
        static createItem(arg0: $Holder_<$Item>, arg1: $DataComponentPatch_): $NSSItem;
        static createItem(arg0: $ItemLike_, arg1: $DataComponentPatch_): $NSSItem;
        static createItem(arg0: $ResourceKey_<$Item>): $NSSItem;
        static createItem(arg0: $ResourceLocation_): $NSSItem;
        static createTag(arg0: $ResourceLocation_): $NSSItem;
        static createTag(arg0: $TagKey_<$Item>): $NSSItem;
        static CODEC: $MapCodec<$NSSItem>;
    }
    export class $AbstractDataComponentHolderNSSTag<TYPE> extends $AbstractNSSTag<TYPE> implements $NSSDataComponentHolder {
        getComponentsPatch(): $DataComponentPatch;
        hasModifiedData(): boolean;
        get componentsPatch(): $DataComponentPatch;
    }
    export class $NSSTag {
    }
    export interface $NSSTag extends $NormalizedSimpleStack {
        forSelfAndEachElement<CONTEXT, DATA>(arg0: CONTEXT, arg1: DATA, arg2: $TriConsumer_<CONTEXT, $NormalizedSimpleStack, DATA>): void;
        forSelfAndEachElement(arg0: $Consumer_<$NormalizedSimpleStack>): void;
        representsTag(): boolean;
        forEachElement(arg0: $Consumer_<$NormalizedSimpleStack>): void;
        forEachElement<CONTEXT, DATA>(arg0: CONTEXT, arg1: DATA, arg2: $TriConsumer_<CONTEXT, $NormalizedSimpleStack, DATA>): void;
    }
    export class $NormalizedSimpleStack {
    }
    export interface $NormalizedSimpleStack {
        forSelfAndEachElement<CONTEXT, DATA>(arg0: CONTEXT, arg1: DATA, arg2: $TriConsumer_<CONTEXT, $NormalizedSimpleStack, DATA>): void;
        forSelfAndEachElement(arg0: $Consumer_<$NormalizedSimpleStack>): void;
        equals(arg0: $Object): boolean;
        toString(): string;
        hashCode(): number;
        codec(): $MapCodec<$NormalizedSimpleStack>;
    }
    export class $NSSDataComponentHolder {
    }
    export interface $NSSDataComponentHolder extends $NormalizedSimpleStack {
        getComponentsPatch(): $DataComponentPatch;
        hasModifiedData(): boolean;
        get componentsPatch(): $DataComponentPatch;
    }
}
