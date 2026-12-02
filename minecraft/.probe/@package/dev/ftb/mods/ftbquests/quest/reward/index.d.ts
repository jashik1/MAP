import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $TooltipList } from "@package/dev/ftb/mods/ftblibrary/util";
import { $UUID_, $List_ } from "@package/java/util";
import { $Widget, $Button, $Panel } from "@package/dev/ftb/mods/ftblibrary/ui";
import { $RandomSource } from "@package/net/minecraft/util";
import { $PositionedIngredient } from "@package/dev/ftb/mods/ftblibrary/util/client";
import { $NameMap } from "@package/dev/ftb/mods/ftblibrary/config";
import { $Consumer_, $Consumer, $Supplier_ } from "@package/java/util/function";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Icon } from "@package/dev/ftb/mods/ftblibrary/icon";
import { $Enum } from "@package/java/lang";
import { $BlockEntity } from "@package/net/minecraft/world/level/block/entity";
import { $QuestObjectBase, $Quest } from "@package/dev/ftb/mods/ftbquests/quest";

declare module "@package/dev/ftb/mods/ftbquests/quest/reward" {
    export class $CustomReward extends $Reward {
        id: number;
        constructor(id: number, quest: $Quest);
    }
    export class $RewardType {
        getTypeForNBT(): string;
        setGuiProvider(p: $RewardType$GuiProvider_): $RewardType;
        makeExtraNBT(): $CompoundTag;
        getGuiProvider(): $RewardType$GuiProvider;
        getIconSupplier(): $Icon;
        getTypeId(): $ResourceLocation;
        static requireCreateReward(id: number, quest: $Quest, typeId: string): $Reward;
        getExcludeFromListRewards(): boolean;
        setExcludeFromListRewards(v: boolean): $RewardType;
        getDisplayName(): $Component;
        setDisplayName(name: $Component_): $RewardType;
        createReward(id: number, quest: $Quest): $Reward;
        static createReward(id: number, quest: $Quest, typeId: string): $Reward;
        internalId: number;
        constructor(typeId: $ResourceLocation_, provider: $RewardType$Provider_, iconSupplier: $Supplier_<$Icon>);
        constructor(typeId: $ResourceLocation_, provider: $RewardType$Provider_, iconSupplier: $Supplier_<$Icon>, availableByDefault: boolean);
        get typeForNBT(): string;
        get iconSupplier(): $Icon;
        get typeId(): $ResourceLocation;
    }
    export class $RewardType$Provider {
    }
    export interface $RewardType$Provider {
        create(arg0: number, arg1: $Quest): $Reward;
    }
    /**
     * Values that may be interpreted as {@link $RewardType$Provider}.
     */
    export type $RewardType$Provider_ = ((arg0: number, arg1: $Quest) => $Reward);
    export class $RewardType$GuiProvider {
    }
    export interface $RewardType$GuiProvider {
        openCreationGui(arg0: $Panel, arg1: $Quest, arg2: $Consumer_<$Reward>): void;
    }
    /**
     * Values that may be interpreted as {@link $RewardType$GuiProvider}.
     */
    export type $RewardType$GuiProvider_ = ((arg0: $Panel, arg1: $Quest, arg2: $Consumer<$Reward>) => void);
    export class $RewardAutoClaim extends $Enum<$RewardAutoClaim> {
        static values(): $RewardAutoClaim[];
        static valueOf(name: string): $RewardAutoClaim;
        static DISABLED: $RewardAutoClaim;
        static NO_TOAST: $RewardAutoClaim;
        static INVISIBLE: $RewardAutoClaim;
        static NAME_MAP: $NameMap<$RewardAutoClaim>;
        static NAME_MAP_NO_DEFAULT: $NameMap<$RewardAutoClaim>;
        static ENABLED: $RewardAutoClaim;
        id: string;
        static DEFAULT: $RewardAutoClaim;
    }
    /**
     * Values that may be interpreted as {@link $RewardAutoClaim}.
     */
    export type $RewardAutoClaim_ = "default" | "disabled" | "enabled" | "no_toast" | "invisible";
    export class $RewardClaimType extends $Enum<$RewardClaimType> {
        canClaim(): boolean;
        static values(): $RewardClaimType[];
        static valueOf(name: string): $RewardClaimType;
        isClaimed(): boolean;
        cantClaim(): boolean;
        static CLAIMED: $RewardClaimType;
        static CAN_CLAIM: $RewardClaimType;
        static CANT_CLAIM: $RewardClaimType;
        get claimed(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $RewardClaimType}.
     */
    export type $RewardClaimType_ = "can_claim" | "cant_claim" | "claimed";
    export class $Reward extends $QuestObjectBase {
        getIngredient(widget: $Widget): ($PositionedIngredient) | undefined;
        addTitleInMouseOverText(): boolean;
        addMouseOverText(list: $TooltipList): void;
        tryClaim(player: $ServerPlayer, notify: boolean): boolean;
        automatedClaimPre(blockEntity: $BlockEntity, items: $List_<$ItemStack_>, random: $RandomSource, playerId: $UUID_, player: $ServerPlayer): boolean;
        isTeamReward(): boolean;
        getAutoClaimType(): $RewardAutoClaim;
        automatedClaimPost(blockEntity: $BlockEntity, playerId: $UUID_, player: $ServerPlayer): void;
        getQuest(): $Quest;
        addAnyProtoTranslations(tag: $CompoundTag_): void;
        isClaimAllHardcoded(): boolean;
        getExcludeFromClaimAll(): boolean;
        ignoreRewardBlocking(): boolean;
        getType(): $RewardType;
        claim(arg0: $ServerPlayer, arg1: boolean): boolean;
        getButtonText(): string;
        onButtonClicked(button: $Button, canClick: boolean): void;
        id: number;
        constructor(id: number, q: $Quest);
        get teamReward(): boolean;
        get autoClaimType(): $RewardAutoClaim;
        get quest(): $Quest;
        get claimAllHardcoded(): boolean;
        get excludeFromClaimAll(): boolean;
        get type(): $RewardType;
        get buttonText(): string;
    }
}
