import { $Event } from "@package/net/neoforged/bus/api";
import { $Item_, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $Pair } from "@package/com/mojang/datafixers/util";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $IJeiHelpers } from "@package/mezz/jei/api/helpers";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $List, $Map } from "@package/java/util";
import { $IMachineRecipe } from "@package/fr/frinn/custommachinery/api/crafting";
import { $ICustomMachine } from "@package/fr/frinn/custommachinery/api/machine";
import { $GuiElementType, $IGuiElement, $GuiElementType_, $IComponentGuiElement } from "@package/fr/frinn/custommachinery/api/guielement";
import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $IRecipeLayoutBuilder } from "@package/mezz/jei/api/gui/builder";
import { $WidgetToJeiIngredientRegistry$IngredientGetter_, $WidgetToJeiIngredientRegistry$IngredientGetter } from "@package/fr/frinn/custommachinery/impl/integration/jei";
import { $IMachineComponentManager, $IMachineComponentTemplate } from "@package/fr/frinn/custommachinery/api/component";
import { $RecipeIngredientRole } from "@package/mezz/jei/api/recipe";
import { $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $RequirementIOMode_ } from "@package/fr/frinn/custommachinery/api/requirement";
import { $IModBusEvent } from "@package/net/neoforged/fml/event";

declare module "@package/fr/frinn/custommachinery/api/integration/jei" {
    export class $IDisplayInfo$ClickAction {
    }
    export interface $IDisplayInfo$ClickAction {
        handleClick(arg0: $ICustomMachine, arg1: $IMachineRecipe, arg2: number): void;
    }
    /**
     * Values that may be interpreted as {@link $IDisplayInfo$ClickAction}.
     */
    export type $IDisplayInfo$ClickAction_ = ((arg0: $ICustomMachine, arg1: $IMachineRecipe, arg2: number) => void);
    export class $RegisterGuiElementJEIRendererEvent extends $Event implements $IModBusEvent {
        register<E extends $IGuiElement>(arg0: $GuiElementType_<E>, arg1: $IJEIElementRenderer_<E>): void;
        getRenderers(): $Map<$GuiElementType<never>, $IJEIElementRenderer<never>>;
        constructor();
        get renderers(): $Map<$GuiElementType<never>, $IJEIElementRenderer<never>>;
    }
    export class $DisplayInfoTemplate {
        build(arg0: $IDisplayInfo): void;
        item(arg0: $ItemStack_): $DisplayInfoTemplate;
        sprite(arg0: $ResourceLocation_, arg1: $ResourceLocation_): $DisplayInfoTemplate;
        texture(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number): $DisplayInfoTemplate;
        texture(arg0: $ResourceLocation_, arg1: number, arg2: number): $DisplayInfoTemplate;
        texture(arg0: $ResourceLocation_): $DisplayInfoTemplate;
        getTooltips(): $List<$Pair<$Component, $IDisplayInfo$TooltipPredicate>>;
        tooltip(arg0: $Component_): $DisplayInfoTemplate;
        tooltip(arg0: $Component_, arg1: $IDisplayInfo$TooltipPredicate_): $DisplayInfoTemplate;
        static CODEC: $NamedCodec<$DisplayInfoTemplate>;
        static TOOLTIPS: $NamedCodec<$Pair<$Component, $IDisplayInfo$TooltipPredicate>>;
        static EMPTY: $DisplayInfoTemplate;
        constructor();
        get tooltips(): $List<$Pair<$Component, $IDisplayInfo$TooltipPredicate>>;
    }
    export class $IDisplayInfo$TooltipPredicate {
        static CODEC: $NamedCodec<$IDisplayInfo$TooltipPredicate>;
        static CREATIVE: $IDisplayInfo$TooltipPredicate;
        static ALWAYS: $IDisplayInfo$TooltipPredicate;
        static ADVANCED: $IDisplayInfo$TooltipPredicate;
    }
    export interface $IDisplayInfo$TooltipPredicate {
        shouldDisplay(arg0: $Player, arg1: boolean): boolean;
    }
    /**
     * Values that may be interpreted as {@link $IDisplayInfo$TooltipPredicate}.
     */
    export type $IDisplayInfo$TooltipPredicate_ = ((arg0: $Player, arg1: boolean) => boolean);
    export class $IJEIIngredientWrapper<T> {
    }
    export interface $IJEIIngredientWrapper<T> {
        setupRecipe(arg0: $IRecipeLayoutBuilder, arg1: number, arg2: number, arg3: $IGuiElement, arg4: $IRecipeHelper): boolean;
        roleFromMode(arg0: $RequirementIOMode_): $RecipeIngredientRole;
    }
    /**
     * Values that may be interpreted as {@link $IJEIIngredientWrapper}.
     */
    export type $IJEIIngredientWrapper_<T> = ((arg0: $IRecipeLayoutBuilder, arg1: number, arg2: number, arg3: $IGuiElement, arg4: $IRecipeHelper) => boolean);
    export class $IDisplayInfo {
    }
    export interface $IDisplayInfo {
        setClickAction(arg0: $IDisplayInfo$ClickAction_): void;
        setItemIcon(arg0: $Item_): $IDisplayInfo;
        setItemIcon(arg0: $ItemStack_): $IDisplayInfo;
        setTextureIcon(arg0: $ResourceLocation_, arg1: number, arg2: number, arg3: number, arg4: number): $IDisplayInfo;
        setTextureIcon(arg0: $ResourceLocation_): $IDisplayInfo;
        setTextureIcon(arg0: $ResourceLocation_, arg1: number, arg2: number): $IDisplayInfo;
        setSpriteIcon(arg0: $ResourceLocation_, arg1: $ResourceLocation_): $IDisplayInfo;
        addTooltip(arg0: $Component_): $IDisplayInfo;
        addTooltip(arg0: $Component_, arg1: $IDisplayInfo$TooltipPredicate_): $IDisplayInfo;
        set clickAction(value: $IDisplayInfo$ClickAction_);
    }
    export class $IRecipeHelper {
    }
    export interface $IRecipeHelper {
        getJeiHelpers(): $IJeiHelpers;
        getComponentForElement(arg0: $IComponentGuiElement<never>): ($IMachineComponentTemplate<never>) | undefined;
        getMachine(): $ICustomMachine;
        getDummyManager(): $IMachineComponentManager;
        get jeiHelpers(): $IJeiHelpers;
        get machine(): $ICustomMachine;
        get dummyManager(): $IMachineComponentManager;
    }
    export class $IJEIElementRenderer<T extends $IGuiElement> {
    }
    export interface $IJEIElementRenderer<T extends $IGuiElement> {
        isHoveredInJei(arg0: T, arg1: number, arg2: number, arg3: number, arg4: number): boolean;
        renderElementInJEI(arg0: $GuiGraphics, arg1: T, arg2: $IMachineRecipe, arg3: number, arg4: number): void;
        getJEITooltips(arg0: T, arg1: $IMachineRecipe): $List<$Component>;
    }
    /**
     * Values that may be interpreted as {@link $IJEIElementRenderer}.
     */
    export type $IJEIElementRenderer_<T> = ((arg0: $GuiGraphics, arg1: T, arg2: $IMachineRecipe, arg3: number, arg4: number) => void);
    export class $RegisterWidgetToJeiIngredientGetterEvent extends $Event implements $IModBusEvent {
        register<E extends $IGuiElement>(arg0: $GuiElementType_<E>, arg1: $WidgetToJeiIngredientRegistry$IngredientGetter_<E, never>): void;
        getIngredientGetters(): $Map<$GuiElementType<never>, $WidgetToJeiIngredientRegistry$IngredientGetter<never, never>>;
        constructor();
        get ingredientGetters(): $Map<$GuiElementType<never>, $WidgetToJeiIngredientRegistry$IngredientGetter<never, never>>;
    }
}
