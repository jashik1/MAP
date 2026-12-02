import { $Codec } from "@package/com/mojang/serialization";
import { $Entity, $EntityDimensions, $LivingEntity } from "@package/net/minecraft/world/entity";
import { $RandomAttributeModifier, $RandomAttributeModifier_, $ChancedEffectInstance, $ChancedEffectInstance_ } from "@package/dev/shadowsoffire/placebo/json";
import { $Attribute, $AttributeModifier$Operation_ } from "@package/net/minecraft/world/entity/ai/attributes";
import { $List, $List_ } from "@package/java/util";
import { $Consumer_ } from "@package/java/util/function";
import { $DecimalFormat } from "@package/java/text";
import { $SoundEvent } from "@package/net/minecraft/sounds";
import { $ServerLevel } from "@package/net/minecraft/server/level";
import { $Holder_, $Holder } from "@package/net/minecraft/core";
import { $Method } from "@package/java/lang/reflect";
import { $CodecProvider, $CodecMap } from "@package/dev/shadowsoffire/placebo/codec";
import { $MethodHandle } from "@package/java/lang/invoke";
import { $Enum, $Record, $Object } from "@package/java/lang";
import { $Level_ } from "@package/net/minecraft/world/level";
import { $ItemStack, $Item$TooltipContext, $TooltipFlag } from "@package/net/minecraft/world/item";
import { $MutableComponent, $Component_, $TextColor, $Component } from "@package/net/minecraft/network/chat";
import { $GatewayEntity, $GatewayEntity$FailureReason_ } from "@package/dev/shadowsoffire/gateways/entity";
import { $MobEffect } from "@package/net/minecraft/world/effect";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $GearSet, $GearSet_ } from "@package/dev/shadowsoffire/placebo/systems/gear";
import { $AtomicInteger } from "@package/java/util/concurrent/atomic";
import { $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $DynamicHolder } from "@package/dev/shadowsoffire/placebo/reload";
import { $Vec3, $Vec3_ } from "@package/net/minecraft/world/phys";

