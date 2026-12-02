import { $Record } from "@package/java/lang";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";

declare module "@package/mezz/jei/api/ingredients/rendering" {
    export class $IIngredientRenderContext {
        static ICON: $IIngredientRenderContext;
        static INGREDIENT: $IIngredientRenderContext;
    }
    export interface $IIngredientRenderContext {
        renderDecorations(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $IIngredientRenderContext}.
     */
    export type $IIngredientRenderContext_ = (() => boolean);
    export class $IIngredientDecorator<T> {
    }
    export interface $IIngredientDecorator<T> {
        render(arg0: $GuiGraphics, arg1: T, arg2: number, arg3: number, arg4: $IIngredientRenderContext_): void;
    }
    /**
     * Values that may be interpreted as {@link $IIngredientDecorator}.
     */
    export type $IIngredientDecorator_<T> = ((arg0: $GuiGraphics, arg1: T, arg2: number, arg3: number, arg4: $IIngredientRenderContext) => void);
    export class $BatchRenderElement<T> extends $Record {
        x(): number;
        y(): number;
        ingredient(): T;
        constructor(ingredient: T, x: number, y: number);
    }
    /**
     * Values that may be interpreted as {@link $BatchRenderElement}.
     */
    export type $BatchRenderElement_<T> = { y?: number, ingredient?: any, x?: number,  } | [y?: number, ingredient?: any, x?: number, ];
}
