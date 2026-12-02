import { $ItemLike_ } from "@package/net/minecraft/world/level";
import { $JsonElement } from "@package/com/google/gson";
import { $TagKey_ } from "@package/net/minecraft/tags";
import { $Codec } from "@package/com/mojang/serialization";
import { $Item, $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $Ingredient, $Ingredient_ } from "@package/net/minecraft/world/item/crafting";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Pair, $Either } from "@package/com/mojang/datafixers/util";
import { $BiMap } from "@package/com/google/common/collect";
import { $List, $List_, $Collection } from "@package/java/util";
import { $Predicate, $Consumer_, $Predicate_ } from "@package/java/util/function";
import { $HolderLookup$Provider } from "@package/net/minecraft/core";
import { $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $RegistryFriendlyByteBuf } from "@package/net/minecraft/network";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $ICondition } from "@package/net/neoforged/neoforge/common/conditions";
import { $DualMapCodec, $DualCodec } from "@package/malte0811/dualcodecs";
import { $Record } from "@package/java/lang";
import { $Transformation } from "@package/com/mojang/math";
import { $StreamCodec } from "@package/net/minecraft/network/codec";

declare module "@package/blusunrize/immersiveengineering/api/crafting" {
    export class $ClocheRenderFunction {
        static CODECS: $DualCodec<$RegistryFriendlyByteBuf, $ClocheRenderFunction>;
        static RENDER_FUNCTION_FACTORIES: $BiMap<$ResourceLocation, $DualMapCodec<$RegistryFriendlyByteBuf, $ClocheRenderFunction>>;
    }
    export interface $ClocheRenderFunction {
        getScale(arg0: $ItemStack_, arg1: number): number;
        getBlocks(arg0: $ItemStack_, arg1: number): $Collection<$Pair<$BlockState, $Transformation>>;
        injectQuads(arg0: $ItemStack_, arg1: number, arg2: $Consumer_<never>): void;
        codec(): $DualMapCodec<$RegistryFriendlyByteBuf, $ClocheRenderFunction>;
    }
    export class $TagOutput {
        get(): $ItemStack;
        static CODECS: $DualCodec<$RegistryFriendlyByteBuf, $TagOutput>;
        static EMPTY: $TagOutput;
        constructor(arg0: $IngredientWithSize);
        constructor(arg0: $ItemStack_);
        constructor(arg0: $TagKey_<$Item>, arg1: number);
        constructor(arg0: $TagKey_<$Item>);
        constructor(arg0: $Either<$IngredientWithSize, $ItemStack_>);
        constructor(arg0: $ItemLike_);
        constructor(arg0: $ItemLike_, arg1: number);
    }
    export class $StackWithChance extends $Record {
        recalculate(arg0: number): $StackWithChance;
        stack(): $TagOutput;
        conditions(): $List<$ICondition>;
        static readFromNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): $StackWithChance;
        chance(): number;
        writeToNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        static CODECS: $DualCodec<$RegistryFriendlyByteBuf, $StackWithChance>;
        static OPTIONAL_BASIC_CODEC: $Codec<$StackWithChance>;
        static STREAM_LIST: $StreamCodec<$RegistryFriendlyByteBuf, $List<$StackWithChance>>;
        constructor(stack: $TagOutput, chance: number, conditions: $List_<$ICondition>);
        constructor(arg0: $TagOutput, arg1: number, ...arg2: $ICondition[]);
        constructor(arg0: $ItemStack_, arg1: number);
    }
    /**
     * Values that may be interpreted as {@link $StackWithChance}.
     */
    export type $StackWithChance_ = { conditions?: $List_<$ICondition>, chance?: number, stack?: $TagOutput,  } | [conditions?: $List_<$ICondition>, chance?: number, stack?: $TagOutput, ];
    export class $IngredientWithSize implements $Predicate<$ItemStack> {
        hasNoMatchingItems(): boolean;
        test(arg0: $ItemStack_ | null): boolean;
        static of(arg0: $ItemStack_): $IngredientWithSize;
        getCount(): number;
        serialize(): $JsonElement;
        withSize(arg0: number): $IngredientWithSize;
        getRandomizedExampleStack(arg0: number): $ItemStack;
        getMatchingStackList(): $List<$ItemStack>;
        getMatchingStacks(): $ItemStack[];
        testIgnoringSize(arg0: $ItemStack_): boolean;
        getBaseIngredient(): $Ingredient;
        or(arg0: $Predicate_<$ItemStack>): $Predicate<$ItemStack>;
        negate(): $Predicate<$ItemStack>;
        and(arg0: $Predicate_<$ItemStack>): $Predicate<$ItemStack>;
        static CODECS: $DualCodec<$RegistryFriendlyByteBuf, $IngredientWithSize>;
        static CODEC: $Codec<$IngredientWithSize>;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $IngredientWithSize>;
        constructor(arg0: $Ingredient_, arg1: number);
        constructor(arg0: $Ingredient_);
        constructor(arg0: $TagKey_<$Item>, arg1: number);
        constructor(arg0: $TagKey_<$Item>);
        get count(): number;
        get matchingStackList(): $List<$ItemStack>;
        get matchingStacks(): $ItemStack[];
        get baseIngredient(): $Ingredient;
    }
}
