import { $JsonObject_ } from "@package/com/google/gson";
import { $NumberProvider_ } from "@package/net/minecraft/world/level/storage/loot/providers/number";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $GroupedLootAction$Builder, $LootAction_, $LootModifier$Builder, $LootAction } from "@package/com/almostreliable/lootjs/loot/modifier";
import { $EntityType_, $EquipmentSlot_, $EntityType, $Entity, $EquipmentSlotGroup_ } from "@package/net/minecraft/world/entity";
import { $LootPoolEntryType_, $LootPoolEntryContainer } from "@package/net/minecraft/world/level/storage/loot/entries";
import { $AttributeModifier, $AttributeModifier$Operation_, $Attribute, $Attribute_ } from "@package/net/minecraft/world/entity/ai/attributes";
import { $ModifyLootAction$Callback_ } from "@package/com/almostreliable/lootjs/loot/modifier/handler";
import { $Set_, $Set, $ListIterator, $List, $Map_, $List_ } from "@package/java/util";
import { $Consumer_, $BiFunction, $Predicate_, $Predicate, $Function_, $UnaryOperator_ } from "@package/java/util/function";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $HolderSet_, $BlockPos_, $HolderLookup$Provider, $Holder_, $WritableRegistry } from "@package/net/minecraft/core";
import { $Enchantment } from "@package/net/minecraft/world/item/enchantment";
import { $LootType_ } from "@package/com/almostreliable/lootjs/core";
import { $ItemFilter_, $IdFilter_, $LootTableFilter } from "@package/com/almostreliable/lootjs/core/filters";
import { $DataComponentType_ } from "@package/net/minecraft/core/component";
import { $Record } from "@package/java/lang";
import { $Structure } from "@package/net/minecraft/world/level/levelgen/structure";
import { $ValidationContext, $LootContext, $LootTable } from "@package/net/minecraft/world/level/storage/loot";
import { $Explosion$BlockInteraction_ } from "@package/net/minecraft/world/level";
import { $Item_, $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $Component_ } from "@package/net/minecraft/network/chat";
import { $Biome } from "@package/net/minecraft/world/level/biome";
import { $LootItemFunctionType, $LootItemFunctionType_, $LootItemFunction$Builder, $SetEnchantmentsFunction$Builder, $LootItemFunction } from "@package/net/minecraft/world/level/storage/loot/functions";
import { $StatePropertiesPredicate_, $EntityPredicate_, $MinMaxBounds$Ints_, $LocationPredicate_, $DistancePredicate_, $EnchantmentPredicate_, $NbtPredicate, $DamageSourcePredicate_, $ItemPredicate_, $ItemEnchantmentsPredicate, $EnchantmentPredicate, $MinMaxBounds$Doubles_ } from "@package/net/minecraft/advancements/critereon";
import { $Potion_ } from "@package/net/minecraft/world/item/alchemy";
import { $ResourceLocation, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $IGlobalLootModifier } from "@package/net/neoforged/neoforge/common/loot";
import { $LootItemConditionType_, $LootItemCondition } from "@package/net/minecraft/world/level/storage/loot/predicates";
import { $Block_ } from "@package/net/minecraft/world/level/block";
import { $ListHolder, $BlockFilter, $DebugInfo } from "@package/com/almostreliable/lootjs/util";
import { $ItemLootEntry, $LootEntry, $SimpleLootEntry } from "@package/com/almostreliable/lootjs/core/entry";
import { $LootContextParam } from "@package/net/minecraft/world/level/storage/loot/parameters";
import { $LootTableList, $MutableLootTable, $LootEntryAppender, $MutableLootPool, $LootEntriesTransformer } from "@package/com/almostreliable/lootjs/loot/table";
import { $BlockEntity } from "@package/net/minecraft/world/level/block/entity";
export * as modifier from "@package/com/almostreliable/lootjs/loot/modifier";
export * as table from "@package/com/almostreliable/lootjs/loot/table";
export * as extension from "@package/com/almostreliable/lootjs/loot/extension";

