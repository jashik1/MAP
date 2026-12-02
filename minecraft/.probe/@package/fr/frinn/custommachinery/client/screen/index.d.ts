import { $PopupScreen } from "@package/fr/frinn/custommachinery/client/screen/popup";
import { $Screen, $Screen$DeferredTooltipRendering } from "@package/net/minecraft/client/gui/screens";
import { $Component_ } from "@package/net/minecraft/network/chat";
import { $NarratableEntry } from "@package/net/minecraft/client/gui/narration";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $Renderable } from "@package/net/minecraft/client/gui/components";
import { $LRU } from "@package/fr/frinn/custommachinery/common/util";
import { $Minecraft } from "@package/net/minecraft/client";
import { $List } from "@package/java/util";
import { $Font, $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $GuiEventListener } from "@package/net/minecraft/client/gui/components/events";
export * as creation from "@package/fr/frinn/custommachinery/client/screen/creation";
export * as popup from "@package/fr/frinn/custommachinery/client/screen/popup";

declare module "@package/fr/frinn/custommachinery/client/screen" {
    export class $BaseScreen extends $Screen {
        static drawScaledString(arg0: $GuiGraphics, arg1: $Font, arg2: $Component_, arg3: number, arg4: number, arg5: number, arg6: number, arg7: boolean): void;
        getPopupUnderMouse(arg0: number, arg1: number): $PopupScreen;
        static blankBackground(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: number, arg4: number): void;
        static drawRightAlignedScaledString(arg0: $GuiGraphics, arg1: $Font, arg2: $Component_, arg3: number, arg4: number, arg5: number, arg6: number, arg7: boolean): void;
        popups(): $LRU<$PopupScreen>;
        removeWidget(arg0: $GuiEventListener): void;
        static drawCenteredScaledString(arg0: $GuiGraphics, arg1: $Font, arg2: $Component_, arg3: number, arg4: number, arg5: number, arg6: number, arg7: boolean): void;
        closePopup(arg0: $PopupScreen): void;
        openPopup(arg0: $PopupScreen, arg1: string): void;
        openPopup(arg0: $PopupScreen): void;
        static MENU_BACKGROUND: $ResourceLocation;
        static INWORLD_FOOTER_SEPARATOR: $ResourceLocation;
        deferredTooltipRendering: $Screen$DeferredTooltipRendering;
        ySize: number;
        static FOOTER_SEPARATOR: $ResourceLocation;
        renderables: $List<$Renderable>;
        static INWORLD_HEADER_SEPARATOR: $ResourceLocation;
        mc: $Minecraft;
        x: number;
        narratables: $List<$NarratableEntry>;
        width: number;
        y: number;
        xSize: number;
        static HEADER_SEPARATOR: $ResourceLocation;
        height: number;
        font: $Font;
        constructor(arg0: $Component_, arg1: number, arg2: number);
    }
}
