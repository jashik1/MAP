import { $Event } from "@package/net/neoforged/bus/api";
import { $KubeEvent } from "@package/dev/latvian/mods/kubejs/event";
export * as crafting from "@package/com/chen1335/immersiveEngineeringJs/api/crafting";

declare module "@package/com/chen1335/immersiveEngineeringJs/api" {
    export class $IEKubeEvent {
    }
    export interface $IEKubeEvent extends $KubeEvent {
    }
    export class $IEEvent extends $Event implements $IEKubeEvent {
        constructor();
    }
}
