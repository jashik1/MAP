import { $Codec } from "@package/com/mojang/serialization";
import { $Rect2i } from "@package/net/minecraft/client/renderer";
import { $ItemStack } from "@package/net/minecraft/world/item";
import { $Component } from "@package/net/minecraft/network/chat";
import { $IGhostIngredientHandler, $IGuiProperties, $IGuiClickableArea } from "@package/mezz/jei/api/gui/handlers";
import { $ScreenRectangle } from "@package/net/minecraft/client/gui/navigation";
import { $IJeiHelpers } from "@package/mezz/jei/api/helpers";
import { $ButtonSnapshot } from "@package/mezz/jei/api/gui/buttons";
import { $IJeiConfigManager } from "@package/mezz/jei/api/runtime/config";
import { $InputConstants$Key } from "@package/com/mojang/blaze3d/platform";
import { $List, $Collection_, $List_, $Collection, $Set } from "@package/java/util";
import { $IRecipeTransferManager } from "@package/mezz/jei/api/recipe/transfer";
import { $IRecipeCategory } from "@package/mezz/jei/api/recipe/category";
import { $IClickableIngredientFactory } from "@package/mezz/jei/api/gui/builder";
import { $Stream } from "@package/java/util/stream";
import { $IIngredientType_, $IIngredientTypeWithSubtypes, $IIngredientType, $IIngredientHelper, $IIngredientRenderer, $ITypedIngredient } from "@package/mezz/jei/api/ingredients";
import { $Screen } from "@package/net/minecraft/client/gui/screens";
import { $AbstractContainerScreen } from "@package/net/minecraft/client/gui/screens/inventory";
import { $IRecipeManager, $RecipeType, $IFocus } from "@package/mezz/jei/api/recipe";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $IIngredientDecorator } from "@package/mezz/jei/api/ingredients/rendering";
import { $UidContext_ } from "@package/mezz/jei/api/ingredients/subtypes";
import { $Enum, $Class } from "@package/java/lang";
import { $IRecipeLayoutDrawable } from "@package/mezz/jei/api/gui";
export * as config from "@package/mezz/jei/api/runtime/config";

