import { $Level } from "@package/net/minecraft/world/level";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $List, $Map, $List_ } from "@package/java/util";
import { $MachineTile, $MachineStatus_ } from "@package/fr/frinn/custommachinery/api/machine";
import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $Consumer_, $Function_, $BiFunction_, $Function, $Supplier } from "@package/java/util/function";
import { $HolderLookup$Provider, $Registry, $Direction } from "@package/net/minecraft/core";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $ISyncableStuff } from "@package/fr/frinn/custommachinery/api/network";
import { $IComponentHandler } from "@package/fr/frinn/custommachinery/api/component/handler";
import { $Enum, $Object } from "@package/java/lang";
import { $SideConfig, $IOSideConfig$Template } from "@package/fr/frinn/custommachinery/impl/component/config";
export * as handler from "@package/fr/frinn/custommachinery/api/component/handler";

declare module "@package/fr/frinn/custommachinery/api/component" {
    export class $ISideConfigComponent {
    }
    export interface $ISideConfigComponent extends $IMachineComponent {
        getId(): string;
        getConfig(): $SideConfig<never>;
        get id(): string;
        get config(): $SideConfig<never>;
    }
    export class $IDumpComponent {
    }
    export interface $IDumpComponent extends $IMachineComponent {
        dump(arg0: $List_<string>): void;
    }
    export class $IMachineComponent {
    }
    export interface $IMachineComponent {
        onStatusChanged(arg0: $MachineStatus_, arg1: $MachineStatus_, arg2: $Component_): void;
        init(): void;
        getType(): $MachineComponentType<never>;
        getManager(): $IMachineComponentManager;
        getMode(): $ComponentIOMode;
        onRemoved(): void;
        get type(): $MachineComponentType<never>;
        get manager(): $IMachineComponentManager;
        get mode(): $ComponentIOMode;
    }
    export class $IMachineComponentTemplate<T extends $IMachineComponent> {
        static CODEC: $NamedCodec<$IMachineComponentTemplate<$IMachineComponent>>;
    }
    export interface $IMachineComponentTemplate<T extends $IMachineComponent> {
        getId(): string;
        getType(): $MachineComponentType<T>;
        build(arg0: $IMachineComponentManager): T;
        canAccept(arg0: $Object, arg1: boolean, arg2: $IMachineComponentManager): boolean;
        get id(): string;
        get type(): $MachineComponentType<T>;
    }
    export class $ITickableComponent {
    }
    export interface $ITickableComponent extends $IMachineComponent {
        serverTick(): void;
        clientTick(): void;
    }
    export class $MachineComponentType<T extends $IMachineComponent> {
        isDefaultComponent(): boolean;
        getTranslatedName(): $Component;
        getId(): $ResourceLocation;
        static create<T extends $IMachineComponent>(arg0: $NamedCodec<$IMachineComponentTemplate<T>>): $MachineComponentType<T>;
        static create<T extends $IMachineComponent>(arg0: $NamedCodec<$IMachineComponentTemplate<T>>, arg1: $Function_<$IMachineComponentManager, T>): $MachineComponentType<T>;
        static create<T extends $IMachineComponent>(arg0: $Function_<$IMachineComponentManager, T>): $MachineComponentType<T>;
        getHandler(arg0: $IMachineComponentManager, arg1: $List_<T>): $IComponentHandler<T>;
        isSingle(): boolean;
        getDefaultComponentBuilder(): $Function<$IMachineComponentManager, T>;
        setNotSingle(arg0: $BiFunction_<$IMachineComponentManager, $List<T>, $IComponentHandler<T>>): $MachineComponentType<T>;
        getCodec(): $NamedCodec<$IMachineComponentTemplate<T>>;
        static REGISTRY_KEY: $ResourceKey<$Registry<$MachineComponentType<$IMachineComponent>>>;
        get defaultComponent(): boolean;
        get translatedName(): $Component;
        get id(): $ResourceLocation;
        get single(): boolean;
        get defaultComponentBuilder(): $Function<$IMachineComponentManager, T>;
        set notSingle(value: $BiFunction_<$IMachineComponentManager, $List<T>, $IComponentHandler<T>>);
        get codec(): $NamedCodec<$IMachineComponentTemplate<T>>;
    }
    /**
     * Values that may be interpreted as {@link $MachineComponentType}.
     */
    export type $MachineComponentType_<T> = RegistryTypes.CustommachineryComponentType;
    export class $IMachineComponentManager {
    }
    export interface $IMachineComponentManager {
        hasComponent(arg0: $MachineComponentType_<never>): boolean;
        getDumpComponents(): $List<$IDumpComponent>;
        getComparatorInputComponents(): $List<$IComparatorInputComponent>;
        getConfigComponentById(arg0: string): ($ISideConfigComponent) | undefined;
        addUpgradeableComponentValue(arg0: $IMachineComponent, arg1: string, arg2: number, arg3: number, arg4: number, arg5: $Consumer_<number>): $Supplier<number>;
        getLevel(): $Level;
        getTile(): $MachineTile;
        getSyncableComponents(): $List<$ISyncableStuff>;
        getSerializableComponents(): $List<$ISerializableComponent>;
        getTickableComponents(): $List<$ITickableComponent>;
        markDirty(): void;
        getComponent<T extends $IMachineComponent>(arg0: $MachineComponentType_<T>): (T) | undefined;
        getComponentHandler<T extends $IMachineComponent>(arg0: $MachineComponentType_<T>): ($IComponentHandler<T>) | undefined;
        getComponents(): $Map<$MachineComponentType<never>, $IMachineComponent>;
        facing(): $Direction;
        getServer(): $MinecraftServer;
        get dumpComponents(): $List<$IDumpComponent>;
        get comparatorInputComponents(): $List<$IComparatorInputComponent>;
        get level(): $Level;
        get tile(): $MachineTile;
        get syncableComponents(): $List<$ISyncableStuff>;
        get serializableComponents(): $List<$ISerializableComponent>;
        get tickableComponents(): $List<$ITickableComponent>;
        get components(): $Map<$MachineComponentType<never>, $IMachineComponent>;
        get server(): $MinecraftServer;
    }
    export class $ComponentIOMode extends $Enum<$ComponentIOMode> {
        isOutput(): boolean;
        static value(arg0: string): $ComponentIOMode;
        static values(): $ComponentIOMode[];
        static valueOf(arg0: string): $ComponentIOMode;
        isInput(): boolean;
        toComponent(): $Component;
        getBaseConfig(): $IOSideConfig$Template;
        static INPUT: $ComponentIOMode;
        static CODEC: $NamedCodec<$ComponentIOMode>;
        static OUTPUT: $ComponentIOMode;
        static NONE: $ComponentIOMode;
        static BOTH: $ComponentIOMode;
        get output(): boolean;
        get input(): boolean;
        get baseConfig(): $IOSideConfig$Template;
    }
    /**
     * Values that may be interpreted as {@link $ComponentIOMode}.
     */
    export type $ComponentIOMode_ = "input" | "output" | "both" | "none";
    export interface $MachineComponentType<T> extends RegistryMarked<RegistryTypes.CustommachineryComponentTypeTag, RegistryTypes.CustommachineryComponentType> {}
    export class $IComparatorInputComponent {
    }
    export interface $IComparatorInputComponent extends $IMachineComponent {
        getComparatorInput(): number;
        get comparatorInput(): number;
    }
    export class $ISerializableComponent {
    }
    export interface $ISerializableComponent extends $IMachineComponent {
        deserialize(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
        serialize(arg0: $CompoundTag_, arg1: $HolderLookup$Provider): void;
    }
}
