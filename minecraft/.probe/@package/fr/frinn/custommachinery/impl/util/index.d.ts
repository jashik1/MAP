import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $Item } from "@package/net/minecraft/world/item";
import { $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $ResourceLocation, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $Record } from "@package/java/lang";

declare module "@package/fr/frinn/custommachinery/impl/util" {
    export class $IMachineModelLocation {
    }
    export interface $IMachineModelLocation {
        toString(): string;
        getProperties(): string;
        getState(): $BlockState;
        getItem(): $Item;
        getLoc(): $ResourceLocation;
        get properties(): string;
        get state(): $BlockState;
        get item(): $Item;
        get loc(): $ResourceLocation;
    }
    export class $TextureInfo extends $Record {
        v(): number;
        u(): number;
        height(): number;
        width(): number;
        texture(): $ResourceLocation;
        static COMPLETE_CODEC: $NamedCodec<$TextureInfo>;
        static CODEC: $NamedCodec<$TextureInfo>;
        constructor(arg0: $ResourceLocation_);
        constructor(texture: $ResourceLocation_, u: number, v: number);
    }
    /**
     * Values that may be interpreted as {@link $TextureInfo}.
     */
    export type $TextureInfo_ = { v?: number, u?: number, texture?: $ResourceLocation_,  } | [v?: number, u?: number, texture?: $ResourceLocation_, ];
}
