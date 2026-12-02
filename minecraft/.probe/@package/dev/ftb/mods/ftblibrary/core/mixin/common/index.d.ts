import { $ResourceLocation, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $TextureAtlasSprite, $AbstractTexture } from "@package/net/minecraft/client/renderer/texture";
import { $List_, $Map_, $Map, $List } from "@package/java/util";
import { $SpriteSource } from "@package/net/minecraft/client/renderer/texture/atlas";

declare module "@package/dev/ftb/mods/ftblibrary/core/mixin/common" {
    export class $TextureAtlasAccess {
    }
    export interface $TextureAtlasAccess {
        ftblibrary$getTexturesByName(): $Map<$ResourceLocation, $TextureAtlasSprite>;
    }
    /**
     * Values that may be interpreted as {@link $TextureAtlasAccess}.
     */
    export type $TextureAtlasAccess_ = (() => $Map_<$ResourceLocation_, $TextureAtlasSprite>);
    export class $MultilineTextFieldAccess {
    }
    export interface $MultilineTextFieldAccess {
        ftblibrary$setSelectCursor(arg0: number): void;
    }
    /**
     * Values that may be interpreted as {@link $MultilineTextFieldAccess}.
     */
    export type $MultilineTextFieldAccess_ = ((arg0: number) => void);
    export class $SpriteSourceListAccess {
    }
    export interface $SpriteSourceListAccess {
        ftblibrary$getSources(): $List<$SpriteSource>;
    }
    /**
     * Values that may be interpreted as {@link $SpriteSourceListAccess}.
     */
    export type $SpriteSourceListAccess_ = (() => $List_<$SpriteSource>);
    export class $TextureManagerAccess {
    }
    export interface $TextureManagerAccess {
        ftblibrary$getByPath(): $Map<$ResourceLocation, $AbstractTexture>;
    }
    /**
     * Values that may be interpreted as {@link $TextureManagerAccess}.
     */
    export type $TextureManagerAccess_ = (() => $Map_<$ResourceLocation_, $AbstractTexture>);
}
