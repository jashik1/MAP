import { $FriendlyByteBuf } from "@package/net/minecraft/network";
import { $UUID_, $Date, $UUID } from "@package/java/util";
import { $QuestObjectBase } from "@package/dev/ftb/mods/ftbquests/quest";
import { $StreamCodec } from "@package/net/minecraft/network/codec";

declare module "@package/dev/ftb/mods/ftbquests/util" {
    export class $ProgressChange {
        shouldNotify(): boolean;
        shouldReset(): boolean;
        setReset(reset: boolean): $ProgressChange;
        withNotifications(): $ProgressChange;
        static createServerSide(origin: number, reset: boolean, playerId: $UUID_, notifications: boolean): $ProgressChange;
        maybeForceProgress(teamId: $UUID_): void;
        getPlayerId(): $UUID;
        isValid(): boolean;
        getDate(): $Date;
        static STREAM_CODEC: $StreamCodec<$FriendlyByteBuf, $ProgressChange>;
        constructor(origin: $QuestObjectBase, playerId: $UUID_);
        set reset(value: boolean);
        get playerId(): $UUID;
        get valid(): boolean;
        get date(): $Date;
    }
}
