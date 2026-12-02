import { $IStorageProvider_, $MEStorage } from "@package/appeng/api/storage";
import { $IGridNode, $IGridService } from "@package/appeng/api/networking";
import { $KeyCounter } from "@package/appeng/api/stacks";

declare module "@package/appeng/api/networking/storage" {
    export class $IStorageService {
    }
    export interface $IStorageService extends $IGridService {
        getCachedInventory(): $KeyCounter;
        invalidateCache(): void;
        refreshNodeStorageProvider(arg0: $IGridNode): void;
        addGlobalStorageProvider(arg0: $IStorageProvider_): void;
        getInventory(): $MEStorage;
        removeGlobalStorageProvider(arg0: $IStorageProvider_): void;
        refreshGlobalStorageProvider(arg0: $IStorageProvider_): void;
        get cachedInventory(): $KeyCounter;
        get inventory(): $MEStorage;
    }
}
