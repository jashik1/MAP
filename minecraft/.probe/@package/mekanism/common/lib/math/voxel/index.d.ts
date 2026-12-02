import { $Structure$Axis_, $Structure$Axis } from "@package/mekanism/common/lib/multiblock";
import { $BlockPos, $BlockPos_, $Direction } from "@package/net/minecraft/core";
import { $Enum } from "@package/java/lang";
import { $AABB } from "@package/net/minecraft/world/phys";

declare module "@package/mekanism/common/lib/math/voxel" {
    export class $IShape {
    }
    export interface $IShape {
    }
    export class $VoxelCuboid$WallRelative extends $Enum<$VoxelCuboid$WallRelative> {
        static values(): $VoxelCuboid$WallRelative[];
        static valueOf(name: string): $VoxelCuboid$WallRelative;
        isOnEdge(): boolean;
        isOnCorner(): boolean;
        isWall(): boolean;
        static SIDE: $VoxelCuboid$WallRelative;
        static CORNER: $VoxelCuboid$WallRelative;
        static INVALID: $VoxelCuboid$WallRelative;
        static EDGE: $VoxelCuboid$WallRelative;
        get onEdge(): boolean;
        get onCorner(): boolean;
        get wall(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $VoxelCuboid$WallRelative}.
     */
    export type $VoxelCuboid$WallRelative_ = "side" | "edge" | "corner" | "invalid";
    export class $VoxelPlane {
        getMissing(): number;
        size(): number;
        length(): number;
        merge(other: $VoxelPlane): void;
        height(): number;
        getMinRow(): number;
        getMinCol(): number;
        getMaxRow(): number;
        getMaxCol(): number;
        isFull(): boolean;
        isOutside(pos: $BlockPos_): boolean;
        hasFrame(): boolean;
        getAxis(): $Structure$Axis;
        constructor(axis: $Structure$Axis_, pos: $BlockPos_, frame: boolean);
        get missing(): number;
        get minRow(): number;
        get minCol(): number;
        get maxRow(): number;
        get maxCol(): number;
        get full(): boolean;
        get axis(): $Structure$Axis;
    }
    export class $VoxelCuboid$CuboidRelative extends $Enum<$VoxelCuboid$CuboidRelative> {
        static values(): $VoxelCuboid$CuboidRelative[];
        static valueOf(name: string): $VoxelCuboid$CuboidRelative;
        isWall(): boolean;
        static WALLS: $VoxelCuboid$CuboidRelative;
        static OUTSIDE: $VoxelCuboid$CuboidRelative;
        static INSIDE: $VoxelCuboid$CuboidRelative;
        get wall(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $VoxelCuboid$CuboidRelative}.
     */
    export type $VoxelCuboid$CuboidRelative_ = "inside" | "outside" | "walls";
    export class $VoxelCuboid implements $IShape {
        getMatches(pos: $BlockPos_): number;
        getWallRelative(pos: $BlockPos_): $VoxelCuboid$WallRelative;
        asAABB(): $AABB;
        length(): number;
        static from(p1: $VoxelPlane, p2: $VoxelPlane, p1Pos: number, p2Pos: number): $VoxelCuboid;
        height(): number;
        width(): number;
        getMinPos(): $BlockPos;
        isOnEdge(pos: $BlockPos_): boolean;
        setMinPos(minPos: $BlockPos_): void;
        setMaxPos(maxPos: $BlockPos_): void;
        isOnSide(pos: $BlockPos_): boolean;
        getSide(pos: $BlockPos_): $Direction;
        isOnCorner(pos: $BlockPos_): boolean;
        getRelativeLocation(pos: $BlockPos_): $VoxelCuboid$CuboidRelative;
        greaterOrEqual(other: $VoxelCuboid): boolean;
        getCenter(): $BlockPos;
        getMaxPos(): $BlockPos;
        constructor(minPos: $BlockPos_, maxPos: $BlockPos_);
        constructor(length: number, height: number, width: number);
        get center(): $BlockPos;
    }
}
