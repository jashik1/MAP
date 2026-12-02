import { $Level_ } from "@package/net/minecraft/world/level";
import { $MultiBufferSource$BufferSource, $RenderType } from "@package/net/minecraft/client/renderer";
import { $ModularGui } from "@package/codechicken/lib/gui/modular";
import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $Component_, $Style, $Component, $FormattedText } from "@package/net/minecraft/network/chat";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $Minecraft } from "@package/net/minecraft/client";
import { $List, $List_ } from "@package/java/util";
import { $GuiElement } from "@package/codechicken/lib/gui/modular/elements";
import { $FormattedCharSequence_ } from "@package/net/minecraft/util";
import { $Supplier_, $Supplier } from "@package/java/util/function";
import { $Material } from "@package/codechicken/lib/gui/modular/sprite";
import { $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $TooltipComponent } from "@package/net/minecraft/world/inventory/tooltip";
import { $PoseStack } from "@package/com/mojang/blaze3d/vertex";
import { $ClientTooltipPositioner_ } from "@package/net/minecraft/client/gui/screens/inventory/tooltip";
import { $TextureAtlasSprite } from "@package/net/minecraft/client/renderer/texture";
import { $Runnable_, $Enum } from "@package/java/lang";
import { $Font, $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $Borders, $Rectangle } from "@package/codechicken/lib/gui/modular/lib/geometry";
export * as geometry from "@package/codechicken/lib/gui/modular/lib/geometry";
export * as container from "@package/codechicken/lib/gui/modular/lib/container";

