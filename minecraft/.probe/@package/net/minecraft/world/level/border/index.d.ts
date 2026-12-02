import { $ChunkPos } from "@package/net/minecraft/world/level";
import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $DynamicLike } from "@package/com/mojang/serialization";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $VoxelShape } from "@package/net/minecraft/world/phys/shapes";
import { $Enum } from "@package/java/lang";
import { $Vec3_, $AABB_ } from "@package/net/minecraft/world/phys";

declare module "@package/net/minecraft/world/level/border" {
    export class $BorderChangeListener$DelegateBorderChangeListener implements $BorderChangeListener {
        onBorderSetWarningTime(border: $WorldBorder, newDistance: number): void;
        onBorderSizeLerping(border: $WorldBorder, oldSize: number, arg2: number, newSize: number): void;
        onBorderSetWarningBlocks(border: $WorldBorder, newDistance: number): void;
        onBorderSetDamageSafeZOne(border: $WorldBorder, newAmount: number): void;
        onBorderSetDamagePerBlock(border: $WorldBorder, newAmount: number): void;
        onBorderSizeSet(border: $WorldBorder, newAmount: number): void;
        onBorderCenterSet(border: $WorldBorder, x: number, arg2: number): void;
        constructor(worldBorder: $WorldBorder);
    }
    export class $WorldBorder$MovingBorderExtent implements $WorldBorder$BorderExtent {
    }
    export class $BorderStatus extends $Enum<$BorderStatus> {
        static values(): $BorderStatus[];
        static valueOf(arg0: string): $BorderStatus;
        /**
         * Retrieves the color that the border should be, while in this state.
         */
        getColor(): number;
        static GROWING: $BorderStatus;
        static SHRINKING: $BorderStatus;
        static STATIONARY: $BorderStatus;
        get color(): number;
    }
    /**
     * Values that may be interpreted as {@link $BorderStatus}.
     */
    export type $BorderStatus_ = "growing" | "shrinking" | "stationary";
    export class $BorderChangeListener {
    }
    export interface $BorderChangeListener {
        onBorderSetWarningTime(border: $WorldBorder, warningBlocks: number): void;
        onBorderSizeLerping(border: $WorldBorder, oldSize: number, arg2: number, newSize: number): void;
        onBorderSetWarningBlocks(border: $WorldBorder, warningBlocks: number): void;
        onBorderSetDamageSafeZOne(border: $WorldBorder, damagePerBlock: number): void;
        onBorderSetDamagePerBlock(border: $WorldBorder, damagePerBlock: number): void;
        onBorderSizeSet(border: $WorldBorder, damagePerBlock: number): void;
        onBorderCenterSet(border: $WorldBorder, x: number, arg2: number): void;
    }
    export class $WorldBorder$StaticBorderExtent implements $WorldBorder$BorderExtent {
    }
    export class $WorldBorder$Settings {
        getSize(): number;
        write(nbt: $CompoundTag_): void;
        static read(dynamic: $DynamicLike<never>, defaultValue: $WorldBorder$Settings): $WorldBorder$Settings;
        getDamagePerBlock(): number;
        getSizeLerpTarget(): number;
        getSizeLerpTime(): number;
        getWarningTime(): number;
        getSafeZone(): number;
        getWarningBlocks(): number;
        getCenterZ(): number;
        getCenterX(): number;
        get size(): number;
        get damagePerBlock(): number;
        get sizeLerpTarget(): number;
        get sizeLerpTime(): number;
        get warningTime(): number;
        get safeZone(): number;
        get warningBlocks(): number;
        get centerZ(): number;
        get centerX(): number;
    }
    export class $WorldBorder$BorderExtent {
    }
    export interface $WorldBorder$BorderExtent {
    }
    export class $WorldBorder {
        getMaxX(): number;
        getMinZ(): number;
        getMaxZ(): number;
        setCenter(x: number, arg1: number): void;
        getSize(): number;
        setSize(damagePerBlock: number): void;
        getMinX(): number;
        getStatus(): $BorderStatus;
        setAbsoluteMaxSize(size: number): void;
        tick(): void;
        removeListener(listener: $BorderChangeListener): void;
        getLerpRemainingTime(): number;
        addListener(listener: $BorderChangeListener): void;
        getDamageSafeZone(): number;
        getDamagePerBlock(): number;
        isWithinBounds(x: number, arg1: number, z: number): boolean;
        isWithinBounds(pos: $Vec3_): boolean;
        isWithinBounds(pos: $BlockPos_): boolean;
        isWithinBounds(x: number, arg1: number): boolean;
        isWithinBounds(chunkPos: $ChunkPos): boolean;
        isWithinBounds(box: $AABB_): boolean;
        clampToBounds(pos: $BlockPos_): $BlockPos;
        clampToBounds(x: number, arg1: number, y: number): $BlockPos;
        clampToBounds(pos: $Vec3_): $BlockPos;
        lerpSizeBetween(oldSize: number, arg1: number, newSize: number): void;
        getAbsoluteMaxSize(): number;
        setDamageSafeZone(damagePerBlock: number): void;
        getLerpSpeed(): number;
        setDamagePerBlock(damagePerBlock: number): void;
        getLerpTarget(): number;
        setWarningBlocks(size: number): void;
        getWarningTime(): number;
        setWarningTime(size: number): void;
        applySettings(serializer: $WorldBorder$Settings): void;
        createSettings(): $WorldBorder$Settings;
        getWarningBlocks(): number;
        getCenterZ(): number;
        getCenterX(): number;
        isInsideCloseToBorder(entity: $Entity, bounds: $AABB_): boolean;
        getDistanceToBorder(entity: $Entity): number;
        getDistanceToBorder(x: number, arg1: number): number;
        getCollisionShape(): $VoxelShape;
        static DEFAULT_SETTINGS: $WorldBorder$Settings;
        static MAX_SIZE: number;
        static MAX_CENTER_COORDINATE: number;
        constructor();
        get maxX(): number;
        get minZ(): number;
        get maxZ(): number;
        get minX(): number;
        get status(): $BorderStatus;
        get lerpRemainingTime(): number;
        get lerpSpeed(): number;
        get lerpTarget(): number;
        get centerZ(): number;
        get centerX(): number;
        get collisionShape(): $VoxelShape;
    }
}
