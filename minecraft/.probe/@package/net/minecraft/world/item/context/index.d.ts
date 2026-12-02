import { $Level_, $Level } from "@package/net/minecraft/world/level";
import { $InteractionHand, $InteractionHand_ } from "@package/net/minecraft/world";
import { $BlockPos, $BlockPos_, $Direction_, $Direction } from "@package/net/minecraft/core";
import { $ItemStack, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $UseOnContextAccessor } from "@package/com/simibubi/create/foundation/mixin/accessor";
import { $Vec3, $BlockHitResult } from "@package/net/minecraft/world/phys";

declare module "@package/net/minecraft/world/item/context" {
    export class $BlockPlaceContext extends $UseOnContext {
        canPlace(): boolean;
        static at(context: $BlockPlaceContext, pos: $BlockPos_, direction: $Direction_): $BlockPlaceContext;
        getNearestLookingDirection(): $Direction;
        replacingClickedOnBlock(): boolean;
        getNearestLookingDirections(): $Direction[];
        getNearestLookingVerticalDirection(): $Direction;
        replaceClicked: boolean;
        hitResult: $BlockHitResult;
        constructor(player: $Player, hand: $InteractionHand_, itemStack: $ItemStack_, hitResult: $BlockHitResult);
        constructor(level: $Level_, player: $Player | null, hand: $InteractionHand_, itemStack: $ItemStack_, hitResult: $BlockHitResult);
        constructor(context: $UseOnContext);
        get nearestLookingDirection(): $Direction;
        get nearestLookingDirections(): $Direction[];
        get nearestLookingVerticalDirection(): $Direction;
    }
    export class $DirectionalPlaceContext extends $BlockPlaceContext {
        replaceClicked: boolean;
        hitResult: $BlockHitResult;
        constructor(level: $Level_, pos: $BlockPos_, direction: $Direction_, itemStack: $ItemStack_, face: $Direction_);
    }
    export class $UseOnContext implements $UseOnContextAccessor {
        isSecondaryUseActive(): boolean;
        getLevel(): $Level;
        getHorizontalDirection(): $Direction;
        getRotation(): number;
        getClickedPos(): $BlockPos;
        getClickedFace(): $Direction;
        getHand(): $InteractionHand;
        isInside(): boolean;
        getItemInHand(): $ItemStack;
        getClickLocation(): $Vec3;
        getHitResult(): $BlockHitResult;
        getPlayer(): $Player;
        create$getHitResult(): $BlockHitResult;
        hitResult: $BlockHitResult;
        constructor(player: $Player, hand: $InteractionHand_, hitResult: $BlockHitResult);
        constructor(level: $Level_, player: $Player | null, hand: $InteractionHand_, itemStack: $ItemStack_, hitResult: $BlockHitResult);
        get secondaryUseActive(): boolean;
        get level(): $Level;
        get horizontalDirection(): $Direction;
        get rotation(): number;
        get clickedPos(): $BlockPos;
        get clickedFace(): $Direction;
        get hand(): $InteractionHand;
        get inside(): boolean;
        get itemInHand(): $ItemStack;
        get clickLocation(): $Vec3;
        get player(): $Player;
    }
}
