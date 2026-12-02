import { $Level_ } from "@package/net/minecraft/world/level";
import { $BlockPos_ } from "@package/net/minecraft/core";
import { $ItemStack } from "@package/net/minecraft/world/item";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $GatewayWrapper } from "@package/com/hp/gatewaysjs/kubejs/wrapper";
import { $List } from "@package/java/util";
import { $GatewayBuilder } from "@package/com/hp/gatewaysjs/kubejs/builder";

declare module "@package/com/hp/gatewaysjs/kubejs/binding" {
    export class $GatewayAPI {
        static getGatewayCount(): number;
        static createGateway(arg0: $Level_, arg1: string, arg2: number, arg3: number, arg4: number, arg5: $Player): boolean;
        static getAllGatewayIds(): $List<string>;
        static getAllGatewayIds(arg0: string): $List<string>;
        static getGatewayType(arg0: string): string;
        static createGatewayAtPos(arg0: $Level_, arg1: string, arg2: $BlockPos_, arg3: $Player): boolean;
        static createPearlItem(arg0: string): $ItemStack;
        static getGatewaysBySize(arg0: string): $List<string>;
        static customBuilder(arg0: string): $GatewayBuilder;
        static setEntityTexture(arg0: string, arg1: string): void;
        static registerJson(arg0: string, arg1: string): boolean;
        static registerJson(arg0: string, arg1: string, arg2: string): boolean;
        static setBossBarTexture(arg0: string, arg1: string, arg2: string): void;
        static setBossBarTexture(arg0: string, arg1: string): void;
        static setBossBarTexture(arg0: string, arg1: string, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number): void;
        static setBossBarTexture(arg0: string, arg1: string, arg2: string, arg3: number, arg4: number, arg5: number, arg6: number, arg7: number, arg8: number, arg9: number, arg10: number): void;
        static endlessBuilder(arg0: string): $GatewayBuilder;
        static getEndlessGatewayIds(): $List<string>;
        static getNormalGatewayIds(): $List<string>;
        static apotheosisTieredBuilder(arg0: string, arg1: string): $GatewayBuilder;
        static showPearlInCreativeTab(arg0: string): void;
        static builder(arg0: string): $GatewayBuilder;
        static exists(arg0: string): boolean;
        static getGateway(arg0: string): $GatewayWrapper;
        static hidePearlInCreativeTab(arg0: string): void;
        static get gatewayCount(): number;
        static get endlessGatewayIds(): $List<string>;
        static get normalGatewayIds(): $List<string>;
    }
    export interface $GatewayAPI {
    }
}