declare module "@package/com/almostreliable/lootjs/loot" {
    export class $LootFunctionsContainer<F> {
    }
    export interface $LootFunctionsContainer<F> {
        enchantWithLevels(arg0: $NumberProvider_): F;
        setCustomData(arg0: $CompoundTag_): F;
        simulateExplosionDecay(): F;
        applyEnchantmentBonus(arg0: $Holder_<$Enchantment>, arg1: $NumberProvider_): F;
        applyEnchantmentBonus(arg0: $NumberProvider_): F;
        replaceLore(...arg0: $Component_[]): F;
        jsonFunction(arg0: $JsonObject_): F;
        toggleTooltips(arg0: $Map_<string, boolean>): F;
        addFunction(arg0: $LootItemFunction): F;
        applyOreBonus(arg0: $Holder_<$Enchantment>): F;
        enchantRandomly(): F;
        enchantRandomly(arg0: $HolderSet_<$Enchantment>): F;
        applyBinomialDistributionBonus(arg0: $Holder_<$Enchantment>, arg1: number, arg2: number): F;
        applyBonus(arg0: $Holder_<$Enchantment>, arg1: number): F;
        addLore(...arg0: $Component_[]): F;
        setName(arg0: $Component_): F;
        addAttributes(arg0: $Consumer_<$AddAttributesFunction$Builder>): F;
        enchant(arg0: $Consumer_<$SetEnchantmentsFunction$Builder>): F;
        enchant(arg0: boolean, arg1: $Consumer_<$SetEnchantmentsFunction$Builder>): F;
        setCount(arg0: $NumberProvider_): F;
        smelt(): F;
        addPotion(arg0: $Potion_): F;
        damage(arg0: $NumberProvider_): F;
        limitCount(arg0: $NumberProvider_ | null, arg1: $NumberProvider_ | null): F;
        set customData(value: $CompoundTag_);
        set name(value: $Component_);
        set count(value: $NumberProvider_);
    }
    /**
     * Values that may be interpreted as {@link $LootFunctionsContainer}.
     */
    export type $LootFunctionsContainer_<F> = ((arg0: $LootItemFunction) => F);
    export class $Predicates {
        static itemEnchantments(arg0: $EnchantmentPredicate_[]): $ItemEnchantmentsPredicate;
        static lookup(): $HolderLookup$Provider;
        static nbt(arg0: $CompoundTag_): $NbtPredicate;
        static enchantment(arg0: $IdFilter_, arg1: $MinMaxBounds$Ints_): $EnchantmentPredicate;
        static enchantment(arg0: $IdFilter_): $EnchantmentPredicate;
        static storedEnchantments(arg0: $EnchantmentPredicate_[]): $ItemEnchantmentsPredicate;
    }
    export interface $Predicates {
    }
    export class $AddAttributesFunction$Modifier {
        createAttributeModifier(arg0: $LootContext): $AttributeModifier;
        constructor(arg0: number, arg1: $Holder_<$Attribute>, arg2: $AttributeModifier$Operation_, arg3: $NumberProvider_, arg4: $ResourceLocation_, arg5: $Set_<$EquipmentSlotGroup_>);
    }
    export class $LootCondition implements $LootConditionsContainer<$LootItemCondition> {
        randomChance(arg0: $NumberProvider_): $LootItemCondition;
        survivesExplosion(): $LootItemCondition;
        killedByPlayer(): $LootItemCondition;
        matchAnyInventorySlot(arg0: $ItemFilter_): $LootItemCondition;
        matchDirectAttacker(arg0: $EntityPredicate_): $LootItemCondition;
        matchAttackerCustom(arg0: $Predicate_<$Entity>): $LootItemCondition;
        matchDirectAttackerCustom(arg0: $Predicate_<$Entity>): $LootItemCondition;
        matchCustomCondition(arg0: $JsonObject_): $LootItemCondition;
        matchAnyHotbarSlot(arg0: $ItemFilter_): $LootItemCondition;
        matchEntityCustom(arg0: $Predicate_<$Entity>): $LootItemCondition;
        matchWeather(arg0: boolean | null, arg1: boolean | null): $LootItemCondition;
        matchOffHand(arg0: $ItemFilter_): $LootItemCondition;
        matchDamageSource(arg0: $DamageSourcePredicate_): $LootItemCondition;
        matchMainHand(arg0: $ItemFilter_): $LootItemCondition;
        randomTableBonus(arg0: $Holder_<$Enchantment>, arg1: number[]): $LootItemCondition;
        isLightLevel(arg0: number, arg1: number): $LootItemCondition;
        matchStructure(arg0: $HolderSet_<$Structure>, arg1: boolean): $LootItemCondition;
        matchStructure(arg0: $HolderSet_<$Structure>): $LootItemCondition;
        matchDistance(arg0: $DistancePredicate_): $LootItemCondition;
        matchAttacker(arg0: $EntityPredicate_): $LootItemCondition;
        matchPlayerCustom(arg0: $Predicate_<$ServerPlayer>): $LootItemCondition;
        matchDimension(...arg0: $ResourceLocation_[]): $LootItemCondition;
        matchEntity(arg0: $EntityPredicate_): $LootItemCondition;
        matchPlayer(arg0: $EntityPredicate_): $LootItemCondition;
        hasAnyStage(...arg0: string[]): $LootItemCondition;
        randomChanceWithEnchantment(arg0: $Holder_<$Enchantment>, arg1: number[]): $LootItemCondition;
        matchFeet(arg0: $ItemFilter_): $LootItemCondition;
        matchAnyOf(...arg0: $LootItemCondition[]): $LootItemCondition;
        matchTime(arg0: number, arg1: number, arg2: number): $LootItemCondition;
        matchTime(arg0: number, arg1: number): $LootItemCondition;
        matchAllOf(...arg0: $LootItemCondition[]): $LootItemCondition;
        matchBlock(arg0: $Block_, arg1: $StatePropertiesPredicate_): $LootItemCondition;
        matchBlock(arg0: $Block_): $LootItemCondition;
        matchChest(arg0: $ItemFilter_): $LootItemCondition;
        matchBiome(arg0: $HolderSet_<$Biome>): $LootItemCondition;
        matchHead(arg0: $ItemFilter_): $LootItemCondition;
        matchLegs(arg0: $ItemFilter_): $LootItemCondition;
        matchEquip(arg0: $EquipmentSlot_, arg1: $ItemFilter_): $LootItemCondition;
        matchLocation(arg0: $LocationPredicate_): $LootItemCondition;
        matchLocation(arg0: $BlockPos_, arg1: $LocationPredicate_): $LootItemCondition;
        luck(arg0: $MinMaxBounds$Doubles_): $LootItemCondition;
        blockEntity(arg0: $Predicate_<$BlockEntity>): $LootItemCondition;
        matchTool(arg0: $ItemPredicate_): $LootItemCondition;
        constructor();
    }
    export class $LootConditionList extends $ListHolder<$LootItemCondition, $LootItemCondition> implements $LootConditionsContainer<$LootConditionList>, $Predicate<$LootContext> {
        collectDebugInfo(arg0: $DebugInfo): void;
        addCondition(arg0: $LootItemCondition): $LootConditionList;
        remove(arg0: $IdFilter_): boolean;
        indexOf(arg0: $LootItemConditionType_): number;
        test(arg0: $LootContext): boolean;
        lastIndexOf(arg0: $LootItemConditionType_): number;
        contains(arg0: $LootItemConditionType_): boolean;
        randomChance(arg0: $NumberProvider_): $LootConditionList;
        survivesExplosion(): $LootConditionList;
        killedByPlayer(): $LootConditionList;
        matchAnyInventorySlot(arg0: $ItemFilter_): $LootConditionList;
        matchDirectAttacker(arg0: $EntityPredicate_): $LootConditionList;
        matchAttackerCustom(arg0: $Predicate_<$Entity>): $LootConditionList;
        matchDirectAttackerCustom(arg0: $Predicate_<$Entity>): $LootConditionList;
        matchCustomCondition(arg0: $JsonObject_): $LootConditionList;
        matchAnyHotbarSlot(arg0: $ItemFilter_): $LootConditionList;
        matchEntityCustom(arg0: $Predicate_<$Entity>): $LootConditionList;
        matchWeather(arg0: boolean | null, arg1: boolean | null): $LootConditionList;
        matchOffHand(arg0: $ItemFilter_): $LootConditionList;
        matchDamageSource(arg0: $DamageSourcePredicate_): $LootConditionList;
        matchMainHand(arg0: $ItemFilter_): $LootConditionList;
        randomTableBonus(arg0: $Holder_<$Enchantment>, arg1: number[]): $LootConditionList;
        isLightLevel(arg0: number, arg1: number): $LootConditionList;
        matchStructure(arg0: $HolderSet_<$Structure>, arg1: boolean): $LootConditionList;
        matchStructure(arg0: $HolderSet_<$Structure>): $LootConditionList;
        matchDistance(arg0: $DistancePredicate_): $LootConditionList;
        matchAttacker(arg0: $EntityPredicate_): $LootConditionList;
        matchPlayerCustom(arg0: $Predicate_<$ServerPlayer>): $LootConditionList;
        matchDimension(...arg0: $ResourceLocation_[]): $LootConditionList;
        matchEntity(arg0: $EntityPredicate_): $LootConditionList;
        matchPlayer(arg0: $EntityPredicate_): $LootConditionList;
        hasAnyStage(...arg0: string[]): $LootConditionList;
        randomChanceWithEnchantment(arg0: $Holder_<$Enchantment>, arg1: number[]): $LootConditionList;
        matchFeet(arg0: $ItemFilter_): $LootConditionList;
        matchAnyOf(...arg0: $LootItemCondition[]): $LootConditionList;
        matchTime(arg0: number, arg1: number, arg2: number): $LootConditionList;
        matchTime(arg0: number, arg1: number): $LootConditionList;
        matchAllOf(...arg0: $LootItemCondition[]): $LootConditionList;
        matchBlock(arg0: $Block_, arg1: $StatePropertiesPredicate_): $LootConditionList;
        matchBlock(arg0: $Block_): $LootConditionList;
        matchChest(arg0: $ItemFilter_): $LootConditionList;
        matchBiome(arg0: $HolderSet_<$Biome>): $LootConditionList;
        matchHead(arg0: $ItemFilter_): $LootConditionList;
        matchLegs(arg0: $ItemFilter_): $LootConditionList;
        matchEquip(arg0: $EquipmentSlot_, arg1: $ItemFilter_): $LootConditionList;
        matchLocation(arg0: $LocationPredicate_): $LootConditionList;
        matchLocation(arg0: $BlockPos_, arg1: $LocationPredicate_): $LootConditionList;
        luck(arg0: $MinMaxBounds$Doubles_): $LootConditionList;
        blockEntity(arg0: $Predicate_<$BlockEntity>): $LootConditionList;
        matchTool(arg0: $ItemPredicate_): $LootConditionList;
        or(arg0: $Predicate_<$LootContext>): $Predicate<$LootContext>;
        negate(): $Predicate<$LootContext>;
        and(arg0: $Predicate_<$LootContext>): $Predicate<$LootContext>;
        constructor();
        constructor(arg0: $List_<$LootItemCondition>);
    }
    export class $AddAttributesFunction$Builder implements $LootItemFunction$Builder {
        preserveDefaults(arg0: boolean): $AddAttributesFunction$Builder;
        forSlots(arg0: number, arg1: $Attribute_, arg2: $ResourceLocation_, arg3: $NumberProvider_, arg4: $EquipmentSlotGroup_[]): $AddAttributesFunction$Builder;
        forSlots(arg0: $Attribute_, arg1: $ResourceLocation_, arg2: $NumberProvider_, arg3: $EquipmentSlotGroup_[]): $AddAttributesFunction$Builder;
        add(arg0: $Attribute_, arg1: $ResourceLocation_, arg2: $NumberProvider_, arg3: $Consumer_<$AddAttributesFunction$Modifier$Builder>): $AddAttributesFunction$Builder;
        add(arg0: $AddAttributesFunction$Modifier): $AddAttributesFunction$Builder;
        build(): $AddAttributesFunction;
        simple(arg0: $Attribute_, arg1: $ResourceLocation_, arg2: $NumberProvider_): $AddAttributesFunction$Builder;
        simple(arg0: number, arg1: $Attribute_, arg2: $ResourceLocation_, arg3: $NumberProvider_): $AddAttributesFunction$Builder;
        constructor();
    }
    export class $AddAttributesFunction$Modifier$Builder {
        setProbability(arg0: number): void;
        build(): $AddAttributesFunction$Modifier;
        setSlots(arg0: $EquipmentSlotGroup_[]): void;
        setOperation(arg0: $AttributeModifier$Operation_): void;
        constructor(arg0: $Attribute_, arg1: $ResourceLocation_, arg2: $NumberProvider_);
        set probability(value: number);
        set slots(value: $EquipmentSlotGroup_[]);
        set operation(value: $AttributeModifier$Operation_);
    }
    export class $LootModificationEvent {
        disableWitherStarDrop(): void;
        removeGlobalModifiers(...arg0: $IdFilter_[]): void;
        disableLootModification(...arg0: $IdFilter_[]): void;
        disableCreeperHeadDrop(): void;
        disableZombieHeadDrop(): void;
        disableSkeletonHeadDrop(): void;
        getGlobalModifiers(): $List<string>;
        enableLogging(): void;
        addTableModifier(...arg0: $LootTableFilter[]): $LootModifier$Builder;
        /**
         * @deprecated
         */
        addTypeModifier(...arg0: $LootType_[]): $LootModifier$Builder;
        addBlockModifier(arg0: $BlockFilter): $LootModifier$Builder;
        addEntityModifier(arg0: $HolderSet_<$EntityType<never>>): $LootModifier$Builder;
        constructor(arg0: $Map_<$ResourceLocation_, $IGlobalLootModifier>);
        get globalModifiers(): $List<string>;
    }
    export class $AddAttributesFunction implements $LootItemFunction {
        apply(arg0: $ItemStack_, arg1: $LootContext): $ItemStack;
        getType(): $LootItemFunctionType<any>;
        lootjs$when(arg0: $Consumer_<any>): $LootItemFunction;
        validate(arg0: $ValidationContext): void;
        getReferencedContextParams(): $Set<$LootContextParam<never>>;
        andThen<V>(arg0: $Function_<$ItemStack, V>): $BiFunction<$ItemStack, $LootContext, V>;
        constructor(arg0: boolean, arg1: $List_<$AddAttributesFunction$Modifier>);
        get type(): $LootItemFunctionType<any>;
        get referencedContextParams(): $Set<$LootContextParam<never>>;
    }
    export class $LootConditionsContainer<C> {
    }
    export interface $LootConditionsContainer<C> {
        randomChance(arg0: $NumberProvider_): C;
        survivesExplosion(): C;
        killedByPlayer(): C;
        matchAnyInventorySlot(arg0: $ItemFilter_): C;
        matchDirectAttacker(arg0: $EntityPredicate_): C;
        matchAttackerCustom(arg0: $Predicate_<$Entity>): C;
        matchDirectAttackerCustom(arg0: $Predicate_<$Entity>): C;
        matchCustomCondition(arg0: $JsonObject_): C;
        matchAnyHotbarSlot(arg0: $ItemFilter_): C;
        matchEntityCustom(arg0: $Predicate_<$Entity>): C;
        matchWeather(arg0: boolean | null, arg1: boolean | null): C;
        addCondition(arg0: $LootItemCondition): C;
        matchOffHand(arg0: $ItemFilter_): C;
        matchDamageSource(arg0: $DamageSourcePredicate_): C;
        matchMainHand(arg0: $ItemFilter_): C;
        randomTableBonus(arg0: $Holder_<$Enchantment>, arg1: number[]): C;
        isLightLevel(arg0: number, arg1: number): C;
        matchStructure(arg0: $HolderSet_<$Structure>, arg1: boolean): C;
        matchStructure(arg0: $HolderSet_<$Structure>): C;
        matchDistance(arg0: $DistancePredicate_): C;
        matchAttacker(arg0: $EntityPredicate_): C;
        matchPlayerCustom(arg0: $Predicate_<$ServerPlayer>): C;
        matchDimension(...arg0: $ResourceLocation_[]): C;
        matchEntity(arg0: $EntityPredicate_): C;
        matchPlayer(arg0: $EntityPredicate_): C;
        hasAnyStage(...arg0: string[]): C;
        randomChanceWithEnchantment(arg0: $Holder_<$Enchantment>, arg1: number[]): C;
        matchFeet(arg0: $ItemFilter_): C;
        matchAnyOf(...arg0: $LootItemCondition[]): C;
        matchTime(arg0: number, arg1: number, arg2: number): C;
        matchTime(arg0: number, arg1: number): C;
        matchAllOf(...arg0: $LootItemCondition[]): C;
        matchBlock(arg0: $Block_, arg1: $StatePropertiesPredicate_): C;
        matchBlock(arg0: $Block_): C;
        matchChest(arg0: $ItemFilter_): C;
        matchBiome(arg0: $HolderSet_<$Biome>): C;
        matchHead(arg0: $ItemFilter_): C;
        matchLegs(arg0: $ItemFilter_): C;
        matchEquip(arg0: $EquipmentSlot_, arg1: $ItemFilter_): C;
        matchLocation(arg0: $LocationPredicate_): C;
        matchLocation(arg0: $BlockPos_, arg1: $LocationPredicate_): C;
        luck(arg0: $MinMaxBounds$Doubles_): C;
        blockEntity(arg0: $Predicate_<$BlockEntity>): C;
        matchTool(arg0: $ItemPredicate_): C;
    }
    /**
     * Values that may be interpreted as {@link $LootConditionsContainer}.
     */
    export type $LootConditionsContainer_<C> = ((arg0: $LootItemCondition) => C);
    export class $LootTableEvent {
        create(arg0: $ResourceLocation_): $MutableLootTable;
        create(arg0: $ResourceLocation_, arg1: $LootType_): $MutableLootTable;
        /**
         * @deprecated
         */
        modifyLootTypeTables(...arg0: $LootType_[]): $LootTableList;
        getLootTable(arg0: $ResourceLocation_): $MutableLootTable;
        hasLootTable(arg0: $ResourceLocation_): boolean;
        getLootTableIds(arg0: $IdFilter_): $Set<$ResourceLocation>;
        getLootTableIds(): $Set<$ResourceLocation>;
        forEachTable(arg0: $Consumer_<$MutableLootTable>): void;
        forEachTable(arg0: $IdFilter_, arg1: $Consumer_<$MutableLootTable>): void;
        getEntityTable(arg0: $EntityType_<never>): $MutableLootTable;
        clearLootTables(arg0: $IdFilter_): void;
        getBlockTable(arg0: $Block_): $MutableLootTable;
        modifyLootTables(...arg0: $LootTableFilter[]): $LootTableList;
        modifyBlockTables(arg0: $IdFilter_): $LootTableList;
        modifyEntityTables(arg0: $IdFilter_): $LootTableList;
        constructor(arg0: $WritableRegistry<$LootTable>);
    }
    export class $LootActionContainer<A extends $LootActionContainer<never>> {
    }
    export interface $LootActionContainer<A extends $LootActionContainer<never>> {
        group(arg0: $ItemFilter_, arg1: $Consumer_<$GroupedLootAction$Builder>): A;
        group(arg0: $Consumer_<$GroupedLootAction$Builder>): A;
        pool(arg0: $Consumer_<$MutableLootPool>): A;
        dropExperience(arg0: $NumberProvider_): A;
        addAlternativesLoot(...arg0: $LootEntry[]): A;
        triggerLightningStrike(arg0: boolean): A;
        addLoot(...arg0: $LootEntry[]): A;
        removeLoot(arg0: $ItemFilter_): A;
        addAction(arg0: $LootAction_): A;
        customAction(arg0: $LootAction_): A;
        replaceLoot(arg0: $ItemFilter_, arg1: $LootEntry): A;
        replaceLoot(arg0: $ItemFilter_, arg1: $LootEntry, arg2: boolean): A;
        replaceLoot(arg0: $ItemFilter_, arg1: $LootEntry, arg2: boolean, arg3: $DataComponentType_<never>[]): A;
        playerAction(arg0: $Consumer_<$ServerPlayer>): A;
        triggerExplosion(arg0: number, arg1: $Explosion$BlockInteraction_, arg2: boolean): A;
        triggerExplosion(arg0: number, arg1: boolean, arg2: boolean): A;
        addSequenceLoot(...arg0: $LootEntry[]): A;
        modifyLoot(arg0: $ItemFilter_, arg1: $ModifyLootAction$Callback_): A;
    }
    /**
     * Values that may be interpreted as {@link $LootActionContainer}.
     */
    export type $LootActionContainer_<A> = ((arg0: $LootAction) => A);
    export class $LootFunction extends $Record implements $LootFunctionsContainer<$LootItemFunction> {
        addFunction(arg0: $LootItemFunction): $LootItemFunction;
        enchantWithLevels(arg0: $NumberProvider_): $LootItemFunction;
        setCustomData(arg0: $CompoundTag_): $LootItemFunction;
        simulateExplosionDecay(): $LootItemFunction;
        applyEnchantmentBonus(arg0: $Holder_<$Enchantment>, arg1: $NumberProvider_): $LootItemFunction;
        applyEnchantmentBonus(arg0: $NumberProvider_): $LootItemFunction;
        replaceLore(...arg0: $Component_[]): $LootItemFunction;
        jsonFunction(arg0: $JsonObject_): $LootItemFunction;
        toggleTooltips(arg0: $Map_<string, boolean>): $LootItemFunction;
        applyOreBonus(arg0: $Holder_<$Enchantment>): $LootItemFunction;
        enchantRandomly(): $LootItemFunction;
        enchantRandomly(arg0: $HolderSet_<$Enchantment>): $LootItemFunction;
        applyBinomialDistributionBonus(arg0: $Holder_<$Enchantment>, arg1: number, arg2: number): $LootItemFunction;
        applyBonus(arg0: $Holder_<$Enchantment>, arg1: number): $LootItemFunction;
        addLore(...arg0: $Component_[]): $LootItemFunction;
        setName(arg0: $Component_): $LootItemFunction;
        addAttributes(arg0: $Consumer_<$AddAttributesFunction$Builder>): $LootItemFunction;
        enchant(arg0: $Consumer_<$SetEnchantmentsFunction$Builder>): $LootItemFunction;
        enchant(arg0: boolean, arg1: $Consumer_<$SetEnchantmentsFunction$Builder>): $LootItemFunction;
        setCount(arg0: $NumberProvider_): $LootItemFunction;
        smelt(): $LootItemFunction;
        addPotion(arg0: $Potion_): $LootItemFunction;
        damage(arg0: $NumberProvider_): $LootItemFunction;
        limitCount(arg0: $NumberProvider_ | null, arg1: $NumberProvider_ | null): $LootItemFunction;
        constructor();
        set customData(value: $CompoundTag_);
        set name(value: $Component_);
        set count(value: $NumberProvider_);
    }
    /**
     * Values that may be interpreted as {@link $LootFunction}.
     */
    export type $LootFunction_ = {  } | [];
    export class $LootEntryList extends $ListHolder<$LootEntry, $LootPoolEntryContainer> implements $LootEntriesTransformer, $LootEntryAppender {
        collectDebugInfo(arg0: $DebugInfo): void;
        modifyEntry(arg0: $UnaryOperator_<$SimpleLootEntry>, arg1: boolean): $LootEntryList;
        remove(arg0: $IdFilter_): boolean;
        indexOf(arg0: $LootPoolEntryType_): number;
        lastIndexOf(arg0: $LootPoolEntryType_): number;
        iterator(): $ListIterator<$LootEntry>;
        contains(arg0: $LootPoolEntryType_): boolean;
        addEntry(arg0: $LootEntry): $LootEntryList;
        removeEntry(arg0: $Predicate_<$SimpleLootEntry>, arg1: boolean): $LootEntryList;
        modify(arg0: $UnaryOperator_<$LootEntry>): void;
        createVanillaArray(): $List<$LootPoolEntryContainer>;
        modifyEntry(arg0: $UnaryOperator_<$SimpleLootEntry>): $LootEntriesTransformer;
        modifyItemEntry(arg0: $UnaryOperator_<$ItemLootEntry>): $LootEntriesTransformer;
        replaceItem(arg0: $ItemFilter_, arg1: $Item_, arg2: boolean): $LootEntriesTransformer;
        replaceItem(arg0: $ItemFilter_, arg1: $Item_): $LootEntriesTransformer;
        removeEntry(arg0: $Predicate_<$SimpleLootEntry>): $LootEntriesTransformer;
        hasItem(arg0: $ItemFilter_): boolean;
        removeItem(arg0: $ItemFilter_, arg1: boolean): $LootEntriesTransformer;
        removeItem(arg0: $ItemFilter_): $LootEntriesTransformer;
        removeReference(arg0: $IdFilter_, arg1: boolean): $LootEntriesTransformer;
        removeReference(arg0: $IdFilter_): $LootEntriesTransformer;
        removeTag(arg0: string): $LootEntriesTransformer;
        removeTag(arg0: string, arg1: boolean): $LootEntriesTransformer;
        addCustomEntry(arg0: $JsonObject_): $LootEntryAppender;
        constructor();
        constructor(...arg0: $LootEntry[]);
        constructor(arg0: $List_<$LootPoolEntryContainer>);
    }
    export class $LootFunctionList extends $ListHolder<$LootItemFunction, $LootItemFunction> implements $LootFunctionsContainer<$LootFunctionList>, $BiFunction<$ItemStack, $LootContext, $ItemStack> {
        collectDebugInfo(arg0: $DebugInfo): void;
        addFunction(arg0: $LootItemFunction): $LootFunctionList;
        remove(arg0: $IdFilter_): boolean;
        indexOf(arg0: $LootItemFunctionType_<never>): number;
        lastIndexOf(arg0: $LootItemFunctionType_<never>): number;
        replace(arg0: $LootItemFunctionType_<never>, arg1: $LootItemFunction): boolean;
        apply(arg0: $ItemStack_, arg1: $LootContext): $ItemStack;
        contains(arg0: $LootItemFunctionType_<never>): boolean;
        enchantWithLevels(arg0: $NumberProvider_): $LootFunctionList;
        setCustomData(arg0: $CompoundTag_): $LootFunctionList;
        simulateExplosionDecay(): $LootFunctionList;
        applyEnchantmentBonus(arg0: $Holder_<$Enchantment>, arg1: $NumberProvider_): $LootFunctionList;
        applyEnchantmentBonus(arg0: $NumberProvider_): $LootFunctionList;
        replaceLore(...arg0: $Component_[]): $LootFunctionList;
        jsonFunction(arg0: $JsonObject_): $LootFunctionList;
        toggleTooltips(arg0: $Map_<string, boolean>): $LootFunctionList;
        applyOreBonus(arg0: $Holder_<$Enchantment>): $LootFunctionList;
        enchantRandomly(): $LootFunctionList;
        enchantRandomly(arg0: $HolderSet_<$Enchantment>): $LootFunctionList;
        applyBinomialDistributionBonus(arg0: $Holder_<$Enchantment>, arg1: number, arg2: number): $LootFunctionList;
        applyBonus(arg0: $Holder_<$Enchantment>, arg1: number): $LootFunctionList;
        addLore(...arg0: $Component_[]): $LootFunctionList;
        setName(arg0: $Component_): $LootFunctionList;
        addAttributes(arg0: $Consumer_<$AddAttributesFunction$Builder>): $LootFunctionList;
        enchant(arg0: $Consumer_<$SetEnchantmentsFunction$Builder>): $LootFunctionList;
        enchant(arg0: boolean, arg1: $Consumer_<$SetEnchantmentsFunction$Builder>): $LootFunctionList;
        setCount(arg0: $NumberProvider_): $LootFunctionList;
        smelt(): $LootFunctionList;
        addPotion(arg0: $Potion_): $LootFunctionList;
        damage(arg0: $NumberProvider_): $LootFunctionList;
        limitCount(arg0: $NumberProvider_ | null, arg1: $NumberProvider_ | null): $LootFunctionList;
        andThen<V>(arg0: $Function_<$ItemStack, V>): $BiFunction<$ItemStack, $LootContext, V>;
        constructor();
        constructor(arg0: $List_<$LootItemFunction>);
        set customData(value: $CompoundTag_);
        set name(value: $Component_);
        set count(value: $NumberProvider_);
    }
}
