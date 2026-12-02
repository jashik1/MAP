import { $PopupScreen } from "@package/fr/frinn/custommachinery/client/screen/popup";
import { $MachineEditScreen } from "@package/fr/frinn/custommachinery/client/screen/creation";
import { $Consumer_ } from "@package/java/util/function";
import { $Event } from "@package/net/neoforged/bus/api";
import { $IMachineComponent, $MachineComponentType, $MachineComponentType_, $IMachineComponentTemplate } from "@package/fr/frinn/custommachinery/api/component";
import { $Map } from "@package/java/util";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $IModBusEvent } from "@package/net/neoforged/fml/event";

declare module "@package/fr/frinn/custommachinery/client/screen/creation/component" {
    export class $RegisterComponentBuilderEvent extends $Event implements $IModBusEvent {
        register<C extends $IMachineComponent, T extends $IMachineComponentTemplate<C>>(arg0: $MachineComponentType_<C>, arg1: $IMachineComponentBuilder<C, T>): void;
        getBuilders(): $Map<$MachineComponentType<never>, $IMachineComponentBuilder<never, never>>;
        constructor();
        get builders(): $Map<$MachineComponentType<never>, $IMachineComponentBuilder<never, never>>;
    }
    export class $IMachineComponentBuilder<C extends $IMachineComponent, T extends $IMachineComponentTemplate<C>> {
    }
    export interface $IMachineComponentBuilder<C extends $IMachineComponent, T extends $IMachineComponentTemplate<C>> {
        type(): $MachineComponentType<C>;
        render(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number, arg5: T): void;
        makePopup(arg0: $MachineEditScreen, arg1: T, arg2: $Consumer_<T>): $PopupScreen;
    }
}
