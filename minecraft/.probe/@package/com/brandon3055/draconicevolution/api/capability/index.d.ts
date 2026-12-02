import { $TechLevel } from "@package/com/brandon3055/brandonscore/api";
import { $HolderLookup$Provider } from "@package/net/minecraft/core";
import { $Stream } from "@package/java/util/stream";
import { $ItemStack_ } from "@package/net/minecraft/world/item";
import { $Component_ } from "@package/net/minecraft/network/chat";
import { $ModuleEntity, $ModuleContext, $InstallResult } from "@package/com/brandon3055/draconicevolution/api/modules/lib";
import { $ModuleData } from "@package/com/brandon3055/draconicevolution/api/modules/data";
import { $AutoCloseable } from "@package/java/lang";
import { $UUID, $List, $Map_, $List_, $Collection } from "@package/java/util";
import { $BooleanProperty, $ConfigProperty, $IntegerProperty, $DecimalProperty } from "@package/com/brandon3055/draconicevolution/api/config";
import { $Module, $ModuleType, $Module_, $ModuleCategory } from "@package/com/brandon3055/draconicevolution/api/modules";

declare module "@package/com/brandon3055/draconicevolution/api/capability" {
    export class $ModuleHost {
        static checkAddModule(arg0: $ModuleHost, arg1: $Module_<never>): $InstallResult;
    }
    export interface $ModuleHost extends $IdentityProvider, $AutoCloseable, $PropertyProvider {
        getAdditionalTypes(): $Collection<$ModuleType<never>>;
        removeModule(arg0: $ModuleEntity<never>, arg1: $ModuleContext): void;
        isModuleSupported(arg0: $ModuleEntity<never>): boolean;
        getTypeBlackList(): $Collection<$ModuleType<never>>;
        checkRemoveModule(arg0: $ModuleEntity<never>, arg1: $List_<$Component_>): boolean;
        getHostTechLevel(): $TechLevel;
        getDataInformation<T extends $ModuleData<T>>(arg0: T, arg1: $Map_<$Component_, $Component_>, arg2: $ModuleContext): void;
        addInformation(arg0: $Map_<$Component_, $Component_>, arg1: $ModuleContext): void;
        getModuleEntities(): $List<$ModuleEntity<never>>;
        getInstalledTypes(): $Stream<$ModuleType<never>>;
        handleTick(arg0: $ModuleContext): void;
        getModuleCategories(): $Collection<$ModuleCategory>;
        close(): void;
        save(): void;
        markDirty(): void;
        addModule(arg0: $ModuleEntity<never>, arg1: $ModuleContext): void;
        getModules(): $Stream<$Module<never>>;
        getGridWidth(): number;
        getGridHeight(): number;
        getEntitiesByType(arg0: $ModuleType<never>): $Stream<$ModuleEntity<never>>;
        getModuleData<T extends $ModuleData<T>>(arg0: $ModuleType<T>, arg1: T): T;
        getModuleData<T extends $ModuleData<T>>(arg0: $ModuleType<T>): T;
        get additionalTypes(): $Collection<$ModuleType<never>>;
        get typeBlackList(): $Collection<$ModuleType<never>>;
        get hostTechLevel(): $TechLevel;
        get moduleEntities(): $List<$ModuleEntity<never>>;
        get installedTypes(): $Stream<$ModuleType<never>>;
        get moduleCategories(): $Collection<$ModuleCategory>;
        get modules(): $Stream<$Module<never>>;
        get gridWidth(): number;
        get gridHeight(): number;
    }
    export class $IdentityProvider {
        static resolveDuplicateIdentities(arg0: $Stream<$ItemStack_>, arg1: $HolderLookup$Provider): void;
    }
    export interface $IdentityProvider {
        regenIdentity(): void;
        getIdentity(): $UUID;
        get identity(): $UUID;
    }
    export class $PropertyProvider {
    }
    export interface $PropertyProvider extends $IdentityProvider, $AutoCloseable {
        getBool(arg0: string): $BooleanProperty;
        hasBool(arg0: string): boolean;
        hasDecimal(arg0: string): boolean;
        hasInt(arg0: string): boolean;
        getDecimal(arg0: string): $DecimalProperty;
        getProperty(arg0: string): $ConfigProperty;
        getInt(arg0: string): $IntegerProperty;
        getProperties(): $Collection<$ConfigProperty>;
        close(): void;
        getProviderName(): string;
        markDirty(): void;
        hasProperty(arg0: string): boolean;
        get properties(): $Collection<$ConfigProperty>;
        get providerName(): string;
    }
}
