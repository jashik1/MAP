import { $CompoundTag_, $CompoundTag } from "@package/net/minecraft/nbt";

declare module "@package/net/blay09/mods/balm/api/entity" {
    export class $BalmEntity {
    }
    export interface $BalmEntity {
        getNeoForgeBalmData(): $CompoundTag;
        setNeoForgeBalmData(arg0: $CompoundTag_): void;
        setFabricBalmData(arg0: $CompoundTag_): void;
        getForgeBalmData(): $CompoundTag;
        getFabricBalmData(): $CompoundTag;
        setForgeBalmData(arg0: $CompoundTag_): void;
    }
}
