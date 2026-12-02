import { $Direction_ } from "@package/net/minecraft/core";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $Enum } from "@package/java/lang";
import { $Vec2, $Vec3_ } from "@package/net/minecraft/world/phys";

declare module "@package/dev/dubhe/curtain/features/player/helpers" {
    export class $EntityPlayerActionPack$Action {
        static interval(arg0: number, arg1: number): $EntityPlayerActionPack$Action;
        static interval(arg0: number): $EntityPlayerActionPack$Action;
        static once(): $EntityPlayerActionPack$Action;
        static continuous(): $EntityPlayerActionPack$Action;
        offset: number;
        limit: number;
        done: boolean;
    }
    export class $EntityPlayerActionPack$ActionType extends $Enum<$EntityPlayerActionPack$ActionType> {
        static values(): $EntityPlayerActionPack$ActionType[];
        static valueOf(arg0: string): $EntityPlayerActionPack$ActionType;
        preventSpectator: boolean;
        static USE: $EntityPlayerActionPack$ActionType;
        static DROP_ITEM: $EntityPlayerActionPack$ActionType;
        static ATTACK: $EntityPlayerActionPack$ActionType;
        static DROP_STACK: $EntityPlayerActionPack$ActionType;
        static SWAP_HANDS: $EntityPlayerActionPack$ActionType;
        static JUMP: $EntityPlayerActionPack$ActionType;
    }
    /**
     * Values that may be interpreted as {@link $EntityPlayerActionPack$ActionType}.
     */
    export type $EntityPlayerActionPack$ActionType_ = "use" | "attack" | "jump" | "drop_item" | "drop_stack" | "swap_hands";
    export class $EntityPlayerActionPack {
        stopAll(): $EntityPlayerActionPack;
        start(arg0: $EntityPlayerActionPack$ActionType_, arg1: $EntityPlayerActionPack$Action): $EntityPlayerActionPack;
        mount(arg0: boolean): $EntityPlayerActionPack;
        copyFrom(arg0: $EntityPlayerActionPack): void;
        drop(arg0: number, arg1: boolean): void;
        setSlot(arg0: number): void;
        onUpdate(): void;
        setSneaking(arg0: boolean): $EntityPlayerActionPack;
        stopMovement(): $EntityPlayerActionPack;
        setStrafing(arg0: number): $EntityPlayerActionPack;
        setForward(arg0: number): $EntityPlayerActionPack;
        dismount(): $EntityPlayerActionPack;
        look(arg0: $Direction_): $EntityPlayerActionPack;
        look(arg0: $Vec2): $EntityPlayerActionPack;
        look(arg0: number, arg1: number): $EntityPlayerActionPack;
        lookAt(arg0: $Vec3_): $EntityPlayerActionPack;
        turn(arg0: $Vec2): $EntityPlayerActionPack;
        turn(arg0: number, arg1: number): $EntityPlayerActionPack;
        setSprinting(arg0: boolean): $EntityPlayerActionPack;
        constructor(arg0: $ServerPlayer);
        set slot(value: number);
        set sneaking(value: boolean);
        set strafing(value: number);
        set forward(value: number);
        set sprinting(value: boolean);
    }
}
