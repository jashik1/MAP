import { $Screen$DeferredTooltipRendering } from "@package/net/minecraft/client/gui/screens";
import { $NarratableEntry } from "@package/net/minecraft/client/gui/narration";
import { $Component } from "@package/net/minecraft/network/chat";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $Renderable } from "@package/net/minecraft/client/gui/components";
import { $BaseScreen } from "@package/fr/frinn/custommachinery/client/screen";
import { $Minecraft } from "@package/net/minecraft/client";
import { $List } from "@package/java/util";
import { $Font } from "@package/net/minecraft/client/gui";

declare module "@package/fr/frinn/custommachinery/client/screen/popup" {
    export class $PopupScreen extends $BaseScreen {
        closed(): void;
        move(arg0: number, arg1: number): void;
        static MENU_BACKGROUND: $ResourceLocation;
        parent: $BaseScreen;
        static INWORLD_FOOTER_SEPARATOR: $ResourceLocation;
        deferredTooltipRendering: $Screen$DeferredTooltipRendering;
        ySize: number;
        static FOOTER_SEPARATOR: $ResourceLocation;
        renderables: $List<$Renderable>;
        static INWORLD_HEADER_SEPARATOR: $ResourceLocation;
        mc: $Minecraft;
        static CANCEL: $Component;
        x: number;
        narratables: $List<$NarratableEntry>;
        width: number;
        y: number;
        xSize: number;
        static CONFIRM: $Component;
        static HEADER_SEPARATOR: $ResourceLocation;
        height: number;
        font: $Font;
        constructor(arg0: $BaseScreen, arg1: number, arg2: number);
    }
}
