import { $Object, $Class } from "@package/java/lang";

declare module "@package/dev/tr7zw/entityculling/versionless/occlusionculling/provider" {
    export class $ChunkSectionProvider {
    }
    export interface $ChunkSectionProvider {
        ec$isDirty(): boolean;
        ec$getProviderData<T>(arg0: $Class<T>): T;
        ec$setDirty(arg0: boolean): void;
        ec$setProviderData(arg0: $Object): void;
    }
}
