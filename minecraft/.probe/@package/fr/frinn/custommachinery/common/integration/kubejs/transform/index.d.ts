import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $MachineJS } from "@package/fr/frinn/custommachinery/common/integration/kubejs/function";
import { $Component_ } from "@package/net/minecraft/network/chat";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $CachedLevelBlock } from "@package/dev/latvian/mods/kubejs/level";
import { $Object } from "@package/java/lang";
import { $KubeEvent } from "@package/dev/latvian/mods/kubejs/event";
import { $IMachineRecipe, $ICraftingContext } from "@package/fr/frinn/custommachinery/api/crafting";
import { $MachineTile } from "@package/fr/frinn/custommachinery/api/machine";

declare module "@package/fr/frinn/custommachinery/common/integration/kubejs/transform" {
    export class $ItemTransformKubeEvent implements $KubeEvent {
        getRecipe(): $IMachineRecipe;
        getContext(): $ItemTransformKubeEvent;
        error(arg1: $Component_): void;
        getInput(): $ItemStack;
        getTile(): $MachineTile;
        getBlock(): $CachedLevelBlock;
        getMachine(): $MachineJS;
        getCtx(): $ItemTransformKubeEvent;
        getRecipeId(): $ResourceLocation;
        getOriginalOutput(): $ItemStack;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(value: $Object): $Object;
        /**
         * Cancels the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(): $Object;
        /**
         * Cancels the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(value: $Object): $Object;
        constructor(arg0: $ICraftingContext, arg1: $ItemStack_, arg2: $ItemStack_);
        get recipe(): $IMachineRecipe;
        get context(): $ItemTransformKubeEvent;
        get input(): $ItemStack;
        get tile(): $MachineTile;
        get block(): $CachedLevelBlock;
        get machine(): $MachineJS;
        get ctx(): $ItemTransformKubeEvent;
        get recipeId(): $ResourceLocation;
        get originalOutput(): $ItemStack;
    }
}
