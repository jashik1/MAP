import { $ChunkSectionProvider } from "@package/dev/tr7zw/entityculling/versionless/occlusionculling/provider";
import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $MultiBufferSource_ } from "@package/net/minecraft/client/renderer";
import { $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $Component_ } from "@package/net/minecraft/network/chat";
import { $Entity } from "@package/net/minecraft/world/entity";
import { $PoseStack } from "@package/com/mojang/blaze3d/vertex";
import { $PalettedContainer } from "@package/net/minecraft/world/level/chunk";
import { $AABB, $Vec3_, $AABB_, $Vec3 } from "@package/net/minecraft/world/phys";

declare module "@package/dev/tr7zw/entityculling/access" {
    export class $Cullable {
    }
    export interface $Cullable {
        isShouldEntityAppearGlowing(): boolean;
        setShouldEntityAppearGlowing(arg0: boolean): void;
        setTimeout(): void;
        setCulled(arg0: boolean): void;
        isCulled(): boolean;
        isOutOfCamera(): boolean;
        isForcedVisible(): boolean;
        getEc$BoundingBox(): $AABB;
        setEc$PBlockPos(arg0: $BlockPos_): void;
        getEc$PBlockPos(): $BlockPos;
        setEc$Velocity(arg0: $Vec3_): void;
        setOutOfCamera(arg0: boolean): void;
        getEc$Velocity(): $Vec3;
        setEc$Position(arg0: $Vec3_): void;
        setEc$BoundingBox(arg0: $AABB_): void;
        getEc$Position(): $Vec3;
        get forcedVisible(): boolean;
    }
    export class $ChunkSectionAccess {
    }
    export interface $ChunkSectionAccess extends $ChunkSectionProvider {
        entityCulling$getStates(): $PalettedContainer<$BlockState>;
    }
    export class $EntityRendererInter<T extends $Entity> {
    }
    export interface $EntityRendererInter<T extends $Entity> {
        entityCullingIgnoresCulling(arg0: T): boolean;
        shadowRenderNameTag(arg0: T, arg1: $Component_, arg2: $PoseStack, arg3: $MultiBufferSource_, arg4: number, arg5: number): void;
        entityCullingGetCullingBox(arg0: T): $AABB;
        shadowShouldShowName(arg0: T): boolean;
    }
}
