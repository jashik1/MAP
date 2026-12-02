import { $Level_, $Level } from "@package/net/minecraft/world/level";
import { $InteractionHand, $InteractionHand_ } from "@package/net/minecraft/world";
import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $Event, $ICancellableEvent } from "@package/net/neoforged/bus/api";
import { $ItemStack, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $BlockState_, $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $FishingHook } from "@package/net/minecraft/world/entity/projectile";

declare module "@package/dev/dubhe/curtain/events/events" {
    export class $FishingHookEvent extends $Event {
        getOwner(): $Player;
        constructor(arg0: $FishingHook);
        get owner(): $Player;
    }
    export class $ItemStackEvent$Use extends $ItemStackEvent {
        getLevel(): $Level;
        getUsedHand(): $InteractionHand;
        getPlayer(): $Player;
        constructor(arg0: $ItemStack_, arg1: $Level_, arg2: $Player, arg3: $InteractionHand_);
        get level(): $Level;
        get usedHand(): $InteractionHand;
        get player(): $Player;
    }
    export class $ItemStackEvent$HurtAndBreak extends $ItemStackEvent {
        getPlayer(): $Player;
        getAmount(): number;
        constructor(arg0: $ItemStack_, arg1: number, arg2: $Player);
        get player(): $Player;
        get amount(): number;
    }
    export class $ItemStackEvent extends $Event implements $ICancellableEvent {
        getStack(): $ItemStack;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        get stack(): $ItemStack;
    }
    export class $FishingHookEvent$Catching extends $FishingHookEvent {
        getPos(): $BlockPos;
        constructor(arg0: $FishingHook, arg1: $BlockPos_);
        get pos(): $BlockPos;
    }
    export class $ItemStackEvent$BreakSpeed extends $ItemStackEvent {
        getState(): $BlockState;
        getOriginalSpeed(): number;
        setSpeed(arg0: number): void;
        getSpeed(): number;
        constructor(arg0: $ItemStack_, arg1: $BlockState_, arg2: number, arg3: number);
        get state(): $BlockState;
        get originalSpeed(): number;
    }
}
