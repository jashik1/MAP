import { $CustomMachineBuilder } from "@package/fr/frinn/custommachinery/common/machine/builder";
import { $TabManager } from "@package/net/minecraft/client/gui/components/tabs";
import { $Screen$DeferredTooltipRendering } from "@package/net/minecraft/client/gui/screens";
import { $NarratableEntry } from "@package/net/minecraft/client/gui/narration";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $WidgetSprites, $Renderable } from "@package/net/minecraft/client/gui/components";
import { $BaseScreen } from "@package/fr/frinn/custommachinery/client/screen";
import { $Minecraft } from "@package/net/minecraft/client";
import { $Enum } from "@package/java/lang";
import { $List } from "@package/java/util";
import { $Font } from "@package/net/minecraft/client/gui";
export * as appearance from "@package/fr/frinn/custommachinery/client/screen/creation/appearance";
export * as gui from "@package/fr/frinn/custommachinery/client/screen/creation/gui";
export * as component from "@package/fr/frinn/custommachinery/client/screen/creation/component";

declare module "@package/fr/frinn/custommachinery/client/screen/creation" {
    export class $MachineListSorting extends $Enum<$MachineListSorting> {
        static values(): $MachineListSorting[];
        static valueOf(arg0: string): $MachineListSorting;
        static OLDEST: $MachineListSorting;
        static NEWEST: $MachineListSorting;
        static A_Z: $MachineListSorting;
        static Z_A: $MachineListSorting;
    }
    /**
     * Values that may be interpreted as {@link $MachineListSorting}.
     */
    export type $MachineListSorting_ = "a_z" | "z_a" | "newest" | "oldest";
    export class $MachineEditScreen extends $BaseScreen {
        cancel(): void;
        save(): void;
        getBuilder(): $CustomMachineBuilder;
        wiki(): void;
        repositionElements(): void;
        getTabManager(): $TabManager;
        checkErrors(): void;
        isChanged(): boolean;
        setChanged(): void;
        static MENU_BACKGROUND: $ResourceLocation;
        static WIKI_SPRITES: $WidgetSprites;
        static ERROR_TEXTURE: $ResourceLocation;
        static INWORLD_FOOTER_SEPARATOR: $ResourceLocation;
        deferredTooltipRendering: $Screen$DeferredTooltipRendering;
        static SAVE_SPRITES: $WidgetSprites;
        ySize: number;
        static FOOTER_SEPARATOR: $ResourceLocation;
        renderables: $List<$Renderable>;
        static INWORLD_HEADER_SEPARATOR: $ResourceLocation;
        mc: $Minecraft;
        static OK_TEXTURE: $ResourceLocation;
        x: number;
        narratables: $List<$NarratableEntry>;
        width: number;
        y: number;
        xSize: number;
        static CLOSE_SPRITES: $WidgetSprites;
        static HEADER_SEPARATOR: $ResourceLocation;
        height: number;
        font: $Font;
        constructor(arg0: $MachineCreationScreen, arg1: number, arg2: number, arg3: $CustomMachineBuilder);
        get builder(): $CustomMachineBuilder;
        get tabManager(): $TabManager;
    }
    export class $MachineCreationScreen extends $BaseScreen {
        edit(): void;
        reloadList(): void;
        "delete"(): void;
        sort(arg0: $MachineListSorting_): void;
        open(): void;
        create(): void;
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
        constructor();
    }
}
