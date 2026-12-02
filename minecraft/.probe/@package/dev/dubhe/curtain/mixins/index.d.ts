import { $Explosion$BlockInteraction, $Level } from "@package/net/minecraft/world/level";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $RandomSource } from "@package/net/minecraft/util";

declare module "@package/dev/dubhe/curtain/mixins" {
    export class $ExplosionAccessor {
    }
    export interface $ExplosionAccessor {
        getRadius(): number;
        getSource(): $Entity;
        getLevel(): $Level;
        getY(): number;
        getBlockInteraction(): $Explosion$BlockInteraction;
        getRandom(): $RandomSource;
        getX(): number;
        getZ(): number;
        isFire(): boolean;
        get radius(): number;
        get source(): $Entity;
        get level(): $Level;
        get y(): number;
        get blockInteraction(): $Explosion$BlockInteraction;
        get random(): $RandomSource;
        get x(): number;
        get z(): number;
        get fire(): boolean;
    }
}
