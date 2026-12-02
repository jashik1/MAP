import { $Map_, $Map } from "@package/java/util";

declare module "@package/com/blamejared/clumps/helper" {
    export class $IClumpedOrb {
    }
    export interface $IClumpedOrb {
        clumps$setClumpedMap(arg0: $Map_<number, number>): void;
        clumps$getClumpedMap(): $Map<number, number>;
        clumps$resolve(): boolean;
    }
}
