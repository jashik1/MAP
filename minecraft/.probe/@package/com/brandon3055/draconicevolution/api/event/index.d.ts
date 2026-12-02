import { $ModuleHost, $PropertyProvider } from "@package/com/brandon3055/draconicevolution/api/capability";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $Event } from "@package/net/neoforged/bus/api";
import { $IOPStorage } from "@package/com/brandon3055/brandonscore/api/power";

declare module "@package/com/brandon3055/draconicevolution/api/event" {
    export class $ModularItemInitEvent extends $Event {
        getHost(): $ModuleHost;
        getStack(): $ItemStack;
        getPropertyProvider(): $PropertyProvider;
        constructor(arg0: $ItemStack_, arg1: $ModuleHost, arg2: $PropertyProvider);
        get host(): $ModuleHost;
        get stack(): $ItemStack;
        get propertyProvider(): $PropertyProvider;
    }
    export class $ModularEnergyItemInitEvent extends $Event {
        getHost(): $ModuleHost;
        getStack(): $ItemStack;
        getPropertyProvider(): $PropertyProvider;
        getOpStorage(): $IOPStorage;
        constructor(arg0: $ItemStack_, arg1: $ModuleHost, arg2: $PropertyProvider, arg3: $IOPStorage);
        get host(): $ModuleHost;
        get stack(): $ItemStack;
        get propertyProvider(): $PropertyProvider;
        get opStorage(): $IOPStorage;
    }
}
