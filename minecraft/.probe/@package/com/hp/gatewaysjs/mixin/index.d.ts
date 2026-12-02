import { $DynamicHolder } from "@package/dev/shadowsoffire/placebo/reload";
import { $Gateway } from "@package/dev/shadowsoffire/gateways/gate";

declare module "@package/com/hp/gatewaysjs/mixin" {
    export class $GatewayEntityAccessor {
    }
    export interface $GatewayEntityAccessor {
        getGate(): $DynamicHolder<$Gateway>;
        get gate(): $DynamicHolder<$Gateway>;
    }
    /**
     * Values that may be interpreted as {@link $GatewayEntityAccessor}.
     */
    export type $GatewayEntityAccessor_ = (() => $DynamicHolder<$Gateway>);
}
