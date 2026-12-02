import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $Predicate, $Consumer_, $Predicate_, $Function_, $Function } from "@package/java/util/function";
import { $Property } from "@package/net/minecraft/world/level/block/state/properties";
import { $Direction_, $Direction } from "@package/net/minecraft/core";
import { $NamedMapCodec } from "@package/fr/frinn/custommachinery/impl/codec";
import { $BlockInWorld } from "@package/net/minecraft/world/level/block/state/pattern";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $BlockState_, $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $MutableComponent } from "@package/net/minecraft/network/chat";
import { $Block_, $Rotation_ } from "@package/net/minecraft/world/level/block";
import { $VoxelShape } from "@package/net/minecraft/world/phys/shapes";
import { $Iterator, $List, $Map_, $AbstractCollection, $List_ } from "@package/java/util";
export * as sound from "@package/fr/frinn/custommachinery/common/util/sound";

declare module "@package/fr/frinn/custommachinery/common/util" {
    export class $LRU$LRUIterator implements $Iterator<T> {
        reverse(): $LRU$LRUIterator;
        hasNext(): boolean;
        next(): T;
        remove(): void;
        forEachRemaining(arg0: $Consumer_<T>): void;
        constructor(arg0: $LRU<any>);
    }
    export class $PartialBlockState implements $Predicate<$BlockInWorld> {
        getName(): $MutableComponent;
        test(arg0: $BlockInWorld): boolean;
        static of(arg0: string): $PartialBlockState;
        getProperties(): $List<string>;
        rotate(arg0: $Rotation_): $PartialBlockState;
        getBlockState(): $BlockState;
        getNbt(): $CompoundTag;
        or(arg0: $Predicate_<$BlockInWorld>): $Predicate<$BlockInWorld>;
        negate(): $Predicate<$BlockInWorld>;
        and(arg0: $Predicate_<$BlockInWorld>): $Predicate<$BlockInWorld>;
        static CODEC: $NamedCodec<$PartialBlockState>;
        static AIR: $PartialBlockState;
        static MACHINE: $PartialBlockState;
        static ANY: $PartialBlockState;
        constructor(arg0: $BlockState_, arg1: $List_<$Property<never>>, arg2: $CompoundTag_);
        constructor(arg0: $Block_);
        get name(): $MutableComponent;
        get properties(): $List<string>;
        get blockState(): $BlockState;
        get nbt(): $CompoundTag;
    }
    export class $MachineShape implements $Function<$Direction, $VoxelShape> {
        apply(arg0: $Direction_): $VoxelShape;
        compose<V>(arg0: $Function_<V, $Direction>): $Function<V, $VoxelShape>;
        andThen<V>(arg0: $Function_<$VoxelShape, V>): $Function<$Direction, V>;
        static DEFAULT_COLLISION: $MachineShape;
        static CODEC: $NamedCodec<$MachineShape>;
        static DEFAULT: $MachineShape;
        constructor();
        constructor(arg0: $Map_<$Direction_, $VoxelShape>);
    }
    export class $LRU<T> extends $AbstractCollection<T> {
        moveUp(arg0: T): void;
        iterator(): $LRU$LRUIterator;
        getFirst(): T;
        getLast(): T;
        descendingIterator(): $LRU$LRUIterator;
        reverseIterate(arg0: $Consumer_<T>): void;
        constructor();
        get first(): T;
        get last(): T;
    }
    export class $Color {
        getARGB(): number;
        mul(arg0: number): $Color;
        static fromARGB(arg0: number): $Color;
        static fromColors(arg0: number, arg1: number, arg2: number, arg3: number): $Color;
        static fromColors(arg0: number, arg1: number, arg2: number, arg3: number): $Color;
        static fromColors(arg0: number, arg1: number, arg2: number, arg3: number): $Color;
        getGreen(): number;
        getBlue(): number;
        getAlpha(): number;
        getRed(): number;
        static WHITE: $Color;
        static CODEC: $NamedCodec<$Color>;
        static MAP_CODEC: $NamedMapCodec<$Color>;
        static TRANSPARENT_WHITE: $Color;
        static ARRAY_CODEC: $NamedCodec<$Color>;
        static STRING_CODEC: $NamedCodec<$Color>;
        get ARGB(): number;
        get green(): number;
        get blue(): number;
        get alpha(): number;
        get red(): number;
    }
}
