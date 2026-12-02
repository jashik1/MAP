
declare module "@package/dev/tr7zw/entityculling/mixin" {
    export class $DisplayAccessor {
    }
    export interface $DisplayAccessor {
        invokeSetWidth(arg0: number): void;
        invokeSetHeight(arg0: number): void;
    }
    export class $LivingEntityAccessor {
    }
    export interface $LivingEntityAccessor {
        callRefreshDirtyAttributes(): void;
    }
    /**
     * Values that may be interpreted as {@link $LivingEntityAccessor}.
     */
    export type $LivingEntityAccessor_ = (() => void);
    export class $ShulkerAccessor {
    }
    export interface $ShulkerAccessor {
        callUpdatePeekAmount(): boolean;
        callOnPeekAmountChange(): void;
    }
}
