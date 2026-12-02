import { $ITooltipBuilder } from "@package/mezz/jei/api/gui/builder";
import { $Rect2i } from "@package/net/minecraft/client/renderer";
import { $ItemStack } from "@package/net/minecraft/world/item";
import { $IIngredientType_ } from "@package/mezz/jei/api/ingredients";
import { $RecipeSlotUnderMouse, $IJeiInputHandler } from "@package/mezz/jei/api/gui/inputs";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $IRecipeSlotDrawable, $IRecipeSlotsView } from "@package/mezz/jei/api/gui/ingredient";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $List } from "@package/java/util";
import { $IRecipeWidget } from "@package/mezz/jei/api/gui/widgets";
import { $IRecipeCategory } from "@package/mezz/jei/api/recipe/category";
export * as buttons from "@package/mezz/jei/api/gui/buttons";
export * as drawable from "@package/mezz/jei/api/gui/drawable";
export * as builder from "@package/mezz/jei/api/gui/builder";
export * as handlers from "@package/mezz/jei/api/gui/handlers";
export * as widgets from "@package/mezz/jei/api/gui/widgets";
export * as inputs from "@package/mezz/jei/api/gui/inputs";
export * as ingredient from "@package/mezz/jei/api/gui/ingredient";
export * as placement from "@package/mezz/jei/api/gui/placement";

declare module "@package/mezz/jei/api/gui" {
    export class $IRecipeLayoutDrawable<R> {
    }
    export interface $IRecipeLayoutDrawable<R> {
        getRecipeSlotsView(): $IRecipeSlotsView;
        getRecipe(): R;
        getInputHandler(): $IJeiInputHandler;
        getIngredientUnderMouse<T>(arg0: number, arg1: number, arg2: $IIngredientType_<T>): (T) | undefined;
        getSourceRecipeIds(): $List<$ResourceLocation>;
        getRecipeBookmarkButtonArea(): $Rect2i;
        getRecipeTransferButtonArea(): $Rect2i;
        /**
         * @deprecated
         */
        getRecipeSlotUnderMouse(arg0: number, arg1: number): ($IRecipeSlotDrawable) | undefined;
        getItemStackUnderMouse(arg0: number, arg1: number): ($ItemStack) | undefined;
        getRectWithBorder(): $Rect2i;
        getSideButtonArea(arg0: number): $Rect2i;
        drawOverlays(arg0: $GuiGraphics, arg1: number, arg2: number): void;
        getWidgets(): $List<$IRecipeWidget>;
        getRecipeCategory(): $IRecipeCategory<R>;
        tick(): void;
        getRect(): $Rect2i;
        isMouseOver(arg0: number, arg1: number): boolean;
        setPosition(arg0: number, arg1: number): void;
        isShapeless(): boolean;
        drawRecipe(arg0: $GuiGraphics, arg1: number, arg2: number): void;
        getTooltip(arg0: $ITooltipBuilder, arg1: number, arg2: number): void;
        getSlotUnderMouse(arg0: number, arg1: number): ($RecipeSlotUnderMouse) | undefined;
        get recipeSlotsView(): $IRecipeSlotsView;
        get recipe(): R;
        get inputHandler(): $IJeiInputHandler;
        get sourceRecipeIds(): $List<$ResourceLocation>;
        get recipeBookmarkButtonArea(): $Rect2i;
        get recipeTransferButtonArea(): $Rect2i;
        get rectWithBorder(): $Rect2i;
        get widgets(): $List<$IRecipeWidget>;
        get recipeCategory(): $IRecipeCategory<R>;
        get rect(): $Rect2i;
        get shapeless(): boolean;
    }
    export class $ITickTimer {
    }
    export interface $ITickTimer {
        getValue(): number;
        getMaxValue(): number;
        get value(): number;
        get maxValue(): number;
    }
}
