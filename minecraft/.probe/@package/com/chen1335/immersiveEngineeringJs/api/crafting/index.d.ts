import { $TagKey_ } from "@package/net/minecraft/tags";
import { $Item, $ItemStack_, $Item_ } from "@package/net/minecraft/world/item";
import { $Block_ } from "@package/net/minecraft/world/level/block";
import { $IngredientWithSize, $ClocheRenderFunction, $TagOutput, $StackWithChance } from "@package/blusunrize/immersiveengineering/api/crafting";

declare module "@package/com/chen1335/immersiveEngineeringJs/api/crafting" {
    export class $ClocheRenderFunctionsJS {
        static ofDoubleCrop(cropBlock: $Block_, doublingAge: number): $ClocheRenderFunction;
        static ofDoubleFlower(cropBlock: $Block_): $ClocheRenderFunction;
        static ofStem(cropBlock: $Block_, stemBlock: $Block_, attachedStemBlock: $Block_): $ClocheRenderFunction;
        static ofCrop(cropBlock: $Block_): $ClocheRenderFunction;
        static ofChorus(): $ClocheRenderFunction;
        static ofStacking(cropBlock: $Block_): $ClocheRenderFunction;
        static ofGeneric(cropBlock: $Block_): $ClocheRenderFunction;
    }
    export interface $ClocheRenderFunctionsJS {
    }
    export class $IngredientWithSizeJS {
        static ofItemStack(itemStack: $ItemStack_): $IngredientWithSize;
        static ofItem(item: $Item_): $IngredientWithSize;
        static ofItem(item: $Item_, count: number): $IngredientWithSize;
        static ofTag(tagKey: $TagKey_<$Item>, count: number): $IngredientWithSize;
        static ofTag(tagKey: $TagKey_<$Item>): $IngredientWithSize;
    }
    export interface $IngredientWithSizeJS {
    }
    export class $StackWithChanceJS {
        static of(itemStack: $ItemStack_, chance: number): $StackWithChance;
    }
    export interface $StackWithChanceJS {
    }
    export class $TagOutputJS {
        static ofItemStack(itemStack: $ItemStack_): $TagOutput;
        static ofItem(item: $Item_, count: number): $TagOutput;
        static ofItem(item: $Item_): $TagOutput;
        static ofTag(tagKey: $TagKey_<$Item>): $TagOutput;
        static ofTag(tagKey: $TagKey_<$Item>, count: number): $TagOutput;
    }
    export interface $TagOutputJS {
    }
}
