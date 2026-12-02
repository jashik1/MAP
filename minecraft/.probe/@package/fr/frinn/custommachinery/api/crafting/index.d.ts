import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $Registry } from "@package/net/minecraft/core";
import { $IMachineComponent } from "@package/fr/frinn/custommachinery/api/component";
import { $Recipe, $RecipeInput } from "@package/net/minecraft/world/item/crafting";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $RequirementIOMode_, $RecipeRequirement, $RequirementType_, $IRequirement } from "@package/fr/frinn/custommachinery/api/requirement";
import { $List } from "@package/java/util";
import { $MachineTile } from "@package/fr/frinn/custommachinery/api/machine";

declare module "@package/fr/frinn/custommachinery/api/crafting" {
    export class $CraftingResult {
        getMessage(): $Component;
        static error(arg0: $Component_): $CraftingResult;
        static pass(): $CraftingResult;
        static success(): $CraftingResult;
        isSuccess(): boolean;
        get message(): $Component;
    }
    export interface $ProcessorType<T> extends RegistryMarked<RegistryTypes.CustommachineryProcessorTypeTag, RegistryTypes.CustommachineryProcessorType> {}
    export class $ProcessorType<T extends $IProcessor> {
        getId(): $ResourceLocation;
        static create<T extends $IProcessor>(arg0: $NamedCodec<$IProcessorTemplate<T>>): $ProcessorType<T>;
        getCodec(): $NamedCodec<$IProcessorTemplate<T>>;
        static REGISTRY_KEY: $ResourceKey<$Registry<$ProcessorType<$IProcessor>>>;
        get id(): $ResourceLocation;
        get codec(): $NamedCodec<$IProcessorTemplate<T>>;
    }
    /**
     * Values that may be interpreted as {@link $ProcessorType}.
     */
    export type $ProcessorType_<T> = RegistryTypes.CustommachineryProcessorType;
    export class $IProcessor {
    }
    export interface $IProcessor {
        setSearchImmediately(): void;
        reset(): void;
        getType(): $ProcessorType<$IProcessor>;
        deserialize(arg0: $CompoundTag_): void;
        serialize(): $CompoundTag;
        tick(): void;
        tile(): $MachineTile;
        setMachineInventoryChanged(): void;
        get type(): $ProcessorType<$IProcessor>;
    }
    export class $IMachineRecipe {
    }
    export interface $IMachineRecipe extends $Recipe<$RecipeInput> {
        getJeiRequirements(): $List<$RecipeRequirement<never, never>>;
        getJeiPriority(): number;
        shouldResetOnError(): boolean;
        getPriority(): number;
        showInJei(): boolean;
        getRequirements(): $List<$RecipeRequirement<never, never>>;
        getRecipeTime(): number;
        getMachineId(): $ResourceLocation;
        getDisplayInfoRequirements(): $List<$RecipeRequirement<never, never>>;
        get jeiRequirements(): $List<$RecipeRequirement<never, never>>;
        get jeiPriority(): number;
        get priority(): number;
        get requirements(): $List<$RecipeRequirement<never, never>>;
        get recipeTime(): number;
        get machineId(): $ResourceLocation;
        get displayInfoRequirements(): $List<$RecipeRequirement<never, never>>;
    }
    export class $IRequirementList<C extends $IMachineComponent> {
    }
    export interface $IRequirementList<C extends $IMachineComponent> {
        process(arg0: $RequirementIOMode_, arg1: $IRequirementList$RequirementFunction_<C>): void;
        worldCondition(arg0: $IRequirementList$RequirementFunction_<C>): void;
        processEachTick(arg0: $IRequirementList$RequirementFunction_<C>): void;
        processDelayed(arg0: number, arg1: $IRequirementList$RequirementFunction_<C>): void;
        processOnEnd(arg0: $IRequirementList$RequirementFunction_<C>): void;
        processOnStart(arg0: $IRequirementList$RequirementFunction_<C>): void;
        inventoryCondition(arg0: $IRequirementList$RequirementFunction_<C>): void;
    }
    export class $IProcessorTemplate<T extends $IProcessor> {
        static CODEC: $NamedCodec<$IProcessorTemplate<$IProcessor>>;
    }
    export interface $IProcessorTemplate<T extends $IProcessor> {
        getType(): $ProcessorType<T>;
        build(arg0: $MachineTile): T;
        get type(): $ProcessorType<T>;
    }
    export class $IRequirementList$RequirementFunction<C extends $IMachineComponent> {
    }
    export interface $IRequirementList$RequirementFunction<C extends $IMachineComponent> {
        process(arg0: C, arg1: $ICraftingContext): $CraftingResult;
    }
    /**
     * Values that may be interpreted as {@link $IRequirementList$RequirementFunction}.
     */
    export type $IRequirementList$RequirementFunction_<C> = ((arg0: C, arg1: $ICraftingContext) => $CraftingResult);
    export class $ICraftingContext {
    }
    export interface $ICraftingContext {
        getRecipe(): $IMachineRecipe;
        getPerTickModifiedValue(arg0: number, arg1: $IRequirement<never>, arg2: string): number;
        getPerTickIntegerModifiedValue(arg0: number, arg1: $IRequirement<never>, arg2: string): number;
        getBaseSpeed(): number;
        getCurrentCore(): number;
        getModifiedValue(arg0: number, arg1: $RequirementType_<never>, arg2: string, arg3: $RequirementIOMode_): number;
        getModifiedValue(arg0: number, arg1: $IRequirement<never>, arg2: string): number;
        getMachineTile(): $MachineTile;
        getRecipeId(): $ResourceLocation;
        getIntegerModifiedValue(arg0: number, arg1: $IRequirement<never>, arg2: string): number;
        getRemainingTime(): number;
        getModifiedSpeed(): number;
        setBaseSpeed(arg0: number): void;
        get recipe(): $IMachineRecipe;
        get currentCore(): number;
        get machineTile(): $MachineTile;
        get recipeId(): $ResourceLocation;
        get remainingTime(): number;
        get modifiedSpeed(): number;
    }
}