declare module "@package/dev/shadowsoffire/gateways/gate" {
    export class $Gateway {
    }
    export interface $Gateway extends $CodecProvider<$Gateway> {
        size(): $Gateway$Size;
        color(): $TextColor;
        spawnAlgo(): $SpawnAlgorithms$SpawnAlgorithm;
        rules(): $GateRules;
        failures(): $List<$Failure>;
        createEntity(arg0: $Level_, arg1: $Player): $GatewayEntity;
        canOpen(arg0: $Player): $Component;
        bossSettings(): $BossEventSettings;
        getLeashRangeSq(): number;
        soundtrack(): $Holder<$SoundEvent>;
        appendPearlTooltip(arg0: $Item$TooltipContext, arg1: $List_<$Component_>, arg2: $TooltipFlag): void;
        renderBossBar(arg0: $GatewayEntity, arg1: $Object, arg2: number, arg3: number, arg4: boolean): void;
        get leashRangeSq(): number;
    }
    export class $WaveModifier {
        static initCodecs(): void;
        static CODEC: $CodecMap<$WaveModifier>;
        static ID_COUNTER: $AtomicInteger;
    }
    export interface $WaveModifier extends $CodecProvider<$WaveModifier> {
        /**
         * @deprecated
         */
        apply(arg0: $LivingEntity): void;
        apply(arg0: $LivingEntity, arg1: $GatewayEntity): void;
        appendHoverText(arg0: $Item$TooltipContext, arg1: $Consumer_<$MutableComponent>): void;
    }
    export class $WaveEntity {
        static initCodecs(): void;
        static CODEC: $CodecMap<$WaveEntity>;
    }
    export interface $WaveEntity extends $CodecProvider<$WaveEntity> {
        getCount(): number;
        getDescription(): $MutableComponent;
        createEntity(arg0: $ServerLevel, arg1: $GatewayEntity): $LivingEntity;
        /**
         * @deprecated
         */
        createEntity(arg0: $Level_): $LivingEntity;
        shouldFinalizeSpawn(): boolean;
        get count(): number;
        get description(): $MutableComponent;
    }
    export class $WaveModifier$AttributeModifier extends $Record implements $WaveModifier {
        apply(arg0: $LivingEntity, arg1: $GatewayEntity): void;
        static create(arg0: $Holder_<$Attribute>, arg1: $AttributeModifier$Operation_, arg2: number): $WaveModifier$AttributeModifier;
        modifier(): $RandomAttributeModifier;
        appendHoverText(arg0: $Item$TooltipContext, arg1: $Consumer_<$MutableComponent>): void;
        getCodec(): $Codec<$WaveModifier>;
        /**
         * @deprecated
         */
        apply(arg0: $LivingEntity): void;
        static CODEC: $Codec<$WaveModifier$AttributeModifier>;
        constructor(modifier: $RandomAttributeModifier_);
        get codec(): $Codec<$WaveModifier>;
    }
    /**
     * Values that may be interpreted as {@link $WaveModifier$AttributeModifier}.
     */
    export type $WaveModifier$AttributeModifier_ = { modifier?: $RandomAttributeModifier_,  } | [modifier?: $RandomAttributeModifier_, ];
    export class $SpawnAlgorithms$SpawnAlgorithm {
    }
    export interface $SpawnAlgorithms$SpawnAlgorithm {
        spawn(arg0: $ServerLevel, arg1: $Vec3_, arg2: $GatewayEntity, arg3: $Entity): $Vec3;
    }
    /**
     * Values that may be interpreted as {@link $SpawnAlgorithms$SpawnAlgorithm}.
     */
    export type $SpawnAlgorithms$SpawnAlgorithm_ = ((arg0: $ServerLevel, arg1: $Vec3, arg2: $GatewayEntity, arg3: $Entity) => $Vec3_);
    export class $Reward {
        static initCodecs(): void;
        static dropFromLootTable: $Method;
        static CODEC: $CodecMap<$Reward>;
        static DROP_LOOT: $MethodHandle;
    }
    export interface $Reward extends $CodecProvider<$Reward> {
        appendHoverText(arg0: $Item$TooltipContext, arg1: $Consumer_<$MutableComponent>): void;
        generateLoot(arg0: $ServerLevel, arg1: $GatewayEntity, arg2: $Player, arg3: $Consumer_<$ItemStack>): void;
    }
    export class $GateRules$Builder {
        spawnRange(arg0: number): $GateRules$Builder;
        requiresNearbyPlayer(arg0: boolean): $GateRules$Builder;
        build(): $GateRules;
        lives(arg0: number): $GateRules$Builder;
        leashRange(arg0: number): $GateRules$Builder;
        allowDimChange(arg0: boolean): $GateRules$Builder;
        allowDiscarding(arg0: boolean): $GateRules$Builder;
        failOnOutOfBounds(arg0: boolean): $GateRules$Builder;
        removeOnFailure(arg0: boolean): $GateRules$Builder;
        playerDamageOnly(arg0: boolean): $GateRules$Builder;
        spacing(arg0: number): $GateRules$Builder;
        defaultDropChance(arg0: number): $GateRules$Builder;
        followRangeBoost(arg0: number): $GateRules$Builder;
        constructor();
    }
    export class $Gateway$Size extends $Enum<$Gateway$Size> {
        static values(): $Gateway$Size[];
        static valueOf(arg0: string): $Gateway$Size;
        getDims(): $EntityDimensions;
        getScale(): number;
        static SMALL: $Gateway$Size;
        static CODEC: $Codec<$Gateway$Size>;
        static MEDIUM: $Gateway$Size;
        static LARGE: $Gateway$Size;
        get dims(): $EntityDimensions;
        get scale(): number;
    }
    /**
     * Values that may be interpreted as {@link $Gateway$Size}.
     */
    export type $Gateway$Size_ = "small" | "medium" | "large";
    export class $BossEventSettings extends $Record {
        mode(): $BossEventSettings$Mode;
        drawAsName(): boolean;
        fog(): boolean;
        drawAsBar(): boolean;
        static CODEC: $Codec<$BossEventSettings>;
        static DEFAULT: $BossEventSettings;
        constructor(mode: $BossEventSettings$Mode_, fog: boolean);
    }
    /**
     * Values that may be interpreted as {@link $BossEventSettings}.
     */
    export type $BossEventSettings_ = { fog?: boolean, mode?: $BossEventSettings$Mode_,  } | [fog?: boolean, mode?: $BossEventSettings$Mode_, ];
    export class $WaveModifier$EffectModifier extends $Record implements $WaveModifier {
        apply(arg0: $LivingEntity, arg1: $GatewayEntity): void;
        static create(arg0: $Holder_<$MobEffect>, arg1: number): $WaveModifier$EffectModifier;
        static create(arg0: $Holder_<$MobEffect>, arg1: number, arg2: boolean, arg3: boolean): $WaveModifier$EffectModifier;
        appendHoverText(arg0: $Item$TooltipContext, arg1: $Consumer_<$MutableComponent>): void;
        effect(): $ChancedEffectInstance;
        getCodec(): $Codec<$WaveModifier>;
        /**
         * @deprecated
         */
        apply(arg0: $LivingEntity): void;
        static CODEC: $Codec<$WaveModifier$EffectModifier>;
        constructor(effect: $ChancedEffectInstance_);
        get codec(): $Codec<$WaveModifier>;
    }
    /**
     * Values that may be interpreted as {@link $WaveModifier$EffectModifier}.
     */
    export type $WaveModifier$EffectModifier_ = { effect?: $ChancedEffectInstance_,  } | [effect?: $ChancedEffectInstance_, ];
    export class $GateRules extends $Record {
        spawnRange(): number;
        requiresNearbyPlayer(): boolean;
        static builder(): $GateRules$Builder;
        lives(): number;
        leashRange(): number;
        allowDimChange(): boolean;
        allowDiscarding(): boolean;
        failOnOutOfBounds(): boolean;
        removeOnFailure(): boolean;
        buildDeviations(): $List<$MutableComponent>;
        playerDamageOnly(): boolean;
        spacing(): number;
        defaultDropChance(): number;
        followRangeBoost(): number;
        static CODEC: $Codec<$GateRules>;
        static FORMAT: $DecimalFormat;
        static DEFAULT: $GateRules;
        constructor(spawnRange: number, leashRange: number, allowDiscarding: boolean, allowDimChange: boolean, playerDamageOnly: boolean, removeOnFailure: boolean, failOnOutOfBounds: boolean, spacing: number, followRangeBoost: number, defaultDropChance: number, requiresNearbyPlayer: boolean, lives: number);
    }
    /**
     * Values that may be interpreted as {@link $GateRules}.
     */
    export type $GateRules_ = { failOnOutOfBounds?: boolean, leashRange?: number, requiresNearbyPlayer?: boolean, playerDamageOnly?: boolean, defaultDropChance?: number, spacing?: number, spawnRange?: number, lives?: number, allowDimChange?: boolean, followRangeBoost?: number, allowDiscarding?: boolean, removeOnFailure?: boolean,  } | [failOnOutOfBounds?: boolean, leashRange?: number, requiresNearbyPlayer?: boolean, playerDamageOnly?: boolean, defaultDropChance?: number, spacing?: number, spawnRange?: number, lives?: number, allowDimChange?: boolean, followRangeBoost?: number, allowDiscarding?: boolean, removeOnFailure?: boolean, ];
    export class $Failure {
        static initCodecs(): void;
        static CODEC: $CodecMap<$Failure>;
    }
    export interface $Failure extends $CodecProvider<$Failure> {
        appendHoverText(arg0: $Item$TooltipContext, arg1: $Consumer_<$MutableComponent>): void;
        onFailure(arg0: $ServerLevel, arg1: $GatewayEntity, arg2: $Player, arg3: $GatewayEntity$FailureReason_): void;
    }
    export class $Wave extends $Record {
        modifiers(): $List<$WaveModifier>;
        static builder(): $Wave$Builder;
        spawnWave(arg0: $ServerLevel, arg1: $Vec3_, arg2: $GatewayEntity): $List<$LivingEntity>;
        setupTime(): number;
        rewards(): $List<$Reward>;
        entities(): $List<$WaveEntity>;
        maxWaveTime(): number;
        spawnRewards(arg0: $ServerLevel, arg1: $GatewayEntity, arg2: $Player): $List<$ItemStack>;
        static spawnWaveEntity(arg0: $ServerLevel, arg1: $Vec3_, arg2: $GatewayEntity, arg3: $Wave_, arg4: $WaveEntity): $LivingEntity;
        static CODEC: $Codec<$Wave>;
        constructor(entities: $List_<$WaveEntity>, modifiers: $List_<$WaveModifier>, rewards: $List_<$Reward>, maxWaveTime: number, setupTime: number);
    }
    /**
     * Values that may be interpreted as {@link $Wave}.
     */
    export type $Wave_ = { maxWaveTime?: number, rewards?: $List_<$Reward>, modifiers?: $List_<$WaveModifier>, entities?: $List_<$WaveEntity>, setupTime?: number,  } | [maxWaveTime?: number, rewards?: $List_<$Reward>, modifiers?: $List_<$WaveModifier>, entities?: $List_<$WaveEntity>, setupTime?: number, ];
    export class $BossEventSettings$Mode extends $Enum<$BossEventSettings$Mode> {
        static values(): $BossEventSettings$Mode[];
        static valueOf(arg0: string): $BossEventSettings$Mode;
        static NAME_PLATE: $BossEventSettings$Mode;
        static CODEC: $Codec<$BossEventSettings$Mode>;
        static BOSS_BAR: $BossEventSettings$Mode;
    }
    /**
     * Values that may be interpreted as {@link $BossEventSettings$Mode}.
     */
    export type $BossEventSettings$Mode_ = "boss_bar" | "name_plate";
    export class $Wave$Builder {
        modifiers(arg0: $List_<$WaveModifier>): $Wave$Builder;
        build(): $Wave;
        modifier(arg0: $WaveModifier): $Wave$Builder;
        setupTime(arg0: number): $Wave$Builder;
        rewards(arg0: $List_<$Reward>): $Wave$Builder;
        entities(arg0: $List_<$WaveEntity>): $Wave$Builder;
        entity(arg0: $WaveEntity): $Wave$Builder;
        maxWaveTime(arg0: number): $Wave$Builder;
        reward(arg0: $Reward): $Wave$Builder;
        constructor();
        set upTime(value: number);
    }
    export class $WaveModifier$GearSetModifier extends $Record implements $WaveModifier {
        apply(arg0: $LivingEntity, arg1: $GatewayEntity): void;
        set(): $DynamicHolder<$GearSet>;
        static create(arg0: $ResourceLocation_): $WaveModifier$GearSetModifier;
        appendHoverText(arg0: $Item$TooltipContext, arg1: $Consumer_<$MutableComponent>): void;
        getCodec(): $Codec<$WaveModifier>;
        /**
         * @deprecated
         */
        apply(arg0: $LivingEntity): void;
        static CODEC: $Codec<$WaveModifier$GearSetModifier>;
        constructor(set: $DynamicHolder<$GearSet_>);
        get codec(): $Codec<$WaveModifier>;
    }
    /**
     * Values that may be interpreted as {@link $WaveModifier$GearSetModifier}.
     */
    export type $WaveModifier$GearSetModifier_ = { set?: $DynamicHolder<$GearSet_>,  } | [set?: $DynamicHolder<$GearSet_>, ];
}
