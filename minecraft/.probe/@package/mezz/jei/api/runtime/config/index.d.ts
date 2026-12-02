import { $Consumer_ } from "@package/java/util/function";
import { $Path } from "@package/java/nio/file";
import { $Component } from "@package/net/minecraft/network/chat";
import { $Collection, $Collection_, $List } from "@package/java/util";

declare module "@package/mezz/jei/api/runtime/config" {
    /**
     * @deprecated
     */
    export class $IJeiConfigFile {
    }
    export interface $IJeiConfigFile {
        getPath(): $Path;
        getCategories(): $List<$IJeiConfigCategory>;
        get path(): $Path;
        get categories(): $List<$IJeiConfigCategory>;
    }
    /**
     * @deprecated
     */
    export class $IJeiConfigValue<T> {
    }
    export interface $IJeiConfigValue<T> {
        getLocalizedDescription(): $Component;
        getDefaultValue(): T;
        getName(): string;
        getValue(): T;
        set(arg0: T): boolean;
        getLocalizedName(): $Component;
        /**
         * @deprecated
         */
        getDescription(): string;
        addListener(arg0: $Consumer_<T>): void;
        getSerializer(): $IJeiConfigValueSerializer<T>;
        get localizedDescription(): $Component;
        get defaultValue(): T;
        get name(): string;
        get value(): T;
        get localizedName(): $Component;
        get description(): string;
        get serializer(): $IJeiConfigValueSerializer<T>;
    }
    /**
     * @deprecated
     */
    export class $IJeiConfigManager {
    }
    export interface $IJeiConfigManager {
        getConfigFiles(): $Collection<$IJeiConfigFile>;
        get configFiles(): $Collection<$IJeiConfigFile>;
    }
    /**
     * Values that may be interpreted as {@link $IJeiConfigManager}.
     */
    export type $IJeiConfigManager_ = (() => $Collection_<$IJeiConfigFile>);
    /**
     * @deprecated
     */
    export class $IJeiConfigValueSerializer<T> {
    }
    export interface $IJeiConfigValueSerializer<T> {
        getValidValuesDescription(): string;
        isValid(arg0: T): boolean;
        deserialize(arg0: string): $IJeiConfigValueSerializer$IDeserializeResult<T>;
        serialize(arg0: T): string;
        getAllValidValues(): ($Collection<T>) | undefined;
        get validValuesDescription(): string;
        get allValidValues(): ($Collection<T>) | undefined;
    }
    /**
     * @deprecated
     */
    export class $IJeiConfigCategory {
    }
    export interface $IJeiConfigCategory {
        getName(): string;
        getConfigValues(): $Collection<$IJeiConfigValue<never>>;
        get name(): string;
        get configValues(): $Collection<$IJeiConfigValue<never>>;
    }
}
