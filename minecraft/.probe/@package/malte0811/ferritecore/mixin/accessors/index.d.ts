import { $Direction$Axis } from "@package/net/minecraft/core";
import { $DoubleList } from "@package/it/unimi/dsi/fastutil/doubles";
import { $VoxelShape, $DiscreteVoxelShape } from "@package/net/minecraft/world/phys/shapes";
import { $BitSet } from "@package/java/util";

declare module "@package/malte0811/ferritecore/mixin/accessors" {
    export class $BitSetDVSAccess {
    }
    export interface $BitSetDVSAccess extends $DiscreteVSAccess {
        getYMin(): number;
        getStorage(): $BitSet;
        getXMin(): number;
        getZMin(): number;
        getZMax(): number;
        getXMax(): number;
        getYMax(): number;
        get YMin(): number;
        get storage(): $BitSet;
        get XMin(): number;
        get ZMin(): number;
        get ZMax(): number;
        get XMax(): number;
        get YMax(): number;
    }
    export class $SliceShapeAccess {
    }
    export interface $SliceShapeAccess extends $VoxelShapeAccess {
        getDelegate(): $VoxelShape;
        getAxis(): $Direction$Axis;
        get delegate(): $VoxelShape;
        get axis(): $Direction$Axis;
    }
    export class $DiscreteVSAccess {
    }
    export interface $DiscreteVSAccess {
        getZSize(): number;
        getXSize(): number;
        getYSize(): number;
        get ZSize(): number;
        get XSize(): number;
        get YSize(): number;
    }
    export class $ArrayVSAccess {
    }
    export interface $ArrayVSAccess extends $VoxelShapeAccess {
        getXPoints(): $DoubleList;
        getYPoints(): $DoubleList;
        setZPoints(arg0: $DoubleList): void;
        getZPoints(): $DoubleList;
        setXPoints(arg0: $DoubleList): void;
        setYPoints(arg0: $DoubleList): void;
    }
    export class $BakedQuadAccess {
    }
    export interface $BakedQuadAccess {
        setVertices(arg0: number[]): void;
        set vertices(value: number[]);
    }
    /**
     * Values that may be interpreted as {@link $BakedQuadAccess}.
     */
    export type $BakedQuadAccess_ = ((arg0: number[]) => void);
    export class $SubShapeAccess {
    }
    export interface $SubShapeAccess extends $DiscreteVSAccess {
        getParent(): $DiscreteVoxelShape;
        getStartZ(): number;
        getEndX(): number;
        getEndZ(): number;
        getStartX(): number;
        getStartY(): number;
        getEndY(): number;
        get parent(): $DiscreteVoxelShape;
        get startZ(): number;
        get endX(): number;
        get endZ(): number;
        get startX(): number;
        get startY(): number;
        get endY(): number;
    }
    export class $VoxelShapeAccess {
    }
    export interface $VoxelShapeAccess {
        setShape(arg0: $DiscreteVoxelShape): void;
        getFaces(): $VoxelShape[];
        setFaces(arg0: $VoxelShape[]): void;
        getShape(): $DiscreteVoxelShape;
    }
}
