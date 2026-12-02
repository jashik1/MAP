import { $TagKey } from "@package/net/minecraft/tags";
import { $Item$TooltipContext, $ItemStack, $TooltipFlag } from "@package/net/minecraft/world/item";
import { $Component } from "@package/net/minecraft/network/chat";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $Minecraft } from "@package/net/minecraft/client";
import { $List, $Collection_, $List_ } from "@package/java/util";
import { $ITooltipBuilder } from "@package/mezz/jei/api/gui/builder";
import { $Stream } from "@package/java/util/stream";
import { $RecipeIngredientRole, $RecipeIngredientRole_ } from "@package/mezz/jei/api/recipe";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $BatchRenderElement_, $IIngredientRenderContext_ } from "@package/mezz/jei/api/ingredients/rendering";
import { $UidContext_ } from "@package/mezz/jei/api/ingredients/subtypes";
import { $Object, $Iterable, $Class } from "@package/java/lang";
import { $Font, $GuiGraphics } from "@package/net/minecraft/client/gui";
export * as rendering from "@package/mezz/jei/api/ingredients/rendering";
export * as subtypes from "@package/mezz/jei/api/ingredients/subtypes";

declare module "@package/mezz/jei/api/ingredients" {
    export class $IIngredientRenderer<T> {
    }
    export interface $IIngredientRenderer<T> {
        getWidth(): number;
        getHeight(): number;
        /**
         * @deprecated
         */
        renderBatch(arg0: $GuiGraphics, arg1: $List_<$BatchRenderElement_<T>>): void;
        renderBatch(arg0: $GuiGraphics, arg1: $List_<$BatchRenderElement_<T>>, arg2: $IIngredientRenderContext_): void;
        getFontRenderer(arg0: $Minecraft, arg1: T): $Font;
        /**
         * @deprecated
         */
        render(arg0: $GuiGraphics, arg1: T): void;
        /**
         * @deprecated
         */
        render(arg0: $GuiGraphics, arg1: T, arg2: number, arg3: number): void;
        render(arg0: $GuiGraphics, arg1: T, arg2: number, arg3: number, arg4: $IIngredientRenderContext_): void;
        getTooltip(arg0: T, arg1: $Item$TooltipContext, arg2: $Player, arg3: $TooltipFlag): $List<$Component>;
        /**
         * @deprecated
         */
        getTooltip(arg0: T, arg1: $TooltipFlag): $List<$Component>;
        getTooltip(arg0: $ITooltipBuilder, arg1: T, arg2: $Item$TooltipContext, arg3: $Player, arg4: $TooltipFlag): void;
        /**
         * @deprecated
         */
        getTooltip(arg0: $ITooltipBuilder, arg1: T, arg2: $TooltipFlag): void;
        get width(): number;
        get height(): number;
    }
    export class $IIngredientSupplier {
    }
    export interface $IIngredientSupplier {
        getIngredients(arg0: $RecipeIngredientRole_): $List<$ITypedIngredient<never>>;
    }
    /**
     * Values that may be interpreted as {@link $IIngredientSupplier}.
     */
    export type $IIngredientSupplier_ = ((arg0: $RecipeIngredientRole) => $List_<$ITypedIngredient<never>>);
    export class $ITypedIngredient<T> {
    }
    export interface $ITypedIngredient<T> {
        getIngredient(): T;
        getIngredient<V>(arg0: $IIngredientType_<V>): (V) | undefined;
        castToItemStackType(): $ITypedIngredient<$ItemStack>;
        getCastIngredient<V>(arg0: $IIngredientType_<V>): V;
        cast<V>(arg0: $IIngredientType_<V>): $ITypedIngredient<V>;
        getType(): $IIngredientType<T>;
        normalize(arg0: $IIngredientHelper<T>): $ITypedIngredient<T>;
        getItemStack(): ($ItemStack) | undefined;
        getBaseIngredient<B>(arg0: $IIngredientTypeWithSubtypes<B, T>): B;
        get type(): $IIngredientType<T>;
        get itemStack(): ($ItemStack) | undefined;
    }
    export class $IIngredientTypeWithSubtypes<B, I> {
    }
    export interface $IIngredientTypeWithSubtypes<B, I> extends $IIngredientType<I> {
        getIngredientClass(): $Class<I>;
        getDefaultIngredient(arg0: B): I;
        getIngredientBaseClass(): $Class<B>;
        getBase(arg0: I): B;
        get ingredientClass(): $Class<I>;
        get ingredientBaseClass(): $Class<B>;
    }
    export class $IIngredientType<T> {
    }
    export interface $IIngredientType<T> {
        getIngredientClass(): $Class<T>;
        castIngredient(arg0: $Object): (T) | undefined;
        getCastIngredient(arg0: $Object): T;
        getRepresentativeIngredient(): (T) | undefined;
        getUid(): string;
        get ingredientClass(): $Class<T>;
        get representativeIngredient(): (T) | undefined;
        get uid(): string;
    }
    /**
     * Values that may be interpreted as {@link $IIngredientType}.
     */
    export type $IIngredientType_<T> = (() => $Class<T>);
    export class $IIngredientHelper<V> {
    }
    export interface $IIngredientHelper<V> {
        getCheatItemStack(arg0: V): $ItemStack;
        getTagStream(arg0: V): $Stream<$ResourceLocation>;
        hasSubtypes(arg0: V): boolean;
        getDisplayModId(arg0: V): string;
        copyIngredient(arg0: V): V;
        /**
         * @deprecated
         */
        getWildcardId(arg0: V): string;
        getGroupingUid(arg0: $ITypedIngredient<V>): $Object;
        getGroupingUid(arg0: V): $Object;
        getIngredientType(): $IIngredientType<V>;
        /**
         * @deprecated
         */
        getTagEquivalent(arg0: $Collection_<V>): ($ResourceLocation) | undefined;
        getErrorInfo(arg0: V): string;
        isHiddenFromRecipeViewersByTags(arg0: V): boolean;
        isHiddenFromRecipeViewersByTags(arg0: $ITypedIngredient<V>): boolean;
        getDisplayName(arg0: V): string;
        /**
         * @deprecated
         */
        getUniqueId(arg0: V, arg1: $UidContext_): string;
        getUid(arg0: $ITypedIngredient<V>, arg1: $UidContext_): $Object;
        getUid(arg0: V, arg1: $UidContext_): $Object;
        getResourceLocation(arg0: V): $ResourceLocation;
        getColors(arg0: V): $Iterable<number>;
        copyWithAmount(arg0: V, arg1: number): V;
        getAmount(arg0: V): number;
        getTagKeyEquivalent(arg0: $Collection_<V>): ($TagKey<never>) | undefined;
        isIngredientOnServer(arg0: V): boolean;
        normalizeIngredient(arg0: V): V;
        isValidIngredient(arg0: V): boolean;
        get ingredientType(): $IIngredientType<V>;
    }
}
