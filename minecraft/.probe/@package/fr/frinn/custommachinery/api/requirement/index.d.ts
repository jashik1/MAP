import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $IJEIIngredientWrapper, $DisplayInfoTemplate, $IDisplayInfo } from "@package/fr/frinn/custommachinery/api/integration/jei";
import { $Registry } from "@package/net/minecraft/core";
import { $MachineComponentType, $IMachineComponentManager, $IMachineComponent } from "@package/fr/frinn/custommachinery/api/component";
import { $NamedMapCodec } from "@package/fr/frinn/custommachinery/impl/codec";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $Component } from "@package/net/minecraft/network/chat";
import { $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Enum } from "@package/java/lang";
import { $RequirementDisplayInfo } from "@package/fr/frinn/custommachinery/client/integration/jei";
import { $Random, $List } from "@package/java/util";
import { $CraftingResult, $IRequirementList, $IMachineRecipe, $ICraftingContext } from "@package/fr/frinn/custommachinery/api/crafting";

declare module "@package/fr/frinn/custommachinery/api/requirement" {
    export class $IRequirement<C extends $IMachineComponent> {
        static CODEC: $NamedMapCodec<$IRequirement<never>>;
    }
    export interface $IRequirement<C extends $IMachineComponent> {
        test(arg0: C, arg1: $ICraftingContext): boolean;
        getComponentType(): $MachineComponentType<C>;
        getType(): $RequirementType<$IRequirement<never>>;
        getMode(): $RequirementIOMode;
        gatherRequirements(arg0: $IRequirementList<C>): void;
        getDefaultDisplayInfo(arg0: $IDisplayInfo, arg1: $RecipeRequirement<never, never>): void;
        get componentType(): $MachineComponentType<C>;
        get type(): $RequirementType<$IRequirement<never>>;
        get mode(): $RequirementIOMode;
    }
    export interface $RequirementType<T> extends RegistryMarked<RegistryTypes.CustommachineryRequirementTypeTag, RegistryTypes.CustommachineryRequirementType> {}
    export class $RequirementIOMode extends $Enum<$RequirementIOMode> {
        static value(arg0: string): $RequirementIOMode;
        static values(): $RequirementIOMode[];
        static valueOf(arg0: string): $RequirementIOMode;
        getTranslationKey(): string;
        static INPUT: $RequirementIOMode;
        static CODEC: $NamedCodec<$RequirementIOMode>;
        static OUTPUT: $RequirementIOMode;
        get translationKey(): string;
    }
    /**
     * Values that may be interpreted as {@link $RequirementIOMode}.
     */
    export type $RequirementIOMode_ = "input" | "output";
    export class $RecipeRequirement<C extends $IMachineComponent, R extends $IRequirement<C>> {
        findComponent(arg0: $IMachineComponentManager, arg1: $ICraftingContext): C;
        getDisplayInfo(arg0: $RequirementDisplayInfo): void;
        test(arg0: $IMachineComponentManager, arg1: $ICraftingContext): $CraftingResult;
        delay(): number;
        getType(): $RequirementType<R>;
        shouldSkip(arg0: $IMachineComponentManager, arg1: $Random, arg2: $ICraftingContext): boolean;
        setDelay(arg0: number): void;
        requirement(): R;
        getJeiIngredientWrappers(arg0: $IMachineRecipe): $List<$IJEIIngredientWrapper<never>>;
        setChance(arg0: number): void;
        chance(): number;
        static CODEC: $NamedCodec<$RecipeRequirement<never, never>>;
        info: $DisplayInfoTemplate;
        constructor(arg0: R, arg1: number, arg2: number, arg3: $DisplayInfoTemplate);
        constructor(arg0: R);
        get type(): $RequirementType<R>;
    }
    export class $RequirementType<T extends $IRequirement<never>> {
        getName(): $Component;
        getId(): $ResourceLocation;
        static inventory<T extends $IRequirement<never>>(arg0: $NamedCodec<T>): $RequirementType<T>;
        static world<T extends $IRequirement<never>>(arg0: $NamedCodec<T>): $RequirementType<T>;
        isWorldRequirement(): boolean;
        getCodec(): $NamedCodec<T>;
        static REGISTRY_KEY: $ResourceKey<$Registry<$RequirementType<$IRequirement<never>>>>;
        get name(): $Component;
        get id(): $ResourceLocation;
        get worldRequirement(): boolean;
        get codec(): $NamedCodec<T>;
    }
    /**
     * Values that may be interpreted as {@link $RequirementType}.
     */
    export type $RequirementType_<T> = RegistryTypes.CustommachineryRequirementType;
}
