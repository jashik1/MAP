import { $Level } from "@package/net/minecraft/world/level";
import { $ServerLevel } from "@package/net/minecraft/server/level";
import { $GatewayEntity } from "@package/dev/shadowsoffire/gateways/entity";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $List } from "@package/java/util";
import { $BossEventSettings_, $Gateway, $GateRules_, $Wave_, $Wave } from "@package/dev/shadowsoffire/gateways/gate";

declare module "@package/com/hp/gatewaysjs/kubejs/wrapper" {
    export class $GatewayEntityWrapper {
        getServerLevel(): $ServerLevel;
        getGatewayId(): string;
        getSummonerName(): string;
        getSummoner(): $Player;
        getSummonerUuid(): string;
        getSize(): string;
        getId(): number;
        isValid(): boolean;
        getLevel(): $Level;
        isCompleted(): boolean;
        getGateway(): $GatewayWrapper;
        teleport(arg0: number, arg1: number, arg2: number): void;
        getDimension(): string;
        spawnItem(arg0: string, arg1: number): void;
        getWave(): number;
        getTicksActive(): number;
        getMaxWaveTime(): number;
        getCurrentWave(): $WaveWrapper;
        getSetupTime(): number;
        isWaveActive(): boolean;
        getActiveEnemies(): number;
        getY(): number;
        discard(): void;
        getBlockPos(): string;
        spawnParticles(): void;
        spawnCompletionItem(arg0: string, arg1: number): void;
        getNative(): $GatewayEntity;
        playSound(arg0: string): void;
        getUuid(): string;
        getCustomName(): string;
        setCustomName(arg0: string): void;
        getX(): number;
        getZ(): number;
        constructor(arg0: $GatewayEntity);
        get serverLevel(): $ServerLevel;
        get gatewayId(): string;
        get summonerName(): string;
        get summoner(): $Player;
        get summonerUuid(): string;
        get size(): string;
        get id(): number;
        get valid(): boolean;
        get level(): $Level;
        get completed(): boolean;
        get gateway(): $GatewayWrapper;
        get dimension(): string;
        get wave(): number;
        get ticksActive(): number;
        get maxWaveTime(): number;
        get currentWave(): $WaveWrapper;
        get setupTime(): number;
        get waveActive(): boolean;
        get activeEnemies(): number;
        get y(): number;
        get blockPos(): string;
        get native(): $GatewayEntity;
        get uuid(): string;
        get x(): number;
        get z(): number;
    }
    export class $BossSettingsWrapper {
        isDrawAsBar(): boolean;
        hasFog(): boolean;
        constructor(arg0: $BossEventSettings_);
        get drawAsBar(): boolean;
    }
    export class $GateRulesWrapper {
        getSpawnRange(): number;
        isPlayerDamageOnly(): boolean;
        getLeashRange(): number;
        isAllowDimChange(): boolean;
        isRemoveOnFailure(): boolean;
        isAllowDiscarding(): boolean;
        getSpacing(): number;
        isFailOnOutOfBounds(): boolean;
        getFollowRangeBoost(): number;
        getDefaultDropChance(): number;
        constructor(arg0: $GateRules_);
        get spawnRange(): number;
        get playerDamageOnly(): boolean;
        get leashRange(): number;
        get allowDimChange(): boolean;
        get removeOnFailure(): boolean;
        get allowDiscarding(): boolean;
        get spacing(): number;
        get failOnOutOfBounds(): boolean;
        get followRangeBoost(): number;
        get defaultDropChance(): number;
    }
    export class $WaveWrapper {
        getEntityTypes(): $List<string>;
        getModifierCount(): number;
        getEntityCounts(): $List<number>;
        getRewardCount(): number;
        getEntityCount(): number;
        getMaxWaveTime(): number;
        getSetupTime(): number;
        getNative(): $Wave;
        constructor(arg0: $Wave_);
        get entityTypes(): $List<string>;
        get modifierCount(): number;
        get entityCounts(): $List<number>;
        get rewardCount(): number;
        get entityCount(): number;
        get maxWaveTime(): number;
        get setupTime(): number;
        get native(): $Wave;
    }
    export class $GatewayWrapper {
        getBossSettings(): $BossSettingsWrapper;
        getSize(): string;
        getId(): string;
        getRules(): $GateRulesWrapper;
        getColor(): number;
        getScale(): number;
        getNative(): $Gateway;
        constructor(arg0: $Gateway);
        get bossSettings(): $BossSettingsWrapper;
        get size(): string;
        get id(): string;
        get rules(): $GateRulesWrapper;
        get color(): number;
        get scale(): number;
        get native(): $Gateway;
    }
}
