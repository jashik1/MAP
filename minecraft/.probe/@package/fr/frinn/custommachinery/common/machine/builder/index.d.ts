import { $IGuiElement } from "@package/fr/frinn/custommachinery/api/guielement";
import { $IMachineComponentTemplate } from "@package/fr/frinn/custommachinery/api/component";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $CustomMachine, $MachineAppearance, $MachineLocation_, $MachineLocation } from "@package/fr/frinn/custommachinery/common/machine";
import { $List, $List_, $Map_ } from "@package/java/util";
import { $Object } from "@package/java/lang";
import { $IProcessorTemplate } from "@package/fr/frinn/custommachinery/api/crafting";
import { $MachineStatus_, $MachineAppearanceProperty_, $MachineStatus } from "@package/fr/frinn/custommachinery/api/machine";

declare module "@package/fr/frinn/custommachinery/common/machine/builder" {
    export class $MachineAppearanceBuilder {
        reset(): void;
        getProperty<T>(arg0: $MachineAppearanceProperty_<T>): T;
        setProperty<T>(arg0: $MachineAppearanceProperty_<T>, arg1: T): void;
        build(): $MachineAppearance;
        getStatus(): $MachineStatus;
        constructor(arg0: $MachineStatus_);
        constructor(arg0: $Map_<$MachineAppearanceProperty_<never>, $Object>, arg1: $MachineStatus_);
        get status(): $MachineStatus;
    }
    export class $CustomMachineBuilder {
        setProcessor(arg0: $IProcessorTemplate<never>): void;
        setTooltips(arg0: $List_<$Component_>): void;
        withAppearance(arg0: $MachineStatus_, arg1: $MachineAppearanceBuilder): $CustomMachineBuilder;
        withGuiElement(arg0: $IGuiElement): $CustomMachineBuilder;
        getGuiElements(): $List<$IGuiElement>;
        getName(): $Component;
        getLocation(): $MachineLocation;
        setName(arg0: $Component_): $CustomMachineBuilder;
        build(): $CustomMachine;
        getAppearance(arg0: $MachineStatus_): $MachineAppearanceBuilder;
        setLocation(arg0: $MachineLocation_): $CustomMachineBuilder;
        setId(arg0: $ResourceLocation_): $CustomMachineBuilder;
        getComponents(): $List<$IMachineComponentTemplate<never>>;
        getTooltips(): $List<$Component>;
        getProcessor(): $IProcessorTemplate<never>;
        constructor(arg0: $CustomMachine);
        constructor();
        get guiElements(): $List<$IGuiElement>;
        set id(value: $ResourceLocation_);
        get components(): $List<$IMachineComponentTemplate<never>>;
    }
}
