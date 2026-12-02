import { $SpectatorMenu, $SpectatorMenuListener } from "@package/net/minecraft/client/gui/spectator";
import { $Minecraft } from "@package/net/minecraft/client";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";

declare module "@package/net/minecraft/client/gui/components/spectator" {
    export class $SpectatorGui implements $SpectatorMenuListener {
        renderHotbar(guiGraphics: $GuiGraphics): void;
        onSpectatorMenuClosed(menu: $SpectatorMenu): void;
        onHotbarSelected(slot: number): void;
        renderTooltip(guiGraphics: $GuiGraphics): void;
        onMouseMiddleClick(): void;
        onMouseScrolled(slot: number): void;
        isMenuActive(): boolean;
        constructor(minecraft: $Minecraft);
        get menuActive(): boolean;
    }
}
