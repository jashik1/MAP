import { $Property } from "@package/net/minecraft/world/level/block/state/properties";
import { $Reference2ObjectMap } from "@package/it/unimi/dsi/fastutil/objects";
import { $Table } from "@package/com/google/common/collect";
import { $VoxelShape } from "@package/net/minecraft/world/phys/shapes";
import { $Comparable, $Comparable_ } from "@package/java/lang";
import { $FastMap } from "@package/malte0811/ferritecore/fastmap";

declare module "@package/malte0811/ferritecore/ducks" {
    export class $FastMapStateHolder<S> {
    }
    export interface $FastMapStateHolder<S> {
        getVanillaPropertyMap(): $Reference2ObjectMap<$Property<never>, $Comparable<never>>;
        getStateMap(): $FastMap<S>;
        getNeighborTable(): $Table<$Property<never>, $Comparable<never>, S>;
        setStateIndex(arg0: number): void;
        getStateIndex(): number;
        setStateMap(arg0: $FastMap<S>): void;
        setNeighborTable(arg0: $Table<$Property<never>, $Comparable_<never>, S>): void;
        replacePropertyMap(arg0: $Reference2ObjectMap<$Property<never>, $Comparable_<never>>): void;
        get vanillaPropertyMap(): $Reference2ObjectMap<$Property<never>, $Comparable<never>>;
    }
    export class $BlockStateCacheAccess {
    }
    export interface $BlockStateCacheAccess {
        setCollisionShape(arg0: $VoxelShape): void;
        getOcclusionShapes(): $VoxelShape[];
        setFaceSturdy(arg0: boolean[]): void;
        getFaceSturdy(): boolean[];
        setOcclusionShapes(arg0: $VoxelShape[]): void;
        getCollisionShape(): $VoxelShape;
    }
}
