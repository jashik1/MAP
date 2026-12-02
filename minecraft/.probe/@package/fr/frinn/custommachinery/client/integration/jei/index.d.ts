import { $IDisplayInfo$TooltipPredicate, $IDisplayInfo, $IDisplayInfo$ClickAction_, $IDisplayInfo$TooltipPredicate_ } from "@package/fr/frinn/custommachinery/api/integration/jei";
import { $Item_, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $Pair } from "@package/com/mojang/datafixers/util";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $CustomMachine } from "@package/fr/frinn/custommachinery/common/machine";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $List } from "@package/java/util";
import { $IMachineRecipe } from "@package/fr/frinn/custommachinery/api/crafting";

declare module "@package/fr/frinn/custommachinery/client/integration/jei" {
    export class $RequirementDisplayInfo implements $IDisplayInfo {
        setClickAction(arg0: $IDisplayInfo$ClickAction_): void;
        setItemIcon(arg0: $ItemStack_): $RequirementDisplayInfo;
        setTextureIcon(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number): $RequirementDisplayInfo;
        setSpriteIcon(arg0: $ResourceLocation_, arg1: $ResourceLocation_): $IDisplayInfo;
        handleClick(arg0: $CustomMachine, arg1: $IMachineRecipe, arg2: number): boolean;
        renderIcon(arg0: $GuiGraphics, arg1: number): void;
        getTooltips(): $List<$Pair<$Component, $IDisplayInfo$TooltipPredicate>>;
        addTooltip(arg0: $Component_, arg1: $IDisplayInfo$TooltipPredicate_): $RequirementDisplayInfo;
        shouldRender(): boolean;
        hasClickAction(): boolean;
        setItemIcon(arg0: $Item_): $IDisplayInfo;
        setTextureIcon(arg0: $ResourceLocation_): $IDisplayInfo;
        setTextureIcon(arg0: $ResourceLocation_, arg1: number, arg2: number): $IDisplayInfo;
        addTooltip(arg0: $Component_): $IDisplayInfo;
        constructor();
        set clickAction(value: $IDisplayInfo$ClickAction_);
        get tooltips(): $List<$Pair<$Component, $IDisplayInfo$TooltipPredicate>>;
    }
}
