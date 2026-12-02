import { $Function_, $Consumer_ } from "@package/java/util/function";
import { $HolderLookup$Provider } from "@package/net/minecraft/core";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $MCDataOutput, $MCDataInput } from "@package/codechicken/lib/data";
import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $ContainerListener } from "@package/net/minecraft/world/inventory";
import { $Collection_, $List_ } from "@package/java/util";
import { $PacketCustom } from "@package/codechicken/lib/packet";
import { $BlockEntity } from "@package/net/minecraft/world/level/block/entity";

declare module "@package/com/brandon3055/brandonscore/lib/datamanager" {
    export class $IDataManager {
    }
    export interface $IDataManager {
        sendToServer(arg0: $IManagedData): void;
        detectAndSendChanges(): void;
        markDirty(): void;
        isClientSide(): boolean;
        readFromNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        receiveSyncData(arg0: $MCDataInput): void;
        createSyncPacket(): $PacketCustom;
        getDataByIndex(arg0: number): $IManagedData;
        getDataByName(arg0: string): $IManagedData;
        writeToNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        get clientSide(): boolean;
    }
    export class $TileDataManager<T extends $BlockEntity> implements $IDataManager {
        sendToServer(arg0: $IManagedData): void;
        writeToStackNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        readFromStackNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        detectAndSendChangesToListeners(arg0: $Collection_<$Player>): void;
        detectAndSendChanges(): void;
        writeSyncNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        readSyncNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        receiveDataFromClient(arg0: $MCDataInput): void;
        register<M extends $IManagedData>(arg0: M): M;
        markDirty(): void;
        isClientSide(): boolean;
        readFromNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        receiveSyncData(arg0: $MCDataInput): void;
        createSyncPacket(): $PacketCustom;
        getDataByIndex(arg0: number): $IManagedData;
        forcePlayerSync(arg0: $ServerPlayer): void;
        getDataByName(arg0: string): $IManagedData;
        setMaxSaveInterval(arg0: number): void;
        forceSync(arg0: $IManagedData): void;
        forceSync(): void;
        writeToNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        forceContainerSync(arg0: $List_<$ContainerListener>): void;
        tile: T;
        constructor(arg0: T);
        get clientSide(): boolean;
        set maxSaveInterval(value: number);
    }
    export class $AbstractManagedData<T> implements $IManagedData {
        addValueListener(arg0: $Consumer_<T>): void;
        getName(): string;
        flags(): $DataFlags;
        init(arg0: $IDataManager, arg1: number): void;
        getIndex(): number;
        isDirty(arg0: boolean): boolean;
        markDirty(): void;
        getDataManager(): $IDataManager;
        addFlags(...arg0: $DataFlags[]): void;
        setCCSCS(): void;
        removeValueListener(arg0: $Consumer_<T>): void;
        constructor(arg0: string, ...arg1: $DataFlags[]);
        get name(): string;
        get index(): number;
        get dataManager(): $IDataManager;
    }
    export class $IManagedData {
    }
    export interface $IManagedData {
        getName(): string;
        flags(): $DataFlags;
        toBytes(arg0: $MCDataOutput): void;
        validate(): void;
        init(arg0: $IDataManager, arg1: number): void;
        getIndex(): number;
        isDirty(arg0: boolean): boolean;
        markDirty(): void;
        toNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        getDataManager(): $IDataManager;
        fromNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        fromBytes(arg0: $MCDataInput): void;
        get name(): string;
        get index(): number;
        get dataManager(): $IDataManager;
    }
    export class $IDataManagerProvider {
    }
    export interface $IDataManagerProvider {
        getDataManager(): $IDataManager;
        get dataManager(): $IDataManager;
    }
    /**
     * Values that may be interpreted as {@link $IDataManagerProvider}.
     */
    export type $IDataManagerProvider_ = (() => $IDataManager);
    export class $ManagedBool extends $AbstractManagedData<boolean> {
        setValidator(arg0: $Function_<boolean, boolean>): $ManagedBool;
        get(): boolean;
        set(arg0: boolean): boolean;
        invert(): boolean;
        constructor(arg0: string, arg1: boolean, ...arg2: $DataFlags[]);
        constructor(arg0: string, ...arg1: $DataFlags[]);
        set validator(value: $Function_<boolean, boolean>);
    }
    export class $DataFlags {
        syncViaPacket(): boolean;
        /**
         * @deprecated
         */
        static DONT_DIRTY: $DataFlags;
        syncTile: boolean;
        saveItem: boolean;
        static SAVE_BOTH_SYNC_CONTAINER: $DataFlags;
        saveNBT: boolean;
        static SYNC_TILE: $DataFlags;
        static SAVE_NBT_SYNC_TILE: $DataFlags;
        static SAVE_NBT_SYNC_CONTAINER: $DataFlags;
        static SYNC_ON_SET: $DataFlags;
        static CLIENT_CONTROL: $DataFlags;
        static SAVE_NBT: $DataFlags;
        static SAVE_BOTH: $DataFlags;
        allowClientControl: boolean;
        static SAVE_BOTH_SYNC_TILE: $DataFlags;
        syncContainer: boolean;
        static SYNC_CONTAINER: $DataFlags;
        static TRIGGER_UPDATE: $DataFlags;
        static SAVE_ITEM: $DataFlags;
        dontMark: boolean;
        static NONE: $DataFlags;
        syncOnSet: boolean;
        triggerUpdate: boolean;
    }
}
