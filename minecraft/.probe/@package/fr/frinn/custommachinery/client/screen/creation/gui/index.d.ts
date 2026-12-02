import { $PopupScreen } from "@package/fr/frinn/custommachinery/client/screen/popup";
import { $MachineEditScreen } from "@package/fr/frinn/custommachinery/client/screen/creation";
import { $GuiElementType_, $GuiElementType, $IGuiElement } from "@package/fr/frinn/custommachinery/api/guielement";
import { $Consumer_ } from "@package/java/util/function";
import { $Event } from "@package/net/neoforged/bus/api";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $TextureInfo_, $TextureInfo } from "@package/fr/frinn/custommachinery/impl/util";
import { $List, $List_, $Map } from "@package/java/util";
import { $AbstractGuiElement$Properties_, $AbstractGuiElement$Properties } from "@package/fr/frinn/custommachinery/impl/guielement";
import { $IModBusEvent } from "@package/net/neoforged/fml/event";

declare module "@package/fr/frinn/custommachinery/client/screen/creation/gui" {
    export class $MutableProperties {
        setTooltips(arg0: $List_<$Component_>): void;
        setPriority(arg0: number): void;
        getPriority(): number;
        getId(): string;
        build(): $AbstractGuiElement$Properties;
        getWidth(): number;
        getHeight(): number;
        setWidth(arg0: number): void;
        setHeight(arg0: number): void;
        setId(arg0: string): void;
        getY(): number;
        setTextureHovered(arg0: $TextureInfo_): void;
        getTexture(): $TextureInfo;
        getTooltips(): $List<$Component>;
        getTextureHovered(): $TextureInfo;
        setX(arg0: number): void;
        setY(arg0: number): void;
        setTexture(arg0: $TextureInfo_): void;
        getX(): number;
        constructor(arg0: $AbstractGuiElement$Properties_);
        constructor();
    }
    export class $RegisterGuiElementBuilderEvent extends $Event implements $IModBusEvent {
        register<T extends $IGuiElement>(arg0: $GuiElementType_<T>, arg1: $IGuiElementBuilder<T>): void;
        getBuilders(): $Map<$GuiElementType<never>, $IGuiElementBuilder<never>>;
        constructor();
        get builders(): $Map<$GuiElementType<never>, $IGuiElementBuilder<never>>;
    }
    export class $IGuiElementBuilder<T extends $IGuiElement> {
    }
    export interface $IGuiElementBuilder<T extends $IGuiElement> {
        type(): $GuiElementType<T>;
        make(arg0: $AbstractGuiElement$Properties_, arg1: T): T;
        makeConfigPopup(arg0: $MachineEditScreen, arg1: $MutableProperties, arg2: T, arg3: $Consumer_<T>): $PopupScreen;
    }
}
