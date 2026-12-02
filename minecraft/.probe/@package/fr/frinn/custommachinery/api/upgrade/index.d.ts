import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $Stream } from "@package/java/util/stream";
import { $Pair } from "@package/com/mojang/datafixers/util";
import { $Component } from "@package/net/minecraft/network/chat";
import { $List } from "@package/java/util";
import { $Enum } from "@package/java/lang";
import { $MachineUpgrade } from "@package/fr/frinn/custommachinery/common/upgrade";
import { $RequirementIOMode_, $RequirementType_ } from "@package/fr/frinn/custommachinery/api/requirement";

declare module "@package/fr/frinn/custommachinery/api/upgrade" {
    export class $IRecipeModifier {
    }
    export interface $IRecipeModifier {
        apply(arg0: number, arg1: number): number;
        shouldApply(arg0: $RequirementType_<never>, arg1: $RequirementIOMode_, arg2: string): boolean;
        tooltip(): $Component;
    }
    export class $Operation extends $Enum<$Operation> {
        static value(arg0: string): $Operation;
        static values(): $Operation[];
        static valueOf(arg0: string): $Operation;
        apply(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): number;
        static CODEC: $NamedCodec<$Operation>;
        static MULTIPLICATION: $Operation;
        static ADDITION: $Operation;
        static EXPONENTIAL: $Operation;
    }
    /**
     * Values that may be interpreted as {@link $Operation}.
     */
    export type $Operation_ = "addition" | "multiplication" | "exponential";
    export class $IMachineUpgradeManager {
    }
    export interface $IMachineUpgradeManager {
        refresh(): void;
        getCurrentUpgrades(): $Stream<$Pair<$MachineUpgrade, number>>;
        getRecipeModifiers(): $List<$Pair<$IRecipeModifier, number>>;
        get currentUpgrades(): $Stream<$Pair<$MachineUpgrade, number>>;
        get recipeModifiers(): $List<$Pair<$IRecipeModifier, number>>;
    }
}