declare module "@package/mezz/jei/api/runtime" {
    export class $IEditModeConfig$HideMode extends $Enum<$IEditModeConfig$HideMode> {
        static values(): $IEditModeConfig$HideMode[];
        static valueOf(arg0: string): $IEditModeConfig$HideMode;
        static WILDCARD: $IEditModeConfig$HideMode;
        static SINGLE: $IEditModeConfig$HideMode;
    }
    /**
     * Values that may be interpreted as {@link $IEditModeConfig$HideMode}.
     */
    export type $IEditModeConfig$HideMode_ = "single" | "wildcard";
    export class $IClickableIngredient<T> {
    }
    export interface $IClickableIngredient<T> {
        /**
         * @deprecated
         */
        getIngredient(): T;
        /**
         * @deprecated
         */
        getIngredientType(): $IIngredientType<T>;
        getTypedIngredient(): $ITypedIngredient<T>;
        getArea(): $Rect2i;
        get ingredient(): T;
        get ingredientType(): $IIngredientType<T>;
        get typedIngredient(): $ITypedIngredient<T>;
        get area(): $Rect2i;
    }
    export class $IIngredientManager$IIngredientListener {
    }
    export interface $IIngredientManager$IIngredientListener {
        onIngredientsUpdated<V>(arg0: $IIngredientHelper<V>, arg1: $Collection_<$ITypedIngredient<V>>): void;
        onIngredientsRemoved<V>(arg0: $IIngredientHelper<V>, arg1: $Collection_<$ITypedIngredient<V>>): void;
        onIngredientsAdded<V>(arg0: $IIngredientHelper<V>, arg1: $Collection_<$ITypedIngredient<V>>): void;
    }
    export class $IEditModeConfig {
    }
    export interface $IEditModeConfig {
        isIngredientHiddenUsingConfigFile<V>(arg0: $ITypedIngredient<V>): boolean;
        getIngredientHiddenUsingConfigFile<V>(arg0: $ITypedIngredient<V>): $Set<$IEditModeConfig$HideMode>;
        showIngredientUsingConfigFile<V>(arg0: $ITypedIngredient<V>, arg1: $IEditModeConfig$HideMode_): void;
        hideIngredientUsingConfigFile<V>(arg0: $ITypedIngredient<V>, arg1: $IEditModeConfig$HideMode_): void;
    }
    export class $IScreenHelper {
    }
    export interface $IScreenHelper {
        getClickableIngredientUnderMouse(arg0: $Screen, arg1: number, arg2: number): $Stream<$IClickableIngredient<never>>;
        getGuiClickableArea(arg0: $AbstractContainerScreen<never>, arg1: number, arg2: number): $Stream<$IGuiClickableArea>;
        getGhostIngredientHandlers<T extends $Screen>(arg0: T): $List<$IGhostIngredientHandler<T>>;
        getGuiExclusionAreas(arg0: $Screen): $Stream<$Rect2i>;
        /**
         * @deprecated
         */
        getGhostIngredientHandler<T extends $Screen>(arg0: T): ($IGhostIngredientHandler<T>) | undefined;
        getGuiProperties<T extends $Screen>(arg0: T): ($IGuiProperties) | undefined;
    }
    export class $IBookmarkManager {
    }
    export interface $IBookmarkManager {
        remove(arg0: $ITypedIngredient<never>): boolean;
        remove<R>(arg0: $RecipeType<R>, arg1: R): boolean;
        add<R>(arg0: $RecipeType<R>, arg1: R): boolean;
        add(arg0: $ITypedIngredient<never>): boolean;
        contains(arg0: $ITypedIngredient<never>): boolean;
        contains<R>(arg0: $RecipeType<R>, arg1: R): boolean;
    }
    export class $IJeiKeyMapping {
    }
    export interface $IJeiKeyMapping {
        isUnbound(): boolean;
        getTranslatedKeyMessage(): $Component;
        isActiveAndMatches(arg0: $InputConstants$Key): boolean;
        get unbound(): boolean;
        get translatedKeyMessage(): $Component;
    }
    export class $IJeiKeyMappings {
    }
    export interface $IJeiKeyMappings {
        getShowRecipe(): $IJeiKeyMapping;
        getBookmark(): $IJeiKeyMapping;
        getShowUses(): $IJeiKeyMapping;
        get showRecipe(): $IJeiKeyMapping;
        get bookmark(): $IJeiKeyMapping;
        get showUses(): $IJeiKeyMapping;
    }
    export class $IJeiRuntime {
    }
    export interface $IJeiRuntime {
        /**
         * @deprecated
         */
        getRecipesGui(): $IRecipesGui;
        getScreenHelper(): $IScreenHelper;
        getJeiHelpers(): $IJeiHelpers;
        /**
         * @deprecated
         */
        getIngredientVisibility(): $IIngredientVisibility;
        /**
         * @deprecated
         */
        getIngredientFilter(): $IIngredientFilter;
        getRecipeTransferManager(): $IRecipeTransferManager;
        getEditModeConfig(): $IEditModeConfig;
        getGuiRuntime(): $IJeiGuiRuntime;
        /**
         * @deprecated
         */
        getBookmarkManager(): $IBookmarkManager;
        /**
         * @deprecated
         */
        getBookmarkOverlay(): $IBookmarkOverlay;
        getKeyMappings(): $IJeiKeyMappings;
        getRecipeManager(): $IRecipeManager;
        /**
         * @deprecated
         */
        getConfigManager(): $IJeiConfigManager;
        getIngredientManager(): $IIngredientManager;
        /**
         * @deprecated
         */
        getIngredientListOverlay(): $IIngredientListOverlay;
        get recipesGui(): $IRecipesGui;
        get screenHelper(): $IScreenHelper;
        get jeiHelpers(): $IJeiHelpers;
        get ingredientVisibility(): $IIngredientVisibility;
        get ingredientFilter(): $IIngredientFilter;
        get recipeTransferManager(): $IRecipeTransferManager;
        get editModeConfig(): $IEditModeConfig;
        get guiRuntime(): $IJeiGuiRuntime;
        get bookmarkManager(): $IBookmarkManager;
        get bookmarkOverlay(): $IBookmarkOverlay;
        get keyMappings(): $IJeiKeyMappings;
        get recipeManager(): $IRecipeManager;
        get configManager(): $IJeiConfigManager;
        get ingredientManager(): $IIngredientManager;
        get ingredientListOverlay(): $IIngredientListOverlay;
    }
    export class $IBookmarkOverlay {
    }
    export interface $IBookmarkOverlay {
        hasRoom(): boolean;
        getIngredientUnderMouse(): ($ITypedIngredient<never>) | undefined;
        getIngredientUnderMouse<T>(arg0: $IIngredientType_<T>): T;
        getItemStackUnderMouse(): $ItemStack;
        getPageIndex(): number;
        getGridBounds(): $ScreenRectangle;
        getNextButton(): $ButtonSnapshot;
        getBackButton(): $ButtonSnapshot;
        isListDisplayed(): boolean;
        getBounds(): $ScreenRectangle;
        getPageCount(): number;
        get itemStackUnderMouse(): $ItemStack;
        get pageIndex(): number;
        get gridBounds(): $ScreenRectangle;
        get nextButton(): $ButtonSnapshot;
        get backButton(): $ButtonSnapshot;
        get listDisplayed(): boolean;
        get bounds(): $ScreenRectangle;
        get pageCount(): number;
    }
    export class $IIngredientListOverlay {
    }
    export interface $IIngredientListOverlay {
        hasRoom(): boolean;
        getIngredientUnderMouse(): ($ITypedIngredient<never>) | undefined;
        getIngredientUnderMouse<T>(arg0: $IIngredientType_<T>): T;
        getVisibleIngredients<T>(arg0: $IIngredientType_<T>): $List<T>;
        getPageIndex(): number;
        getGridBounds(): $ScreenRectangle;
        getNextButton(): $ButtonSnapshot;
        getBackButton(): $ButtonSnapshot;
        isListDisplayed(): boolean;
        getBounds(): $ScreenRectangle;
        getPageCount(): number;
        hasKeyboardFocus(): boolean;
        get pageIndex(): number;
        get gridBounds(): $ScreenRectangle;
        get nextButton(): $ButtonSnapshot;
        get backButton(): $ButtonSnapshot;
        get listDisplayed(): boolean;
        get bounds(): $ScreenRectangle;
        get pageCount(): number;
    }
    export class $IJeiFeatures {
    }
    export interface $IJeiFeatures {
        disableJeiGui(): void;
        isJeiGuiEnabled(): boolean;
        disableInventoryEffectRendererGuiHandler(): void;
        get jeiGuiEnabled(): boolean;
    }
    export class $IRecipesGui {
    }
    export interface $IRecipesGui {
        showRecipes<T>(arg0: $IRecipeCategory<T>, arg1: $List_<T>, arg2: $List_<$IFocus<never>>): void;
        getIngredientUnderMouse<T>(arg0: $IIngredientType_<T>): (T) | undefined;
        getSelectedRecipeCategory(): ($IRecipeCategory<never>) | undefined;
        getVisibleRecipeLayouts(): $List<$IRecipeLayoutDrawable<never>>;
        getParentScreen(): ($Screen) | undefined;
        setRecipeCategory(arg0: $RecipeType<never>): boolean;
        getPageIndex(): number;
        isOpen(): boolean;
        getFocuses(): $List<$IFocus<never>>;
        show(arg0: $List_<$IFocus<never>>): void;
        show<V>(arg0: $IFocus<V>): void;
        getRecipeCategories(): $List<$IRecipeCategory<never>>;
        getPageCount(): number;
        showTypes(arg0: $List_<$RecipeType<never>>): void;
        get selectedRecipeCategory(): ($IRecipeCategory<never>) | undefined;
        get visibleRecipeLayouts(): $List<$IRecipeLayoutDrawable<never>>;
        get parentScreen(): ($Screen) | undefined;
        set recipeCategory(value: $RecipeType<never>);
        get pageIndex(): number;
        get open(): boolean;
        get focuses(): $List<$IFocus<never>>;
        get recipeCategories(): $List<$IRecipeCategory<never>>;
        get pageCount(): number;
    }
    export class $IIngredientVisibility$IListener {
    }
    export interface $IIngredientVisibility$IListener {
        onIngredientVisibilityChanged<V>(arg0: $ITypedIngredient<V>, arg1: boolean): void;
        onIngredientsVisibilityChanged<V>(arg0: $Collection_<$ITypedIngredient<V>>, arg1: boolean): void;
        onIngredientsVisibilityChanged<V>(arg0: $Collection_<$ITypedIngredient<V>>, arg1: $Collection_<$UidContext_>, arg2: boolean): void;
    }
    /**
     * Values that may be interpreted as {@link $IIngredientVisibility$IListener}.
     */
    export type $IIngredientVisibility$IListener_ = ((arg0: $ITypedIngredient<any>, arg1: boolean) => void);
    export class $IIngredientManager {
    }
    export interface $IIngredientManager {
        getAllIngredients<V>(arg0: $IIngredientType_<V>): $Collection<V>;
        getIngredientType<V>(arg0: V): $IIngredientType<V>;
        addIngredientsAtRuntime<V>(arg0: $IIngredientType_<V>, arg1: $Collection_<V>): void;
        getIngredientTypeChecked<V>(arg0: V): ($IIngredientType<V>) | undefined;
        getIngredientTypeChecked<V>(arg0: $Class<V>): ($IIngredientType<V>) | undefined;
        getIngredientRenderer<V>(arg0: $IIngredientType_<V>): $IIngredientRenderer<V>;
        getIngredientRenderer<V>(arg0: V): $IIngredientRenderer<V>;
        getIngredientDecorators<T>(arg0: $IIngredientType_<T>): $List<$IIngredientDecorator<T>>;
        getRegisteringPluginUid(arg0: $IIngredientType_<never>): ($ResourceLocation) | undefined;
        getIngredientTypeForUid(arg0: string): ($IIngredientType<never>) | undefined;
        normalizeTypedIngredient<V>(arg0: $ITypedIngredient<V>): $ITypedIngredient<V>;
        /**
         * @deprecated
         */
        getTypedIngredientByUid<V>(arg0: $IIngredientType_<V>, arg1: string): ($ITypedIngredient<V>) | undefined;
        getAllTypedIngredients<V>(arg0: $IIngredientType_<V>): $Collection<$ITypedIngredient<V>>;
        getIngredientAliases(arg0: $ITypedIngredient<never>): $Collection<string>;
        /**
         * @deprecated
         */
        createClickableIngredient<V>(arg0: $IIngredientType_<V>, arg1: V, arg2: $Rect2i, arg3: boolean): ($IClickableIngredient<V>) | undefined;
        /**
         * @deprecated
         */
        createClickableIngredient<V>(arg0: V, arg1: $Rect2i, arg2: boolean): ($IClickableIngredient<V>) | undefined;
        registerIngredientListener(arg0: $IIngredientManager$IIngredientListener): void;
        getIngredientTypeWithSubtypesFromBase<B, I>(arg0: B): ($IIngredientTypeWithSubtypes<B, I>) | undefined;
        getClickableIngredientFactory(): $IClickableIngredientFactory;
        refreshIngredientsAtRuntime<V>(arg0: $IIngredientType_<V>, arg1: $Collection_<V>): void;
        getRegisteredIngredientTypes(): $Collection<$IIngredientType<never>>;
        getIngredientCodec<V>(arg0: $IIngredientType_<V>): $Codec<V>;
        getAllItemStacks(): $Collection<$ItemStack>;
        /**
         * @deprecated
         */
        getIngredientByUid<V>(arg0: $IIngredientType_<V>, arg1: string): (V) | undefined;
        /**
         * @deprecated
         */
        createTypedIngredient<V>(arg0: $IIngredientType_<V>, arg1: V): ($ITypedIngredient<V>) | undefined;
        createTypedIngredient<T>(arg0: T, arg1: boolean): ($ITypedIngredient<T>) | undefined;
        createTypedIngredient<V>(arg0: $IIngredientType_<V>, arg1: V, arg2: boolean): ($ITypedIngredient<V>) | undefined;
        /**
         * @deprecated
         */
        createTypedIngredient<V>(arg0: V): ($ITypedIngredient<V>) | undefined;
        removeIngredientsAtRuntime<V>(arg0: $IIngredientType_<V>, arg1: $Collection_<V>): void;
        getIngredientHelper<V>(arg0: V): $IIngredientHelper<V>;
        getIngredientHelper<V>(arg0: $IIngredientType_<V>): $IIngredientHelper<V>;
        get clickableIngredientFactory(): $IClickableIngredientFactory;
        get registeredIngredientTypes(): $Collection<$IIngredientType<never>>;
        get allItemStacks(): $Collection<$ItemStack>;
    }
    export class $IIngredientVisibility {
    }
    export interface $IIngredientVisibility {
        isIngredientVisible<V>(arg0: $ITypedIngredient<V>): boolean;
        isIngredientVisible<V>(arg0: $IIngredientType_<V>, arg1: V): boolean;
        isIngredientVisible<V>(arg0: $ITypedIngredient<V>, arg1: $UidContext_): boolean;
        isIngredientVisible<V>(arg0: $IIngredientType_<V>, arg1: V, arg2: $UidContext_): boolean;
        hideIngredients<V>(arg0: $IIngredientType_<V>, arg1: $Collection_<V>, arg2: $Collection_<$UidContext_>): void;
        unhideIngredients<V>(arg0: $IIngredientType_<V>, arg1: $Collection_<V>, arg2: $Collection_<$UidContext_>): void;
        registerListener(arg0: $IIngredientVisibility$IListener_): void;
    }
    export class $IIngredientFilter {
    }
    export interface $IIngredientFilter {
        getFilterText(): string;
        getFilteredItemStacks(): $List<$ItemStack>;
        getFilteredIngredients<T>(arg0: $IIngredientType_<T>): $List<T>;
        setFilterText(arg0: string): void;
        get filteredItemStacks(): $List<$ItemStack>;
    }
    export class $IJeiGuiRuntime {
    }
    export interface $IJeiGuiRuntime {
        getRecipesGui(): $IRecipesGui;
        getIngredientFilter(): $IIngredientFilter;
        getBookmarkToggleButton(): ($ButtonSnapshot) | undefined;
        getConfigButton(): ($ButtonSnapshot) | undefined;
        getBookmarkManager(): $IBookmarkManager;
        getBookmarkOverlay(): $IBookmarkOverlay;
        getIngredientListOverlay(): $IIngredientListOverlay;
        get recipesGui(): $IRecipesGui;
        get ingredientFilter(): $IIngredientFilter;
        get bookmarkToggleButton(): ($ButtonSnapshot) | undefined;
        get configButton(): ($ButtonSnapshot) | undefined;
        get bookmarkManager(): $IBookmarkManager;
        get bookmarkOverlay(): $IBookmarkOverlay;
        get ingredientListOverlay(): $IIngredientListOverlay;
    }
}
