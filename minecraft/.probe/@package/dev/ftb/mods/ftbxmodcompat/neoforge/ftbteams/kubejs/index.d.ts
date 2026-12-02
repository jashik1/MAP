import { $Level } from "@package/net/minecraft/world/level";
import { $RegistryAccess } from "@package/net/minecraft/core";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $Team } from "@package/dev/ftb/mods/ftbteams/api";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $UUID } from "@package/java/util";
import { $Object } from "@package/java/lang";
import { $KubePlayerEvent } from "@package/dev/latvian/mods/kubejs/player";

declare module "@package/dev/ftb/mods/ftbxmodcompat/neoforge/ftbteams/kubejs" {
    export class $KJSTeamWrapper {
        isPartyTeam(): boolean;
        getName(): string;
        getId(): $UUID;
        constructor(team: $Team);
        get partyTeam(): boolean;
        get name(): string;
        get id(): $UUID;
    }
    export class $PlayerTeamKubeEvent implements $KubePlayerEvent {
        getEntity(): $Player;
        getPrevTeam(): $KJSTeamWrapper;
        getCurrentTeam(): $KJSTeamWrapper;
        getPlayer(): $Player;
        getLevel(): $Level;
        getRegistries(): $RegistryAccess;
        getServer(): $MinecraftServer;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(value: $Object): $Object;
        /**
         * Cancels the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(): $Object;
        /**
         * Cancels the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(value: $Object): $Object;
        constructor(player: $ServerPlayer, currentTeam: $Team, prevTeam: $Team);
        get entity(): $Player;
        get prevTeam(): $KJSTeamWrapper;
        get currentTeam(): $KJSTeamWrapper;
        get player(): $Player;
        get level(): $Level;
        get registries(): $RegistryAccess;
        get server(): $MinecraftServer;
    }
}
