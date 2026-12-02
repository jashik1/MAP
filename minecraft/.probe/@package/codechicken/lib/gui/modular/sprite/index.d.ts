import { $Function_ } from "@package/java/util/function";
import { $MultiBufferSource_, $RenderType } from "@package/net/minecraft/client/renderer";
import { $ResourceLocation, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $VertexConsumer } from "@package/com/mojang/blaze3d/vertex";
import { $Material as $Material$1 } from "@package/net/minecraft/client/resources/model";
import { $TextureAtlasSprite } from "@package/net/minecraft/client/renderer/texture";

declare module "@package/codechicken/lib/gui/modular/sprite" {
    export class $Material {
        buffer(arg0: $MultiBufferSource_, arg1: $Function_<$ResourceLocation, $RenderType>): $VertexConsumer;
        sprite(): $TextureAtlasSprite;
        static fromSprite(arg0: $TextureAtlasSprite): $Material;
        texture(): $ResourceLocation;
        getVanillaMat(): $Material$1;
        renderType(arg0: $Function_<$ResourceLocation, $RenderType>): $RenderType;
        atlasLocation(): $ResourceLocation;
        static fromAtlas(arg0: $ResourceLocation_, arg1: string): $Material;
        constructor(arg0: $ResourceLocation_, arg1: $ResourceLocation_, arg2: $Function_<$ResourceLocation, $TextureAtlasSprite>);
        get vanillaMat(): $Material$1;
    }
}
