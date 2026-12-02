import { $TagKey, $TagKey_ } from "@package/net/minecraft/tags";
import { $Predicate, $Predicate_, $Function_, $Consumer_ } from "@package/java/util/function";
import { $Codec } from "@package/com/mojang/serialization";
import { $CompoundTag, $Tag } from "@package/net/minecraft/nbt";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $EntityType, $EntityType_, $Entity } from "@package/net/minecraft/world/entity";
import { $Record } from "@package/java/lang";
import { $UUID_, $List_ } from "@package/java/util";

declare module "@package/com/buuz135/industrial/recipe/data" {
    export class $EntityData$TagBuilder {
        putTag(arg0: string, arg1: $Function_<$CompoundTag, $Tag>): $EntityData$TagBuilder;
        putNested(arg0: string, arg1: $Consumer_<$EntityData$TagBuilder>): $EntityData$TagBuilder;
        putBoolean(arg0: string, arg1: boolean): $EntityData$TagBuilder;
        putByte(arg0: string, arg1: number): $EntityData$TagBuilder;
        putShort(arg0: string, arg1: number): $EntityData$TagBuilder;
        putInt(arg0: string, arg1: number): $EntityData$TagBuilder;
        putLong(arg0: string, arg1: number): $EntityData$TagBuilder;
        putFloat(arg0: string, arg1: number): $EntityData$TagBuilder;
        putDouble(arg0: string, arg1: number): $EntityData$TagBuilder;
        build(arg0: $Component_, arg1: $EntityIngredient_): $EntityData;
        putByteArray(arg0: string, arg1: $List_<number>): $EntityData$TagBuilder;
        putByteArray(arg0: string, arg1: number[]): $EntityData$TagBuilder;
        putString(arg0: string, arg1: string): $EntityData$TagBuilder;
        putUUID(arg0: string, arg1: $UUID_): $EntityData$TagBuilder;
        putLongArray(arg0: string, arg1: $List_<number>): $EntityData$TagBuilder;
        putLongArray(arg0: string, arg1: number[]): $EntityData$TagBuilder;
        putIntArray(arg0: string, arg1: $List_<number>): $EntityData$TagBuilder;
        putIntArray(arg0: string, arg1: number[]): $EntityData$TagBuilder;
    }
    export class $EntityIngredient extends $Record implements $Predicate<$EntityType<never>> {
        test(arg0: $Entity | null): boolean;
        test(arg0: $EntityType_<never> | null): boolean;
        isEmpty(): boolean;
        static of(arg0: $TagKey_<$EntityType<never>>): $EntityIngredient;
        static of(arg0: $EntityType_<never>): $EntityIngredient;
        getType(): $EntityType<never>;
        isType(): boolean;
        tag(): $TagKey<$EntityType<never>>;
        isTag(): boolean;
        entityType(): $EntityType<never>;
        or(arg0: $Predicate_<$EntityType<never>>): $Predicate<$EntityType<never>>;
        negate(): $Predicate<$EntityType<never>>;
        and(arg0: $Predicate_<$EntityType<never>>): $Predicate<$EntityType<never>>;
        static CODEC: $Codec<$EntityIngredient>;
        static ANY: $EntityIngredient;
        static EMPTY: $EntityIngredient;
        constructor(entityType: $EntityType_<never> | null, tag: $TagKey_<$EntityType<never>> | null);
        get empty(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $EntityIngredient}.
     */
    export type $EntityIngredient_ = { tag?: $TagKey_<$EntityType<never>>, entityType?: $EntityType_<never>,  } | [tag?: $TagKey_<$EntityType<never>>, entityType?: $EntityType_<never>, ];
    export class $EntityData {
        static of(arg0: $EntityType_<never>): $EntityData;
        static of(arg0: $TagKey_<$EntityType<never>>): $EntityData;
        static builder(): $EntityData$TagBuilder;
        getData(): $CompoundTag;
        getEntity(): $EntityIngredient;
        getDisplay(): $Component;
        static CODEC: $Codec<$EntityData>;
        get data(): $CompoundTag;
        get entity(): $EntityIngredient;
        get display(): $Component;
    }
}
