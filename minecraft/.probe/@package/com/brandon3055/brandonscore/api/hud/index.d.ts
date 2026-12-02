import { $Vector2 } from "@package/com/brandon3055/brandonscore/api/math";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { RegistryTypes, RegistryMarked } from "@special/types";
import { $GuiRender } from "@package/codechicken/lib/gui/modular/lib";
import { $Runnable_ } from "@package/java/lang";
import { $GuiContextMenu, $GuiElement } from "@package/codechicken/lib/gui/modular/elements";

declare module "@package/com/brandon3055/brandonscore/api/hud" {
    export class $AbstractHudElement {
        screenWidth(): number;
        screenHeight(): number;
        createConfigDialog(arg0: $GuiElement<never>): $GuiContextMenu;
        addConfigElements(arg0: $GuiContextMenu): void;
        setChangeListener(arg0: $Runnable_): void;
        readNBT(arg0: $CompoundTag_): void;
        writeNBT(arg0: $CompoundTag_): void;
        onDragged(arg0: number, arg1: number): void;
        stopMoving(): void;
        height(): number;
        width(): number;
        markDirty(): void;
        tick(arg0: boolean): void;
        render(arg0: $GuiRender, arg1: number, arg2: boolean): void;
        xPos(): number;
        setEnabled(arg0: boolean): $AbstractHudElement;
        yPos(): number;
        shouldRender(arg0: boolean): boolean;
        startMoving(arg0: number, arg1: number): void;
        constructor(arg0: $Vector2);
        set changeListener(value: $Runnable_);
        set enabled(value: boolean);
    }
    /**
     * Values that may be interpreted as {@link $AbstractHudElement}.
     */
    export type $AbstractHudElement_ = RegistryTypes.BrandonscoreHudElements;
    export interface $AbstractHudElement extends RegistryMarked<RegistryTypes.BrandonscoreHudElementsTag, RegistryTypes.BrandonscoreHudElements> {}
}
