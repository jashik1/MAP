import { $Supplier_, $BiFunction_, $Consumer_, $Consumer, $Supplier } from "@package/java/util/function";
import { $Registry } from "@package/net/minecraft/core";
import { $RegistryFriendlyByteBuf } from "@package/net/minecraft/network";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Class } from "@package/java/lang";

declare module "@package/fr/frinn/custommachinery/api/network" {
    export class $ISyncableStuff {
    }
    export interface $ISyncableStuff {
        getStuffToSync(arg0: $Consumer_<$ISyncable<never, never>>): void;
    }
    /**
     * Values that may be interpreted as {@link $ISyncableStuff}.
     */
    export type $ISyncableStuff_ = ((arg0: $Consumer<$ISyncable<never, never>>) => void);
    export class $DataType<D extends $IData<T>, T> {
        getId(): $ResourceLocation;
        static create<T, D extends $IData<T>>(arg0: $Class<T>, arg1: $BiFunction_<$Supplier<T>, $Consumer<T>, $ISyncable<D, T>>, arg2: $BiFunction_<number, $RegistryFriendlyByteBuf, D>): $DataType<D, T>;
        readData(arg0: number, arg1: $RegistryFriendlyByteBuf): D;
        static createSyncable<T>(arg0: $Class<T>, arg1: $Supplier_<T>, arg2: $Consumer_<T>): $ISyncable<$IData<T>, T>;
        createSyncable(arg0: $Supplier_<T>, arg1: $Consumer_<T>): $ISyncable<D, T>;
        static REGISTRY_KEY: $ResourceKey<$Registry<$DataType<never, never>>>;
        get id(): $ResourceLocation;
    }
    /**
     * Values that may be interpreted as {@link $DataType}.
     */
    export type $DataType_<D, T> = RegistryTypes.CustommachineryDataType;
    export class $IData<T> {
        static readData(arg0: $RegistryFriendlyByteBuf): $IData<never>;
    }
    export interface $IData<T> {
        getValue(): T;
        getType(): $DataType<never, T>;
        getID(): number;
        writeData(arg0: $RegistryFriendlyByteBuf): void;
        get value(): T;
        get type(): $DataType<never, T>;
        get ID(): number;
    }
    export class $ISyncable<D extends $IData<never>, T> {
    }
    export interface $ISyncable<D extends $IData<never>, T> {
        get(): T;
        set(arg0: T): void;
        getData(arg0: number): D;
        needSync(): boolean;
    }
    export interface $DataType<D, T> extends RegistryMarked<RegistryTypes.CustommachineryDataTypeTag, RegistryTypes.CustommachineryDataType> {}
}
