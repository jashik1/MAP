import { $OptionInstance } from "@package/net/minecraft/client";

declare module "@package/com/blamejared/tipthescales/mixin" {
    export class $AccessOptions {
    }
    export interface $AccessOptions {
        tipthescales$setGuiScale(arg0: $OptionInstance<number>): void;
    }
    /**
     * Values that may be interpreted as {@link $AccessOptions}.
     */
    export type $AccessOptions_ = ((arg0: $OptionInstance<number>) => void);
}
