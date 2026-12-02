import { $ISyntheticClassRegistry } from "@package/org/spongepowered/asm/service";
import { $List } from "@package/java/util";
import { $Class } from "@package/java/lang";

declare module "@package/org/spongepowered/asm/mixin/transformer/ext" {
    export class $IExtensionRegistry {
    }
    export interface $IExtensionRegistry {
        getActiveExtensions(): $List<$IExtension>;
        getExtension<T extends $IExtension>(arg0: $Class<$IExtension>): T;
        getExtensions(): $List<$IExtension>;
        getSyntheticClassRegistry(): $ISyntheticClassRegistry;
        get activeExtensions(): $List<$IExtension>;
        get extensions(): $List<$IExtension>;
        get syntheticClassRegistry(): $ISyntheticClassRegistry;
    }
}
