import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $Registry } from "@package/net/minecraft/core";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $Event } from "@package/net/neoforged/bus/api";
import { $MachineComponentType, $IMachineComponentManager, $IMachineComponent } from "@package/fr/frinn/custommachinery/api/component";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $Component } from "@package/net/minecraft/network/chat";
import { $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $AbstractContainerMenu } from "@package/net/minecraft/world/inventory";
import { $List, $Map } from "@package/java/util";
import { $IModBusEvent } from "@package/net/neoforged/fml/event";
import { $AbstractGuiElement$Properties, $AbstractGuiElementWidget } from "@package/fr/frinn/custommachinery/impl/guielement";
import { $MachineTile, $ICustomMachine } from "@package/fr/frinn/custommachinery/api/machine";

declare module "@package/fr/frinn/custommachinery/api/guielement" {
    export class $IMachineScreen {
    }
    export interface $IMachineScreen {
        getWidth(): number;
        getHeight(): number;
        getTile(): $MachineTile;
        getMachine(): $ICustomMachine;
        getY(): number;
        getX(): number;
        get width(): number;
        get height(): number;
        get tile(): $MachineTile;
        get machine(): $ICustomMachine;
        get y(): number;
        get x(): number;
    }
    export class $IGuiElementWidgetSupplier<T extends $IGuiElement> {
    }
    export interface $IGuiElementWidgetSupplier<T extends $IGuiElement> {
        get(arg0: T, arg1: $IMachineScreen): $AbstractGuiElementWidget<T>;
    }
    /**
     * Values that may be interpreted as {@link $IGuiElementWidgetSupplier}.
     */
    export type $IGuiElementWidgetSupplier_<T> = ((arg0: T, arg1: $IMachineScreen) => $AbstractGuiElementWidget<T>);
    export class $IComponentGuiElement<T extends $IMachineComponent> {
    }
    export interface $IComponentGuiElement<T extends $IMachineComponent> {
        getComponentType(): $MachineComponentType<T>;
        getComponent(arg0: $IMachineComponentManager): (T) | undefined;
        getComponentId(): string;
        get componentType(): $MachineComponentType<T>;
        get componentId(): string;
    }
    export interface $GuiElementType<T> extends RegistryMarked<RegistryTypes.CustommachineryGuiElementTypeTag, RegistryTypes.CustommachineryGuiElementType> {}
    export class $GuiElementType<T extends $IGuiElement> {
        getTranslatedName(): $Component;
        getId(): $ResourceLocation;
        static create<T extends $IGuiElement>(arg0: $NamedCodec<T>): $GuiElementType<T>;
        getCodec(): $NamedCodec<T>;
        static REGISTRY_KEY: $ResourceKey<$Registry<$GuiElementType<$IGuiElement>>>;
        get translatedName(): $Component;
        get id(): $ResourceLocation;
        get codec(): $NamedCodec<T>;
    }
    /**
     * Values that may be interpreted as {@link $GuiElementType}.
     */
    export type $GuiElementType_<T> = RegistryTypes.CustommachineryGuiElementType;
    export class $RegisterGuiElementWidgetSupplierEvent extends $Event implements $IModBusEvent {
        register<E extends $IGuiElement>(arg0: $GuiElementType_<E>, arg1: $IGuiElementWidgetSupplier_<E>): void;
        getWidgetSuppliers(): $Map<$GuiElementType<never>, $IGuiElementWidgetSupplier<never>>;
        constructor();
        get widgetSuppliers(): $Map<$GuiElementType<never>, $IGuiElementWidgetSupplier<never>>;
    }
    export class $IGuiElement {
        static CODEC: $NamedCodec<$IGuiElement>;
    }
    export interface $IGuiElement {
        handleClick(arg0: number, arg1: $MachineTile, arg2: $AbstractContainerMenu, arg3: $ServerPlayer): void;
        getProperties(): $AbstractGuiElement$Properties;
        getPriority(): number;
        getId(): string;
        getType(): $GuiElementType<$IGuiElement>;
        getWidth(): number;
        getHeight(): number;
        getY(): number;
        showInJei(): boolean;
        getTooltips(): $List<$Component>;
        getX(): number;
        get properties(): $AbstractGuiElement$Properties;
        get priority(): number;
        get id(): string;
        get type(): $GuiElementType<$IGuiElement>;
        get width(): number;
        get height(): number;
        get y(): number;
        get tooltips(): $List<$Component>;
        get x(): number;
    }
}