declare module "@package/codechicken/lib/gui/modular/lib" {
    export class $Constraints$LayoutPos extends $Enum<$Constraints$LayoutPos> {
        static values(): $Constraints$LayoutPos[];
        static valueOf(arg0: string): $Constraints$LayoutPos;
        static TOP_LEFT: $Constraints$LayoutPos;
        static BOTTOM_CENTER: $Constraints$LayoutPos;
        static TOP_CENTER: $Constraints$LayoutPos;
        static BOTTOM_RIGHT: $Constraints$LayoutPos;
        static TOP_RIGHT: $Constraints$LayoutPos;
        static MIDDLE_RIGHT: $Constraints$LayoutPos;
        static BOTTOM_LEFT: $Constraints$LayoutPos;
        static MIDDLE_LEFT: $Constraints$LayoutPos;
    }
    /**
     * Values that may be interpreted as {@link $Constraints$LayoutPos}.
     */
    export type $Constraints$LayoutPos_ = "top_left" | "top_center" | "top_right" | "middle_right" | "middle_left" | "bottom_right" | "bottom_center" | "bottom_left";
    export class $GuiRender$RenderWrapper extends $GuiGraphics {
        static MIN_GUI_Z: number;
        static MAX_GUI_Z: number;
    }
    export class $TooltipHandler<T extends $TooltipHandler<T>> {
    }
    export interface $TooltipHandler<T extends $TooltipHandler<T>> {
        getTooltipDelay(): number;
        setTooltipSingle(arg0: $Component_): T;
        setTooltipSingle(arg0: $Supplier_<$Component>): T;
        renderTooltip(arg0: $GuiRender, arg1: number, arg2: number): boolean;
        setTooltipDelay(arg0: number): T;
        setTooltip(...arg0: $Component_[]): T;
        setTooltip(arg0: $List_<$Component_>): T;
        setTooltip(arg0: $Supplier_<$List<$Component>>): T;
        setTooltip(arg0: $Supplier_<$List<$Component>>, arg1: number): T;
        getTooltip(): $Supplier<$List<$Component>>;
    }
    export class $ElementEvents {
    }
    export interface $ElementEvents {
        blockMouseEvents(): boolean;
        getChildren(): $List<$GuiElement<never>>;
        keyReleased(arg0: number, arg1: number, arg2: number): boolean;
        keyReleased(arg0: number, arg1: number, arg2: number, arg3: boolean): boolean;
        mouseScrolled(arg0: number, arg1: number, arg2: number, arg3: number): boolean;
        mouseScrolled(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): boolean;
        mouseReleased(arg0: number, arg1: number, arg2: number, arg3: boolean): boolean;
        mouseReleased(arg0: number, arg1: number, arg2: number): boolean;
        mouseClicked(arg0: number, arg1: number, arg2: number): boolean;
        mouseClicked(arg0: number, arg1: number, arg2: number, arg3: boolean): boolean;
        keyPressed(arg0: number, arg1: number, arg2: number, arg3: boolean): boolean;
        keyPressed(arg0: number, arg1: number, arg2: number): boolean;
        charTyped(arg0: string, arg1: number, arg2: boolean): boolean;
        charTyped(arg0: string, arg1: number): boolean;
        mouseMoved(arg0: number, arg1: number): void;
        get children(): $List<$GuiElement<never>>;
    }
    /**
     * Values that may be interpreted as {@link $ElementEvents}.
     */
    export type $ElementEvents_ = (() => $List_<$GuiElement<never>>);
    export class $GuiRender {
        popScissor(): void;
        drawScrollingString(arg0: $Component_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: boolean): void;
        drawScrollingString(arg0: $Component_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void;
        renderComponentHoverEffect(arg0: $Style, arg1: number, arg2: number): void;
        renderItemDecorations(arg0: $ItemStack_, arg1: number, arg2: number, arg3: number): void;
        renderItemDecorations(arg0: $ItemStack_, arg1: number, arg2: number, arg3: string): void;
        renderItemDecorations(arg0: $ItemStack_, arg1: number, arg2: number, arg3: number, arg4: string): void;
        renderItemDecorations(arg0: $ItemStack_, arg1: number, arg2: number): void;
        static texColType(arg0: $ResourceLocation_): $RenderType;
        texRect(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number): void;
        texRect(arg0: $Material, arg1: $Rectangle, arg2: number, arg3: number, arg4: number, arg5: number): void;
        texRect(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        texRect(arg0: $Material, arg1: $Rectangle, arg2: number): void;
        texRect(arg0: $Material, arg1: $Rectangle): void;
        texRect(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        texRect(arg0: $Material, arg1: number, arg2: $Rectangle, arg3: number): void;
        texRect(arg0: $Material, arg1: number, arg2: $Rectangle, arg3: number, arg4: number, arg5: number, arg6: number): void;
        texRect(arg0: $Material, arg1: number, arg2: $Rectangle): void;
        texRect(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        texRect(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): void;
        texRect(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        pushScissor(arg0: number, arg1: number, arg2: number, arg3: number): void;
        toolTipBackground(arg0: number, arg1: number, arg2: number, arg3: number): void;
        toolTipBackground(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        toolTipBackground(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: boolean): void;
        dynamicTex(arg0: $Material, arg1: $Rectangle, arg2: $Borders, arg3: number): void;
        dynamicTex(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): void;
        dynamicTex(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number, arg11: number, arg12: number): void;
        dynamicTex(arg0: $Material, arg1: $Rectangle, arg2: number, arg3: number, arg4: number, arg5: number): void;
        dynamicTex(arg0: $Material, arg1: $Rectangle, arg2: $Borders): void;
        dynamicTex(arg0: $Material, arg1: $Rectangle, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        dynamicTex(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        static midColour(arg0: number, arg1: number): number;
        shadedRect(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        shadedRect(arg0: $Rectangle, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        shadedRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void;
        shadedRect(arg0: $Rectangle, arg1: number, arg2: number, arg3: number, arg4: number): void;
        shadedRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): void;
        borderRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        borderRect(arg0: $Rectangle, arg1: number, arg2: number, arg3: number): void;
        borderRect(arg0: $RenderType, arg1: $Rectangle, arg2: number, arg3: number, arg4: number): void;
        borderRect(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void;
        static mixColours(arg0: number, arg1: number): number;
        static mixColours(arg0: number, arg1: number, arg2: boolean): number;
        static isInRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): boolean;
        static isInRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): boolean;
        pushScissorRect(arg0: number, arg1: number, arg2: number, arg3: number): void;
        pushScissorRect(arg0: $Rectangle): void;
        static convert(arg0: $GuiGraphics): $GuiRender;
        flush(): void;
        fill(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        fill(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void;
        mc(): $Minecraft;
        buffers(): $MultiBufferSource$BufferSource;
        setColor(arg0: number, arg1: number, arg2: number, arg3: number): void;
        rect(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        rect(arg0: $Rectangle, arg1: number): void;
        rect(arg0: $RenderType, arg1: $Rectangle, arg2: number): void;
        rect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): void;
        shadedFill(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        shadedFill(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): void;
        shadedFill(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void;
        spriteRect(arg0: $RenderType, arg1: $Rectangle, arg2: $TextureAtlasSprite, arg3: number): void;
        spriteRect(arg0: $RenderType, arg1: $Rectangle, arg2: $TextureAtlasSprite, arg3: number, arg4: number, arg5: number, arg6: number): void;
        spriteRect(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite): void;
        spriteRect(arg0: $RenderType, arg1: $Rectangle, arg2: $TextureAtlasSprite): void;
        spriteRect(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: $TextureAtlasSprite, arg7: number, arg8: number, arg9: number, arg10: number): void;
        spriteRect(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: $TextureAtlasSprite, arg7: number): void;
        spriteRect(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: $TextureAtlasSprite): void;
        spriteRect(arg0: $RenderType, arg1: $Rectangle, arg2: number, arg3: $TextureAtlasSprite, arg4: number, arg5: number, arg6: number, arg7: number): void;
        spriteRect(arg0: $RenderType, arg1: $Rectangle, arg2: number, arg3: $TextureAtlasSprite, arg4: number): void;
        spriteRect(arg0: $RenderType, arg1: $Rectangle, arg2: number, arg3: $TextureAtlasSprite): void;
        spriteRect(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number): void;
        spriteRect(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number, arg7: number, arg8: number, arg9: number): void;
        tileSprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number): void;
        tileSprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number, arg11: number): void;
        tileSprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number, arg7: number, arg8: number): void;
        tileSprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number, arg7: number, arg8: number, arg9: number): void;
        batchDraw(arg0: $Runnable_): void;
        borderFill(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        borderFill(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void;
        static texType(arg0: $ResourceLocation_): $RenderType;
        sprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: $TextureAtlasSprite): void;
        sprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: $TextureAtlasSprite, arg7: number): void;
        sprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: $TextureAtlasSprite, arg7: number, arg8: number, arg9: number, arg10: number): void;
        sprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite): void;
        sprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number, arg7: number, arg8: number, arg9: number): void;
        sprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number): void;
        toolTipWithImage(arg0: $List_<$Component_>, arg1: ($TooltipComponent) | undefined, arg2: $ItemStack_, arg3: number, arg4: number): void;
        toolTipWithImage(arg0: $List_<$Component_>, arg1: ($TooltipComponent) | undefined, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void;
        toolTipWithImage(arg0: $List_<$Component_>, arg1: ($TooltipComponent) | undefined, arg2: number, arg3: number): void;
        toolTipWithImage(arg0: $List_<$Component_>, arg1: ($TooltipComponent) | undefined, arg2: $ItemStack_, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): void;
        tex(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        tex(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        tex(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number): void;
        tex(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number): void;
        tex(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        tex(arg0: $Material, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        font(): $Font;
        drawString(arg0: string, arg1: number, arg2: number, arg3: number, arg4: boolean): number;
        drawString(arg0: $FormattedCharSequence_, arg1: number, arg2: number, arg3: number): number;
        drawString(arg0: $FormattedCharSequence_, arg1: number, arg2: number, arg3: number, arg4: boolean): number;
        drawString(arg0: string, arg1: number, arg2: number, arg3: number): number;
        drawString(arg0: $Component_, arg1: number, arg2: number, arg3: number, arg4: boolean): number;
        drawString(arg0: $Component_, arg1: number, arg2: number, arg3: number): number;
        renderItem(arg0: $ItemStack_, arg1: number, arg2: number, arg3: number, arg4: number): void;
        renderItem(arg0: $ItemStack_, arg1: number, arg2: number, arg3: number): void;
        renderItem(arg0: $ItemStack_, arg1: number, arg2: number): void;
        renderItem(arg0: $LivingEntity, arg1: $ItemStack_, arg2: number, arg3: number, arg4: number): void;
        renderItem(arg0: $LivingEntity, arg1: $ItemStack_, arg2: number, arg3: number, arg4: number, arg5: number): void;
        renderItem(arg0: $LivingEntity, arg1: $Level_, arg2: $ItemStack_, arg3: number, arg4: number, arg5: number, arg6: number): void;
        renderTooltip(arg0: $List_<$FormattedCharSequence_>, arg1: number, arg2: number): void;
        renderTooltip(arg0: $ItemStack_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        renderTooltip(arg0: $Component_, arg1: number, arg2: number): void;
        renderTooltip(arg0: $Component_, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        renderTooltip(arg0: $List_<$FormattedCharSequence_>, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        renderTooltip(arg0: $List_<$FormattedCharSequence_>, arg1: $ClientTooltipPositioner_, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number): void;
        renderTooltip(arg0: $ItemStack_, arg1: number, arg2: number): void;
        componentTooltip(arg0: $List_<$FormattedText>, arg1: number, arg2: number, arg3: $ItemStack_): void;
        componentTooltip(arg0: $List_<$Component_>, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        componentTooltip(arg0: $List_<$FormattedText>, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: $ItemStack_): void;
        componentTooltip(arg0: $List_<$FormattedText>, arg1: number, arg2: number): void;
        partialSprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number, arg11: number, arg12: number, arg13: number): void;
        partialSprite(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number): void;
        gradientFillV(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        gradientFillV(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        gradientFillH(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): void;
        gradientFillH(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;
        shadedFillInternal(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        partialSpriteTex(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number, arg11: number, arg12: number, arg13: number): void;
        partialSpriteTex(arg0: $RenderType, arg1: number, arg2: number, arg3: number, arg4: number, arg5: $TextureAtlasSprite, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number): void;
        overrideFont(arg0: $Font): void;
        /**
         * @deprecated
         */
        guiGraphicsWrapper(): $GuiRender$RenderWrapper;
        drawWordWrap(arg0: $FormattedText, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: number): void;
        drawWordWrap(arg0: $FormattedText, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean): void;
        drawWordWrap(arg0: $FormattedText, arg1: number, arg2: number, arg3: number, arg4: number): void;
        renderFakeItem(arg0: $ItemStack_, arg1: number, arg2: number, arg3: number): void;
        renderFakeItem(arg0: $ItemStack_, arg1: number, arg2: number): void;
        drawCenteredString(arg0: string, arg1: number, arg2: number, arg3: number): void;
        drawCenteredString(arg0: $FormattedCharSequence_, arg1: number, arg2: number, arg3: number, arg4: boolean): void;
        drawCenteredString(arg0: $Component_, arg1: number, arg2: number, arg3: number): void;
        drawCenteredString(arg0: string, arg1: number, arg2: number, arg3: number, arg4: boolean): void;
        drawCenteredString(arg0: $Component_, arg1: number, arg2: number, arg3: number, arg4: boolean): void;
        drawCenteredString(arg0: $FormattedCharSequence_, arg1: number, arg2: number, arg3: number): void;
        pose(): $PoseStack;
        guiWidth(): number;
        guiHeight(): number;
        static SOLID: $RenderType;
        constructor(arg0: $Minecraft, arg1: $PoseStack, arg2: $MultiBufferSource$BufferSource);
        constructor(arg0: $Minecraft, arg1: $MultiBufferSource$BufferSource);
    }
    export class $GuiProvider {
    }
    export interface $GuiProvider {
        createRootElement(arg0: $ModularGui): $GuiElement<never>;
        buildGui(arg0: $ModularGui): void;
    }
    /**
     * Values that may be interpreted as {@link $GuiProvider}.
     */
    export type $GuiProvider_ = ((arg0: $ModularGui) => void);
    export class $ForegroundRender {
    }
    export interface $ForegroundRender {
        renderForeground(arg0: $GuiRender, arg1: number, arg2: number, arg3: number): void;
        getForegroundDepth(): number;
        get foregroundDepth(): number;
    }
    /**
     * Values that may be interpreted as {@link $ForegroundRender}.
     */
    export type $ForegroundRender_ = ((arg0: $GuiRender, arg1: number, arg2: number, arg3: number) => void);
}
