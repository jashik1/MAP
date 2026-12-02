import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $CompoundTag } from "@package/net/minecraft/nbt";
import { $MutableComponent, $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $TooltipList } from "@package/dev/ftb/mods/ftblibrary/util";
import { $Widget, $Button, $Panel } from "@package/dev/ftb/mods/ftblibrary/ui";
import { $PositionedIngredient } from "@package/dev/ftb/mods/ftblibrary/util/client";
import { $Predicate, $Consumer_, $Consumer } from "@package/java/util/function";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $Icon } from "@package/dev/ftb/mods/ftblibrary/icon";
import { $Record } from "@package/java/lang";
import { $GuiGraphics } from "@package/net/minecraft/client/gui";
import { $QuestObjectBase, $TeamData, $Quest, $QuestObject } from "@package/dev/ftb/mods/ftbquests/quest";

declare module "@package/dev/ftb/mods/ftbquests/quest/task" {
    export class $TaskType {
        getTypeForNBT(): string;
        setGuiProvider(p: $TaskType$GuiProvider_): $TaskType;
        makeExtraNBT(): $CompoundTag;
        getGuiProvider(): $TaskType$GuiProvider;
        getIconSupplier(): $Icon;
        createTask(id: number, quest: $Quest): $Task;
        static createTask(id: number, quest: $Quest, typeId: string): $Task;
        getTypeId(): $ResourceLocation;
        getDisplayName(): $Component;
        setDisplayName(name: $Component_): $TaskType;
        static requireCreateTask(id: number, quest: $Quest, typeId: string): $Task;
        internalId: number;
        get typeForNBT(): string;
        get iconSupplier(): $Icon;
        get typeId(): $ResourceLocation;
    }
    export class $CustomTask$Check {
    }
    export interface $CustomTask$Check {
        check(arg0: $CustomTask$Data_, arg1: $ServerPlayer): void;
    }
    /**
     * Values that may be interpreted as {@link $CustomTask$Check}.
     */
    export type $CustomTask$Check_ = ((arg0: $CustomTask$Data, arg1: $ServerPlayer) => void);
    export class $CustomTask$Data extends $Record {
        addProgress(l: number): void;
        teamData(): $TeamData;
        task(): $CustomTask;
        setProgress(l: number): void;
        getProgress(): number;
        constructor(task: $CustomTask, teamData: $TeamData);
    }
    /**
     * Values that may be interpreted as {@link $CustomTask$Data}.
     */
    export type $CustomTask$Data_ = { task?: $CustomTask, teamData?: $TeamData,  } | [task?: $CustomTask, teamData?: $TeamData, ];
    export class $CustomTask extends $Task {
        setCheckTimer(checkTimer: number): void;
        setEnableButton(enableButton: boolean): void;
        getRecipeFocus(): $ItemStack;
        setMaxProgress(maxProgress: number): void;
        setCheck(check: $CustomTask$Check_): void;
        static PREDICATE: $Predicate<$QuestObjectBase>;
        id: number;
        constructor(id: number, quest: $Quest);
        set checkTimer(value: number);
        set enableButton(value: boolean);
        get recipeFocus(): $ItemStack;
        set maxProgress(value: number);
        set check(value: $CustomTask$Check_);
    }
    export class $TaskType$GuiProvider {
    }
    export interface $TaskType$GuiProvider {
        openCreationGui(arg0: $Panel, arg1: $Quest, arg2: $Consumer_<$Task>): void;
    }
    /**
     * Values that may be interpreted as {@link $TaskType$GuiProvider}.
     */
    export type $TaskType$GuiProvider_ = ((arg0: $Panel, arg1: $Quest, arg2: $Consumer<$Task>) => void);
    export class $Task extends $QuestObject {
        getIngredient(widget: $Widget): ($PositionedIngredient) | undefined;
        hideProgressNumbers(): boolean;
        addTitleInMouseOverText(): boolean;
        autoSubmitOnPlayerTick(): number;
        checkOnLogin(): boolean;
        getMaxProgress(): number;
        formatMaxProgress(): string;
        addMouseOverHeader(list: $TooltipList, teamData: $TeamData, advanced: boolean): void;
        consumesResources(): boolean;
        formatProgress(teamData: $TeamData, progress: number): string;
        addMouseOverText(list: $TooltipList, teamData: $TeamData): void;
        submitTask(teamData: $TeamData, player: $ServerPlayer, craftedItem: $ItemStack_): void;
        submitTask(teamData: $TeamData, player: $ServerPlayer): void;
        getQuest(): $Quest;
        getType(): $TaskType;
        getButtonText(): $MutableComponent;
        drawGUI(teamData: $TeamData, graphics: $GuiGraphics, x: number, y: number, w: number, h: number): void;
        canInsertItem(): boolean;
        onButtonClicked(button: $Button, canClick: boolean): void;
        submitItemsOnInventoryChange(): boolean;
        id: number;
        constructor(id: number, quest: $Quest);
        get maxProgress(): number;
        get quest(): $Quest;
        get type(): $TaskType;
        get buttonText(): $MutableComponent;
    }
}
