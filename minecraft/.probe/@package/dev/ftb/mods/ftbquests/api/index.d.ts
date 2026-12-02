import { $Consumer_ } from "@package/java/util/function";
import { $Team } from "@package/dev/ftb/mods/ftbteams/api";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $UUID_, $Collection } from "@package/java/util";
import { $Chapter, $QuestLink, $Quest, $TeamData } from "@package/dev/ftb/mods/ftbquests/quest";
export * as event from "@package/dev/ftb/mods/ftbquests/api/event";

declare module "@package/dev/ftb/mods/ftbquests/api" {
    export class $QuestFile {
    }
    export interface $QuestFile {
        forAllQuestLinks(arg0: $Consumer_<$QuestLink>): void;
        getAllTeamData(): $Collection<$TeamData>;
        forAllChapters(arg0: $Consumer_<$Chapter>): void;
        /**
         * @deprecated
         */
        getOrCreateTeamData(arg0: $Entity): $TeamData;
        getOrCreateTeamData(arg0: $Team): $TeamData;
        getOrCreateTeamData(arg0: $UUID_): $TeamData;
        getNullableTeamData(arg0: $UUID_): $TeamData;
        getTeamData(arg0: $Player): ($TeamData) | undefined;
        isServerSide(): boolean;
        canEdit(): boolean;
        forAllQuests(arg0: $Consumer_<$Quest>): void;
        get allTeamData(): $Collection<$TeamData>;
        get serverSide(): boolean;
    }
}
