import { $Item_, $Item } from "@package/net/minecraft/world/item";
import { $Pair } from "@package/com/mojang/datafixers/util";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $Random, $List, $List_ } from "@package/java/util";
import { $IMachineUpgradeManager, $Operation, $IRecipeModifier, $Operation_ } from "@package/fr/frinn/custommachinery/api/upgrade";
import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $Consumer_, $Supplier } from "@package/java/util/function";
import { $Stream } from "@package/java/util/stream";
import { $MachineComponentType, $IMachineComponent, $MachineComponentType_ } from "@package/fr/frinn/custommachinery/api/component";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Record } from "@package/java/lang";
import { $RequirementIOMode, $RequirementIOMode_, $RequirementType, $RequirementType_ } from "@package/fr/frinn/custommachinery/api/requirement";
import { $CustomMachineTile } from "@package/fr/frinn/custommachinery/common/init";

declare module "@package/fr/frinn/custommachinery/common/upgrade" {
    export class $RecipeModifier extends $Record implements $IRecipeModifier {
        mode(): $RequirementIOMode;
        target(): string;
        min(): number;
        max(): number;
        apply(arg0: number, arg1: number): number;
        modifier(): number;
        operation(): $Operation;
        shouldApply(arg0: $RequirementType_<never>, arg1: $RequirementIOMode_, arg2: string): boolean;
        requirementType(): $RequirementType<never>;
        tooltip(): $Component;
        chance(): number;
        static CODEC: $NamedCodec<$RecipeModifier>;
        static RAND: $Random;
        constructor(requirementType: $RequirementType_<never>, mode: $RequirementIOMode_, target: string, operation: $Operation_, modifier: number, chance: number, max: number, min: number, tooltip: $Component_);
    }
    /**
     * Values that may be interpreted as {@link $RecipeModifier}.
     */
    export type $RecipeModifier_ = { target?: string, chance?: number, requirementType?: $RequirementType_<never>, tooltip?: $Component_, min?: number, operation?: $Operation_, max?: number, mode?: $RequirementIOMode_, modifier?: number,  } | [target?: string, chance?: number, requirementType?: $RequirementType_<never>, tooltip?: $Component_, min?: number, operation?: $Operation_, max?: number, mode?: $RequirementIOMode_, modifier?: number, ];
    export class $ComponentModifier extends $Record {
        target(): string;
        min(): number;
        max(): number;
        apply(arg0: number, arg1: number): number;
        component(): $MachineComponentType<never>;
        id(): string;
        modifier(): number;
        operation(): $Operation;
        tooltip(): $Component;
        static CODEC: $NamedCodec<$ComponentModifier>;
        constructor(component: $MachineComponentType_<never>, id: string, target: string, operation: $Operation_, modifier: number, max: number, min: number, tooltip: $Component_);
    }
    /**
     * Values that may be interpreted as {@link $ComponentModifier}.
     */
    export type $ComponentModifier_ = { component?: $MachineComponentType_<never>, id?: string, operation?: $Operation_, modifier?: number, max?: number, tooltip?: $Component_, min?: number, target?: string,  } | [component?: $MachineComponentType_<never>, id?: string, operation?: $Operation_, modifier?: number, max?: number, tooltip?: $Component_, min?: number, target?: string, ];
    export class $UpgradeManager implements $IMachineUpgradeManager {
        refresh(): void;
        getCurrentUpgrades(): $Stream<$Pair<$MachineUpgrade, number>>;
        getRecipeModifiers(): $List<$Pair<$IRecipeModifier, number>>;
        constructor(arg0: $CustomMachineTile);
        get currentUpgrades(): $Stream<$Pair<$MachineUpgrade, number>>;
        get recipeModifiers(): $List<$Pair<$IRecipeModifier, number>>;
    }
    export class $MachineUpgrade extends $Record {
        max(): number;
        item(): $Item;
        components(): $List<$ComponentModifier>;
        tooltips(): $List<$Component>;
        machines(): $List<$ResourceLocation>;
        coreModifier(): ($CoreModifier) | undefined;
        recipeModifiers(): $List<$RecipeModifier>;
        static DEFAULT_TOOLTIP: $Component;
        static CODEC: $NamedCodec<$MachineUpgrade>;
        constructor(item: $Item_, machines: $List_<$ResourceLocation_>, recipeModifiers: $List_<$RecipeModifier_>, components: $List_<$ComponentModifier_>, coreModifier: ($CoreModifier_) | undefined, tooltips: $List_<$Component_>, max: number);
    }
    /**
     * Values that may be interpreted as {@link $MachineUpgrade}.
     */
    export type $MachineUpgrade_ = { tooltips?: $List_<$Component_>, components?: $List_<$ComponentModifier_>, item?: $Item_, max?: number, coreModifier?: ($CoreModifier_) | undefined, machines?: $List_<$ResourceLocation_>, recipeModifiers?: $List_<$RecipeModifier_>,  } | [tooltips?: $List_<$Component_>, components?: $List_<$ComponentModifier_>, item?: $Item_, max?: number, coreModifier?: ($CoreModifier_) | undefined, machines?: $List_<$ResourceLocation_>, recipeModifiers?: $List_<$RecipeModifier_>, ];
    export class $CoreModifier extends $Record {
        min(): number;
        max(): number;
        apply(arg0: number, arg1: number): number;
        modifier(): number;
        operation(): $Operation;
        tooltip(): $Component;
        static CODEC: $NamedCodec<$CoreModifier>;
        constructor(operation: $Operation_, modifier: number, max: number, min: number, tooltip: $Component_);
    }
    /**
     * Values that may be interpreted as {@link $CoreModifier}.
     */
    export type $CoreModifier_ = { max?: number, modifier?: number, min?: number, operation?: $Operation_, tooltip?: $Component_,  } | [max?: number, modifier?: number, min?: number, operation?: $Operation_, tooltip?: $Component_, ];
    export class $UpgradeableComponentValue implements $Supplier<number> {
        get(): number;
        constructor(arg0: $IMachineComponent, arg1: string, arg2: number, arg3: number, arg4: number, arg5: $Consumer_<number>);
    }
}
