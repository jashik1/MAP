import { $Registry } from "@package/net/minecraft/core";
import { $MachineComponentType_ } from "@package/fr/frinn/custommachinery/api/component";
import { $Item_ } from "@package/net/minecraft/world/item";
import { $Component_ } from "@package/net/minecraft/network/chat";
import { $BuilderBase } from "@package/dev/latvian/mods/kubejs/registry";
import { $ResourceLocation_, $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Block } from "@package/net/minecraft/world/level/block";
import { $MachineUpgrade } from "@package/fr/frinn/custommachinery/common/upgrade";
import { $List } from "@package/java/util";
import { $RequirementType_ } from "@package/fr/frinn/custommachinery/api/requirement";
import { $Object } from "@package/java/lang";
import { $KubeEvent } from "@package/dev/latvian/mods/kubejs/event";
import { $SourceLine } from "@package/dev/latvian/mods/kubejs/script";
export * as craft from "@package/fr/frinn/custommachinery/common/integration/kubejs/craft";
export * as function from "@package/fr/frinn/custommachinery/common/integration/kubejs/function";
export * as transform from "@package/fr/frinn/custommachinery/common/integration/kubejs/transform";

declare module "@package/fr/frinn/custommachinery/common/integration/kubejs" {
    export class $CustomMachineUpgradeJSBuilder$UpgradeKubeEvent implements $KubeEvent {
        create(arg0: $Item_, arg1: number): $CustomMachineUpgradeJSBuilder;
        create(arg0: $Item_): $CustomMachineUpgradeJSBuilder;
        getBuilders(): $List<$CustomMachineUpgradeJSBuilder>;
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
        constructor();
        get builders(): $List<$CustomMachineUpgradeJSBuilder>;
    }
    export class $CustomMachineBlockBuilderJS extends $BuilderBase<$Block> {
        occlude(): $CustomMachineBlockBuilderJS;
        machine(arg0: $ResourceLocation_): $CustomMachineBlockBuilderJS;
        registryKey: $ResourceKey<$Registry<$Block>>;
        sourceLine: $SourceLine;
        id: $ResourceLocation;
        constructor(arg0: $ResourceLocation_);
    }
    export class $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder {
        static addInput(arg0: $RequirementType_<never>, arg1: number): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
        static addOutput(arg0: $RequirementType_<never>, arg1: number): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
        target(arg0: string): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
        min(arg0: number): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
        max(arg0: number): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
        tooltip(arg0: $Component_): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
        static expOutput(arg0: $RequirementType_<never>, arg1: number): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
        static mulOutput(arg0: $RequirementType_<never>, arg1: number): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
        static expInput(arg0: $RequirementType_<never>, arg1: number): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
        static mulInput(arg0: $RequirementType_<never>, arg1: number): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
        chance(arg0: number): $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder;
    }
    export class $CustomMachineUpgradeJSBuilder$JSCoreModifierBuilder {
        static exp(arg0: number): $CustomMachineUpgradeJSBuilder$JSCoreModifierBuilder;
        min(arg0: number): $CustomMachineUpgradeJSBuilder$JSCoreModifierBuilder;
        max(arg0: number): $CustomMachineUpgradeJSBuilder$JSCoreModifierBuilder;
        static add(arg0: number): $CustomMachineUpgradeJSBuilder$JSCoreModifierBuilder;
        static mul(arg0: number): $CustomMachineUpgradeJSBuilder$JSCoreModifierBuilder;
        tooltip(arg0: $Component_): $CustomMachineUpgradeJSBuilder$JSCoreModifierBuilder;
    }
    export class $CustomMachineUpgradeJSBuilder$JSComponentModifierBuilder {
        target(arg0: string): $CustomMachineUpgradeJSBuilder$JSComponentModifierBuilder;
        static exp(arg0: $MachineComponentType_<never>, arg1: string, arg2: number): $CustomMachineUpgradeJSBuilder$JSComponentModifierBuilder;
        min(arg0: number): $CustomMachineUpgradeJSBuilder$JSComponentModifierBuilder;
        max(arg0: number): $CustomMachineUpgradeJSBuilder$JSComponentModifierBuilder;
        static add(arg0: $MachineComponentType_<never>, arg1: string, arg2: number): $CustomMachineUpgradeJSBuilder$JSComponentModifierBuilder;
        static mul(arg0: $MachineComponentType_<never>, arg1: string, arg2: number): $CustomMachineUpgradeJSBuilder$JSComponentModifierBuilder;
        tooltip(arg0: $Component_): $CustomMachineUpgradeJSBuilder$JSComponentModifierBuilder;
    }
    export class $CustomMachineUpgradeJSBuilder {
        component(arg0: $CustomMachineUpgradeJSBuilder$JSComponentModifierBuilder): $CustomMachineUpgradeJSBuilder;
        build(): $MachineUpgrade;
        modifier(arg0: $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder): $CustomMachineUpgradeJSBuilder;
        machine(...arg0: string[]): $CustomMachineUpgradeJSBuilder;
        cores(arg0: $CustomMachineUpgradeJSBuilder$JSCoreModifierBuilder): $CustomMachineUpgradeJSBuilder;
        requirement(arg0: $CustomMachineUpgradeJSBuilder$JSRecipeModifierBuilder): $CustomMachineUpgradeJSBuilder;
        tooltip(...arg0: $Component_[]): $CustomMachineUpgradeJSBuilder;
        constructor(arg0: $Item_, arg1: number);
    }
}
