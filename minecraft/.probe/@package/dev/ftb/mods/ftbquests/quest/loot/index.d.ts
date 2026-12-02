import { $ConfigGroup } from "@package/dev/ftb/mods/ftblibrary/config";
import { $ItemStack, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $FriendlyByteBuf } from "@package/net/minecraft/network";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $Color4I } from "@package/dev/ftb/mods/ftblibrary/icon";
import { $TooltipList } from "@package/dev/ftb/mods/ftblibrary/util";
import { $List, $Map, $Collection } from "@package/java/util";
import { $Comparable } from "@package/java/lang";
import { $Reward } from "@package/dev/ftb/mods/ftbquests/quest/reward";
import { $RandomSource } from "@package/net/minecraft/util";
import { $BaseQuestFile, $QuestObjectBase, $Quest } from "@package/dev/ftb/mods/ftbquests/quest";

declare module "@package/dev/ftb/mods/ftbquests/quest/loot" {
    export class $LootCrate {
        static allCrateStacks(isClientSide: boolean): $Collection<$ItemStack>;
        writeNetData(data: $FriendlyByteBuf): void;
        readNetData(data: $FriendlyByteBuf): void;
        static getLootCrates(isClient: boolean): $Map<string, $LootCrate>;
        fillConfigGroup(config: $ConfigGroup): void;
        isGlow(): boolean;
        getTable(): $RewardTable;
        getItemName(): string;
        getDrops(): $EntityWeight;
        getColor(): $Color4I;
        createStack(): $ItemStack;
        readData(nbt: $CompoundTag_): void;
        writeData(nbt: $CompoundTag_): void;
        getStringID(): string;
        initFromTable(): void;
        constructor(table: $RewardTable, initFromTable: boolean);
        get glow(): boolean;
        get table(): $RewardTable;
        get itemName(): string;
        get drops(): $EntityWeight;
        get color(): $Color4I;
        get stringID(): string;
    }
    export class $EntityWeight {
        getWeight(entity: $Entity): number;
        writeNetData(data: $FriendlyByteBuf): void;
        readNetData(data: $FriendlyByteBuf): void;
        readData(nbt: $CompoundTag_): void;
        writeData(nbt: $CompoundTag_): void;
        boss: number;
        passive: number;
        monster: number;
        constructor();
    }
    export class $RewardTable extends $QuestObjectBase {
        getTotalWeight(includeEmpty: boolean): number;
        getWeightedRewards(): $List<$WeightedReward>;
        removeReward(weightedReward: $WeightedReward): void;
        generateWeightedRandomRewards(random: $RandomSource, nAttempts: number, includeEmpty: boolean): $Collection<$WeightedReward>;
        addMouseOverText(list: $TooltipList, includeWeight: boolean, includeEmpty: boolean): void;
        getTitleOrElse(def: $Component_): $Component;
        makeWeightedItemReward(stack: $ItemStack_, weight: number): $WeightedReward;
        copy(): $RewardTable;
        getFile(): $BaseQuestFile;
        addReward(weightedReward: $WeightedReward): void;
        static createRewardForTable(id: number, type: string, file: $BaseQuestFile): $QuestObjectBase;
        getFakeQuest(): $Quest;
        toggleLootCrate(): $LootCrate;
        shouldShowTooltip(): boolean;
        getLootCrate(): $LootCrate;
        static isFakeQuestId(id: number): boolean;
        id: number;
        constructor(id: number, file: $BaseQuestFile);
        constructor(id: number, file: $BaseQuestFile, filename: string);
        get weightedRewards(): $List<$WeightedReward>;
        get file(): $BaseQuestFile;
        get fakeQuest(): $Quest;
        get lootCrate(): $LootCrate;
    }
    export class $WeightedReward implements $Comparable<$WeightedReward> {
        getWeight(): number;
        setWeight(weight: number): void;
        compareTo(o: $WeightedReward): number;
        copy(): $WeightedReward;
        getReward(): $Reward;
        static chanceString(weight: number, totalWeight: number): string;
        static chanceString(weight: number, totalWeight: number, empty: boolean): string;
        constructor(reward: $Reward, weight: number);
        get reward(): $Reward;
    }
}
