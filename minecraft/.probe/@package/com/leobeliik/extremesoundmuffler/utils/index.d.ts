import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $ResourceLocation, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $SoundInstance } from "@package/net/minecraft/client/resources/sounds";
import { $SortedMap } from "@package/java/util";

declare module "@package/com/leobeliik/extremesoundmuffler/utils" {
    export class $Anchor {
        deleteAnchor(): void;
        setMuffledSounds(arg0: $SortedMap<$ResourceLocation_, number>): void;
        replaceSound(arg0: $ResourceLocation_, arg1: number): void;
        getAnchorPos(): $BlockPos;
        getMuffledSounds(): $SortedMap<$ResourceLocation, number>;
        removeSound(arg0: $ResourceLocation_): void;
        getAnchorId(): number;
        getRadius(): number;
        setRadius(arg0: number): void;
        addSound(arg0: $ResourceLocation_, arg1: number): void;
        getName(): string;
        getDimension(): $ResourceLocation;
        getY(): string;
        setAnchor(arg0: number): void;
        editAnchor(arg0: string, arg1: number): void;
        static getSound(arg0: $SoundInstance): number;
        getX(): string;
        getZ(): string;
        constructor(arg0: number, arg1: string);
        constructor(arg0: number, arg1: string, arg2: $BlockPos_, arg3: $ResourceLocation_, arg4: number, arg5: $SortedMap<string, number>);
        get anchorPos(): $BlockPos;
        get anchorId(): number;
        get name(): string;
        get dimension(): $ResourceLocation;
        get y(): string;
        set anchor(value: number);
        get x(): string;
        get z(): string;
    }
}
