import { $Level, $Level_ } from "@package/net/minecraft/world/level";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $ServerKubeEvent } from "@package/dev/latvian/mods/kubejs/server";
import { $Map, $UUID_, $Collection_ } from "@package/java/util";
import { $KubeEvent } from "@package/dev/latvian/mods/kubejs/event";
import { $EntityArrayList, $KubePlayerEvent } from "@package/dev/latvian/mods/kubejs/player";
import { $CustomTaskEvent, $ObjectCompletedEvent, $CustomRewardEvent, $ObjectStartedEvent } from "@package/dev/ftb/mods/ftbquests/events";
import { $CommandSourceStack } from "@package/net/minecraft/commands";
import { $Consumer_ } from "@package/java/util/function";
import { $RegistryAccess } from "@package/net/minecraft/core";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $ProgressChange } from "@package/dev/ftb/mods/ftbquests/util";
import { $CustomTask$Check_, $CustomTask } from "@package/dev/ftb/mods/ftbquests/quest/task";
import { $Object } from "@package/java/lang";
import { $CustomFilterDisplayItemsEvent } from "@package/dev/ftb/mods/ftbquests/api/event";
import { $CustomReward } from "@package/dev/ftb/mods/ftbquests/quest/reward";
import { $QuestObjectBase, $TeamData, $BaseQuestFile, $QuestShape, $QuestObjectType, $QuestObject } from "@package/dev/ftb/mods/ftbquests/quest";

declare module "@package/dev/ftb/mods/ftbxmodcompat/neoforge/ftbquests/kubejs" {
    export class $CustomRewardKubeEvent implements $KubePlayerEvent {
        getNotify(): boolean;
        getReward(): $CustomReward;
        getEntity(): $Player;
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
        constructor(e: $CustomRewardEvent);
        get notify(): boolean;
        get reward(): $CustomReward;
        get entity(): $Player;
        get player(): $Player;
        get level(): $Level;
        get registries(): $RegistryAccess;
        get server(): $MinecraftServer;
    }
    export class $CustomTaskKubeEvent implements $KubeEvent {
        setCheckTimer(t: number): void;
        setEnableButton(b: boolean): void;
        setMaxProgress(max: number): void;
        setCheck(c: $CustomTask$Check_): void;
        getTask(): $CustomTask;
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
        event: $CustomTaskEvent;
        set checkTimer(value: number);
        set enableButton(value: boolean);
        set maxProgress(value: number);
        set check(value: $CustomTask$Check_);
        get task(): $CustomTask;
    }
    export class $FTBQuestsKubeJSTeamData {
        getRelativeProgress(id: $Object): number;
        getOnlineMembers(): $EntityArrayList;
        changeProgress(id: $Object, consumer: $Consumer_<$ProgressChange>): void;
        addProgress(id: $Object, progress: number): boolean;
        canStartQuest(id: $Object): boolean;
        getTaskProgress(id: $Object): number;
        getLocked(): boolean;
        isStarted(id: $Object): boolean;
        reset(id: $Object): void;
        getFile(): $BaseQuestFile;
        getData(): $TeamData;
        complete(id: $Object): void;
        isCompleted(id: $Object): boolean;
        setLocked(v: boolean): void;
        constructor();
        get onlineMembers(): $EntityArrayList;
        get file(): $BaseQuestFile;
        get data(): $TeamData;
    }
    export class $FTBQuestsKubeJSWrapper {
        getQuestShapes(): $Map<string, $QuestShape>;
        getQuestObjectTypes(): $Map<string, $QuestObjectType>;
        getServerDataFromPlayer(player: $Player): $FTBQuestsKubeJSPlayerData;
        getServerDataFromSource(source: $CommandSourceStack): $FTBQuestsKubeJSPlayerData;
        getFile(level: $Level_): $BaseQuestFile;
        getObject(level: $Level_, id: $Object): $QuestObjectBase;
        getData(level: $Level_, uuid: $UUID_): $TeamData;
        getData(player: $Player): $TeamData;
        static INSTANCE: $FTBQuestsKubeJSWrapper;
        constructor();
        get questShapes(): $Map<string, $QuestShape>;
        get questObjectTypes(): $Map<string, $QuestObjectType>;
    }
    export class $QuestObjectCompletedKubeEvent extends $ServerKubeEvent {
        getOnlineMembers(): $EntityArrayList;
        getNotifiedPlayers(): $EntityArrayList;
        getObject(): $QuestObject;
        getData(): $FTBQuestsKubeJSTeamDataWrapper;
        getPlayer(): $ServerPlayer;
        server: $MinecraftServer;
        event: $ObjectCompletedEvent<never>;
        constructor(event: $ObjectCompletedEvent<never>);
        get onlineMembers(): $EntityArrayList;
        get notifiedPlayers(): $EntityArrayList;
        get object(): $QuestObject;
        get data(): $FTBQuestsKubeJSTeamDataWrapper;
        get player(): $ServerPlayer;
    }
    export class $FTBQuestsKubeJSTeamDataWrapper extends $FTBQuestsKubeJSTeamData {
        constructor(d: $TeamData);
    }
    export class $FTBQuestsKubeJSPlayerData extends $FTBQuestsKubeJSTeamData {
        constructor(p: $Player);
    }
    export class $QuestObjectStartedKubeEvent extends $ServerKubeEvent {
        getOnlineMembers(): $EntityArrayList;
        getNotifiedPlayers(): $EntityArrayList;
        getObject(): $QuestObject;
        getData(): $FTBQuestsKubeJSTeamDataWrapper;
        getPlayer(): $ServerPlayer;
        server: $MinecraftServer;
        event: $ObjectStartedEvent<never>;
        constructor(event: $ObjectStartedEvent<never>);
        get onlineMembers(): $EntityArrayList;
        get notifiedPlayers(): $EntityArrayList;
        get object(): $QuestObject;
        get data(): $FTBQuestsKubeJSTeamDataWrapper;
        get player(): $ServerPlayer;
    }
    export class $CustomFilterItemKubeEvent implements $KubeEvent {
        addStack(stack: $ItemStack_): void;
        addStacks(stacks: $Collection_<$ItemStack_>): void;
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
        constructor(event: $CustomFilterDisplayItemsEvent);
    }
}
