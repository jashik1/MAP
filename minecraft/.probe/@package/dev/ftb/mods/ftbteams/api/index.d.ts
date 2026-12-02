import { $NameMap } from "@package/dev/ftb/mods/ftblibrary/config";
import { $CommandSourceStack } from "@package/net/minecraft/commands";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $CompoundTag } from "@package/net/minecraft/nbt";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $Color4I, $Icon } from "@package/dev/ftb/mods/ftblibrary/icon";
import { $TeamPropertyCollection, $TeamProperty } from "@package/dev/ftb/mods/ftbteams/api/property";
import { $Enum } from "@package/java/lang";
import { $UUID_, $UUID, $List, $Map, $Collection, $Set } from "@package/java/util";
import { $StringRepresentable } from "@package/net/minecraft/util";
export * as property from "@package/dev/ftb/mods/ftbteams/api/property";
export * as event from "@package/dev/ftb/mods/ftbteams/api/event";

declare module "@package/dev/ftb/mods/ftbteams/api" {
    export class $TeamManager {
    }
    export interface $TeamManager {
        getTeamByID(arg0: $UUID_): ($Team) | undefined;
        getTeamForPlayer(arg0: $ServerPlayer): ($Team) | undefined;
        isChatRedirected(arg0: $ServerPlayer): boolean;
        getId(): $UUID;
        markDirty(): void;
        getTeams(): $Collection<$Team>;
        getExtraData(): $CompoundTag;
        createPartyTeam(arg0: $ServerPlayer, arg1: string, arg2: string, arg3: $Color4I): $Team;
        getTeamForPlayerID(arg0: $UUID_): ($Team) | undefined;
        setChatRedirected(arg0: $ServerPlayer, arg1: boolean): void;
        getTeamByName(arg0: string): ($Team) | undefined;
        createServerTeam(commandSourceStack: $CommandSourceStack, name: string, description: string, color: $Color4I): $Team;
        createServerTeam(arg0: $CommandSourceStack, arg1: string, arg2: string, arg3: $Color4I, arg4: $UUID_): $Team;
        getServer(): $MinecraftServer;
        getPlayerTeamForPlayerID(arg0: $UUID_): ($Team) | undefined;
        arePlayersInSameTeam(arg0: $UUID_, arg1: $UUID_): boolean;
        getKnownPlayerTeams(): $Map<$UUID, $Team>;
        get id(): $UUID;
        get teams(): $Collection<$Team>;
        get extraData(): $CompoundTag;
        get server(): $MinecraftServer;
        get knownPlayerTeams(): $Map<$UUID, $Team>;
    }
    export class $TeamRank extends $Enum<$TeamRank> implements $StringRepresentable {
        isAllyOrBetter(): boolean;
        isMemberOrBetter(): boolean;
        isOfficerOrBetter(): boolean;
        isInvitedOrBetter(): boolean;
        static values(): $TeamRank[];
        static valueOf(name: string): $TeamRank;
        getDisplayName(): $Component;
        getIcon(): ($Icon) | undefined;
        isAtLeast(rank: $TeamRank_): boolean;
        getSerializedName(): string;
        getPower(): number;
        isOwner(): boolean;
        isEnemyOrWorse(): boolean;
        isNoneOrBetter(): boolean;
        getRemappedEnumConstantName(): string;
        static OWNER: $TeamRank;
        static INVITED: $TeamRank;
        static ALLY: $TeamRank;
        static NAME_MAP: $NameMap<$TeamRank>;
        static ENEMY: $TeamRank;
        static OFFICER: $TeamRank;
        static NONE: $TeamRank;
        static MEMBER: $TeamRank;
        get allyOrBetter(): boolean;
        get memberOrBetter(): boolean;
        get officerOrBetter(): boolean;
        get invitedOrBetter(): boolean;
        get displayName(): $Component;
        get icon(): ($Icon) | undefined;
        get serializedName(): string;
        get power(): number;
        get owner(): boolean;
        get enemyOrWorse(): boolean;
        get noneOrBetter(): boolean;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $TeamRank}.
     */
    export type $TeamRank_ = "enemy" | "none" | "ally" | "invited" | "member" | "officer" | "owner";
    export class $Team {
    }
    export interface $Team {
        sendMessage(arg0: $UUID_, arg1: string): void;
        sendMessage(arg0: $UUID_, arg1: $Component_): void;
        getMessageHistory(): $List<$TeamMessage>;
        getRankForPlayer(arg0: $UUID_): $TeamRank;
        getTeamInfo(): $List<$Component>;
        getPlayersByRank(arg0: $TeamRank_): $Map<$UUID, $TeamRank>;
        isClientTeam(): boolean;
        createParty(arg0: string, arg1: $Color4I): $Team;
        isPartyTeam(): boolean;
        isPlayerTeam(): boolean;
        isServerTeam(): boolean;
        getShortName(): string;
        getOnlineMembers(): $Collection<$ServerPlayer>;
        syncOnePropertyToTeam<T>(arg0: $TeamProperty<T>, arg1: T): void;
        syncOnePropertyToAll<T>(arg0: $MinecraftServer, arg1: $TeamProperty<T>, arg2: T): void;
        getTypeTranslationKey(): string;
        getName(): $Component;
        getProperty<T>(arg0: $TeamProperty<T>): T;
        setProperty<T>(arg0: $TeamProperty<T>, arg1: T): void;
        getProperties(): $TeamPropertyCollection;
        getId(): $UUID;
        getOwner(): $UUID;
        isValid(): boolean;
        markDirty(): void;
        getTeamId(): $UUID;
        getExtraData(): $CompoundTag;
        getColoredName(): $Component;
        getMembers(): $Set<$UUID>;
        get messageHistory(): $List<$TeamMessage>;
        get teamInfo(): $List<$Component>;
        get clientTeam(): boolean;
        get partyTeam(): boolean;
        get playerTeam(): boolean;
        get serverTeam(): boolean;
        get shortName(): string;
        get onlineMembers(): $Collection<$ServerPlayer>;
        get typeTranslationKey(): string;
        get name(): $Component;
        get properties(): $TeamPropertyCollection;
        get id(): $UUID;
        get owner(): $UUID;
        get valid(): boolean;
        get teamId(): $UUID;
        get extraData(): $CompoundTag;
        get coloredName(): $Component;
        get members(): $Set<$UUID>;
    }
    export class $TeamMessage {
    }
    export interface $TeamMessage {
        text(): $Component;
        date(): number;
        sender(): $UUID;
    }
}
