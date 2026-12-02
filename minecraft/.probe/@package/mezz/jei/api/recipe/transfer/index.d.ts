import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $Ingredient, $RecipeHolder_, $CraftingRecipe } from "@package/net/minecraft/world/item/crafting";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $IRecipeSlotsView_, $IRecipeSlotView, $IRecipeSlotsView } from "@package/mezz/jei/api/gui/ingredient";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $List, $Map, $Collection_, $List_ } from "@package/java/util";
import { $IRecipeCategory } from "@package/mezz/jei/api/recipe/category";
import { $ITooltipBuilder } from "@package/mezz/jei/api/gui/builder";
import { $AbstractContainerScreen } from "@package/net/minecraft/client/gui/screens/inventory";
import { $RecipeType } from "@package/mezz/jei/api/recipe";
import { $Slot, $MenuType_, $MenuType, $AbstractContainerMenu } from "@package/net/minecraft/world/inventory";
import { $Enum, $Object, $Class } from "@package/java/lang";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $IRecipeLayoutDrawable } from "@package/mezz/jei/api/gui";

declare module "@package/mezz/jei/api/recipe/transfer" {
    export class $IRecipeTransferError$Type extends $Enum<$IRecipeTransferError$Type> {
        static values(): $IRecipeTransferError$Type[];
        static valueOf(arg0: string): $IRecipeTransferError$Type;
        static COSMETIC: $IRecipeTransferError$Type;
        static USER_FACING: $IRecipeTransferError$Type;
        static INTERNAL: $IRecipeTransferError$Type;
        allowsTransfer: boolean;
    }
    /**
     * Values that may be interpreted as {@link $IRecipeTransferError$Type}.
     */
    export type $IRecipeTransferError$Type_ = "internal" | "user_facing" | "cosmetic";
    export class $IRecipeTransferListener {
    }
    export interface $IRecipeTransferListener {
        afterRecipeTransfer(arg0: $IRecipeTransferContext<never, never>, arg1: $RecipeTransferResult_): void;
        beforeRecipeTransfer(arg0: $IRecipeTransferContext<never, never>): void;
    }
    export class $IRecipeTransferError {
        static DEFAULT_BUTTON_HIGHLIGHT_COLOR: number;
    }
    export interface $IRecipeTransferError {
        getButtonHighlightColor(): number;
        getMissingCountHint(): number;
        getType(): $IRecipeTransferError$Type;
        showError(arg0: $GuiGraphics, arg1: number, arg2: number, arg3: $IRecipeSlotsView_, arg4: number, arg5: number): void;
        getTooltip(arg0: $ITooltipBuilder): void;
        /**
         * @deprecated
         */
        getTooltip(): $List<$Component>;
        get buttonHighlightColor(): number;
        get missingCountHint(): number;
        get type(): $IRecipeTransferError$Type;
    }
    /**
     * Values that may be interpreted as {@link $IRecipeTransferError}.
     */
    export type $IRecipeTransferError_ = (() => $IRecipeTransferError$Type_);
    export class $IRecipeTransferHandlerHelper {
    }
    export interface $IRecipeTransferHandlerHelper {
        createUnregisteredRecipeTransferHandler<C extends $AbstractContainerMenu, R>(arg0: $IRecipeTransferInfo<C, R>): $IRecipeTransferHandler<C, R>;
        transferRecipeWithInputAlternatives<C extends $AbstractContainerMenu, R>(arg0: $IRecipeTransferHandler<C, R>, arg1: $IRecipeTransferContext<R, C>, arg2: $List_<$IRecipeSlotsView_>, arg3: boolean): $IRecipeTransferError;
        copyWithIngredients(arg0: $IRecipeSlotView, arg1: $List_<$ItemStack_>): $IRecipeSlotView;
        createRecipeSlotsView(arg0: $List_<$IRecipeSlotView>): $IRecipeSlotsView;
        createUserErrorWithTooltip(arg0: $Component_): $IRecipeTransferError;
        createInternalError(): $IRecipeTransferError;
        createBasicRecipeTransferInfo<C extends $AbstractContainerMenu, R>(arg0: $Class<C>, arg1: $MenuType_<C>, arg2: $RecipeType<R>, arg3: number, arg4: number, arg5: number, arg6: number): $IRecipeTransferInfo<C, R>;
        getGuiSlotIndexToIngredientMap(arg0: $RecipeHolder_<$CraftingRecipe>): $Map<number, $Ingredient>;
        recipeTransferHasServerSupport(): boolean;
        createUserErrorForMissingSlots(arg0: $Component_, arg1: $Collection_<$IRecipeSlotView>): $IRecipeTransferError;
    }
    export class $IRecipeTransferHandler<C extends $AbstractContainerMenu, R> {
    }
    export interface $IRecipeTransferHandler<C extends $AbstractContainerMenu, R> {
        transferRecipe(arg0: $IRecipeTransferContext<R, C>, arg1: boolean): $IRecipeTransferError;
        /**
         * @deprecated
         */
        transferRecipe(arg0: C, arg1: R, arg2: $IRecipeSlotsView_, arg3: $Player, arg4: boolean, arg5: boolean): $IRecipeTransferError;
        getMenuType(): ($MenuType<C>) | undefined;
        getRecipeType(): $RecipeType<R>;
        getContainerClass(): $Class<C>;
        get menuType(): ($MenuType<C>) | undefined;
        get recipeType(): $RecipeType<R>;
        get containerClass(): $Class<C>;
    }
    export class $IRecipeTransferManager {
    }
    export interface $IRecipeTransferManager {
        transferRecipe<C extends $AbstractContainerMenu, R>(arg0: $AbstractContainerScreen<C>, arg1: $IRecipeLayoutDrawable<R>, arg2: $Player, arg3: boolean, arg4: boolean): ($IRecipeTransferError) | undefined;
        getRecipeTransferListeners(): $List<$IRecipeTransferListener>;
        getRecipeTransferHandler<C extends $AbstractContainerMenu, R>(arg0: C, arg1: $IRecipeCategory<R>): ($IRecipeTransferHandler<C, R>) | undefined;
        get recipeTransferListeners(): $List<$IRecipeTransferListener>;
    }
    export class $IUniversalRecipeTransferHandler<C extends $AbstractContainerMenu> {
    }
    export interface $IUniversalRecipeTransferHandler<C extends $AbstractContainerMenu> {
        transferRecipe(arg0: C, arg1: $Object, arg2: $IRecipeSlotsView_, arg3: $Player, arg4: boolean, arg5: boolean): $IRecipeTransferError;
        getMenuType(): ($MenuType<C>) | undefined;
        getContainerClass(): $Class<C>;
        get menuType(): ($MenuType<C>) | undefined;
        get containerClass(): $Class<C>;
    }
    export class $IRecipeTransferContext<R, C extends $AbstractContainerMenu> {
    }
    export interface $IRecipeTransferContext<R, C extends $AbstractContainerMenu> {
        getRecipe(): R;
        isMaxTransfer(): boolean;
        getRecipeSlots(): $IRecipeSlotsView;
        getTransferId(): number;
        getContainer(): C;
        completeRecipeTransfer(arg0: $RecipeTransferResult_): void;
        getRecipeType(): $RecipeType<R>;
        getPlayer(): $Player;
        getScreen(): $AbstractContainerScreen<C>;
        get recipe(): R;
        get maxTransfer(): boolean;
        get recipeSlots(): $IRecipeSlotsView;
        get transferId(): number;
        get container(): C;
        get recipeType(): $RecipeType<R>;
        get player(): $Player;
        get screen(): $AbstractContainerScreen<C>;
    }
    export class $IRecipeTransferInfo<C extends $AbstractContainerMenu, R> {
    }
    export interface $IRecipeTransferInfo<C extends $AbstractContainerMenu, R> {
        canHandle(arg0: C, arg1: R): boolean;
        getHandlingError(arg0: C, arg1: R): $IRecipeTransferError;
        getRecipeSlots(arg0: C, arg1: R): $List<$Slot>;
        getMenuType(): ($MenuType<C>) | undefined;
        getRecipeType(): $RecipeType<R>;
        getContainerClass(): $Class<C>;
        requireCompleteSets(arg0: C, arg1: R): boolean;
        getInventorySlots(arg0: C, arg1: R): $List<$Slot>;
        get menuType(): ($MenuType<C>) | undefined;
        get recipeType(): $RecipeType<R>;
        get containerClass(): $Class<C>;
    }
    export class $RecipeTransferResult extends $Enum<$RecipeTransferResult> {
        static values(): $RecipeTransferResult[];
        static valueOf(arg0: string): $RecipeTransferResult;
        static SUCCESS: $RecipeTransferResult;
        static REJECTED: $RecipeTransferResult;
    }
    /**
     * Values that may be interpreted as {@link $RecipeTransferResult}.
     */
    export type $RecipeTransferResult_ = "success" | "rejected";
}
