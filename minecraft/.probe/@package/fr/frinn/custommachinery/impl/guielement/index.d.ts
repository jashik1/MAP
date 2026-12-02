import { $IMachineScreen, $IGuiElement } from "@package/fr/frinn/custommachinery/api/guielement";
import { $NarrationElementOutput } from "@package/net/minecraft/client/gui/narration";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $TextureInfo_, $TextureInfo } from "@package/fr/frinn/custommachinery/impl/util";
import { $AbstractWidget, $WidgetTooltipHolder } from "@package/net/minecraft/client/gui/components";
import { $Record } from "@package/java/lang";
import { $List_, $List } from "@package/java/util";

declare module "@package/fr/frinn/custommachinery/impl/guielement" {
    export class $AbstractGuiElementWidget<T extends $IGuiElement> extends $AbstractWidget {
        getElement(): T;
        getTooltips(): $List<$Component>;
        updateWidgetNarration(arg0: $NarrationElementOutput): void;
        getScreen(): $IMachineScreen;
        static PERIOD_PER_SCROLLED_PIXEL: number;
        static UNSET_FG_COLOR: number;
        visible: boolean;
        tooltip: $WidgetTooltipHolder;
        active: boolean;
        static MIN_SCROLL_PERIOD: number;
        constructor(arg0: T, arg1: $IMachineScreen, arg2: $Component_);
        get element(): T;
        get tooltips(): $List<$Component>;
        get screen(): $IMachineScreen;
    }
    export class $AbstractGuiElement$Properties extends $Record {
        priority(): number;
        x(): number;
        id(): string;
        y(): number;
        height(): number;
        width(): number;
        textureHovered(): $TextureInfo;
        texture(): $TextureInfo;
        tooltips(): $List<$Component>;
        constructor(x: number, y: number, width: number, height: number, priority: number, texture: $TextureInfo_, textureHovered: $TextureInfo_, tooltips: $List_<$Component_>, id: string);
    }
    /**
     * Values that may be interpreted as {@link $AbstractGuiElement$Properties}.
     */
    export type $AbstractGuiElement$Properties_ = { y?: number, texture?: $TextureInfo_, x?: number, height?: number, id?: string, tooltips?: $List_<$Component_>, width?: number, textureHovered?: $TextureInfo_, priority?: number,  } | [y?: number, texture?: $TextureInfo_, x?: number, height?: number, id?: string, tooltips?: $List_<$Component_>, width?: number, textureHovered?: $TextureInfo_, priority?: number, ];
}
