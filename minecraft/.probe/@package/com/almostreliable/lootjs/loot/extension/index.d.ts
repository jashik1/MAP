import { $MinecraftServer } from "@package/net/minecraft/server";
import { $ItemStack } from "@package/net/minecraft/world/item";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $LootPoolEntryContainer } from "@package/net/minecraft/world/level/storage/loot/entries";
import { $LootItemFunction } from "@package/net/minecraft/world/level/storage/loot/functions";
import { $List, $Map, $List_ } from "@package/java/util";
import { $LootFunctionList, $LootConditionList, $LootEntryList } from "@package/com/almostreliable/lootjs/loot";
import { $Consumer_, $Consumer } from "@package/java/util/function";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $LootType, $LootType_ } from "@package/com/almostreliable/lootjs/core";
import { $DebugInfo } from "@package/com/almostreliable/lootjs/util";
import { $Object } from "@package/java/lang";
import { $LootContextParamSet } from "@package/net/minecraft/world/level/storage/loot/parameters";
import { $Vec3 } from "@package/net/minecraft/world/phys";
import { $LootTable, $LootPool, $LootContext } from "@package/net/minecraft/world/level/storage/loot";
import { $DamageSource } from "@package/net/minecraft/world/damagesource";

declare module "@package/com/almostreliable/lootjs/loot/extension" {
    export class $LootItemFunctionExtension {
    }
    export interface $LootItemFunctionExtension {
        when(arg0: $Consumer_<$LootConditionList>): $LootItemFunction;
    }
    /**
     * Values that may be interpreted as {@link $LootItemFunctionExtension}.
     */
    export type $LootItemFunctionExtension_ = ((arg0: $Consumer<$LootConditionList>) => $LootItemFunction);
    export class $LootParamsExtension {
    }
    export interface $LootParamsExtension {
        getType(): $LootType;
        setType(arg0: $LootType_): void;
    }
    export class $LootContextExtension {
        static cast(arg0: $LootContext): $LootContextExtension;
    }
    export interface $LootContextExtension {
        getEntity(): $Entity;
        isExploded(): boolean;
        getType(): $LootType;
        getServer(): $MinecraftServer;
        getTool(): $ItemStack;
        getPosition(): $Vec3;
        isType(arg0: $LootType_): boolean;
        getData(): $Map<string, $Object>;
        getId(): $ResourceLocation;
        self(): $LootContext;
        getDamageSource(): $DamageSource;
        getExplosionRadius(): number;
        getAttackingEntity(): $Entity;
        getKillerPlayer(): $ServerPlayer;
        get entity(): $Entity;
        get exploded(): boolean;
        get server(): $MinecraftServer;
        get tool(): $ItemStack;
        get position(): $Vec3;
        get data(): $Map<string, $Object>;
        get id(): $ResourceLocation;
        get damageSource(): $DamageSource;
        get explosionRadius(): number;
        get attackingEntity(): $Entity;
        get killerPlayer(): $ServerPlayer;
    }
    export class $LootTableExtension {
        static cast(arg0: $LootTable): $LootTableExtension;
    }
    export interface $LootTableExtension {
        lootjs$getParamSet(): $LootContextParamSet;
        lootjs$getPools(): $List<$LootPool>;
        lootjs$setPools(arg0: $List_<$LootPool>): void;
        lootjs$setParamSet(arg0: $LootContextParamSet): void;
        lootjs$createFunctionList(): $LootFunctionList;
        lootjs$setRandomSequence(arg0: $ResourceLocation_ | null): void;
        lootjs$getRandomSequence(): $ResourceLocation;
    }
    export class $CompositeEntryBaseExtension {
    }
    export interface $CompositeEntryBaseExtension {
        lootjs$getEntries(): $List<$LootPoolEntryContainer>;
    }
    export class $LootPoolExtension {
        static cast(arg0: $LootPool): $LootPoolExtension;
    }
    export interface $LootPoolExtension {
        lootjs$setName(arg0: string): void;
        lootjs$getEntries(): $LootEntryList;
        lootjs$asVanillaPool(): $LootPool;
        lootjs$getConditions(): $LootConditionList;
        lootjs$getFunctions(): $LootFunctionList;
        lootjs$collectDebugInfo(arg0: $DebugInfo): void;
    }
}
