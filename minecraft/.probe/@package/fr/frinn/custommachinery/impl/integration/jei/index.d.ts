import { $IGuiElement } from "@package/fr/frinn/custommachinery/api/guielement";
import { $IJeiHelpers } from "@package/mezz/jei/api/helpers";
import { $AbstractGuiElementWidget } from "@package/fr/frinn/custommachinery/impl/guielement";
import { $IClickableIngredient } from "@package/mezz/jei/api/runtime";

declare module "@package/fr/frinn/custommachinery/impl/integration/jei" {
    export class $WidgetToJeiIngredientRegistry$IngredientGetter<E extends $IGuiElement, T> {
    }
    export interface $WidgetToJeiIngredientRegistry$IngredientGetter<E extends $IGuiElement, T> {
        getIngredient(arg0: $AbstractGuiElementWidget<E>, arg1: number, arg2: number, arg3: $IJeiHelpers): $IClickableIngredient<T>;
    }
    /**
     * Values that may be interpreted as {@link $WidgetToJeiIngredientRegistry$IngredientGetter}.
     */
    export type $WidgetToJeiIngredientRegistry$IngredientGetter_<E, T> = ((arg0: $AbstractGuiElementWidget<E>, arg1: number, arg2: number, arg3: $IJeiHelpers) => $IClickableIngredient<T>);
}
