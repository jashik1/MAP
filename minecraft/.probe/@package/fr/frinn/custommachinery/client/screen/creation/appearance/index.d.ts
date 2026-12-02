import { $Consumer_, $Supplier_ } from "@package/java/util/function";
import { $Event } from "@package/net/neoforged/bus/api";
import { $Component } from "@package/net/minecraft/network/chat";
import { $AbstractWidget } from "@package/net/minecraft/client/gui/components";
import { $BaseScreen } from "@package/fr/frinn/custommachinery/client/screen";
import { $Map } from "@package/java/util";
import { $IModBusEvent } from "@package/net/neoforged/fml/event";
import { $MachineAppearanceProperty_, $MachineAppearanceProperty } from "@package/fr/frinn/custommachinery/api/machine";

declare module "@package/fr/frinn/custommachinery/client/screen/creation/appearance" {
    export class $RegisterAppearancePropertyBuilderEvent extends $Event implements $IModBusEvent {
        register<T>(arg0: $MachineAppearanceProperty_<T>, arg1: $IAppearancePropertyBuilder<T>): void;
        getBuilders(): $Map<$MachineAppearanceProperty<never>, $IAppearancePropertyBuilder<never>>;
        constructor();
        get builders(): $Map<$MachineAppearanceProperty<never>, $IAppearancePropertyBuilder<never>>;
    }
    export class $IAppearancePropertyBuilder<T> {
    }
    export interface $IAppearancePropertyBuilder<T> {
        type(): $MachineAppearanceProperty<T>;
        title(): $Component;
        makeWidget(arg0: $BaseScreen, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $Supplier_<T>, arg6: $Consumer_<T>): $AbstractWidget;
    }
}
