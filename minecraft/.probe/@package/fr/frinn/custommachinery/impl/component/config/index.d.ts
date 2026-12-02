import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $Direction_, $Direction } from "@package/net/minecraft/core";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $TextureInfo, $TextureInfo_ } from "@package/fr/frinn/custommachinery/impl/util";
import { $Color } from "@package/fr/frinn/custommachinery/common/util";
import { $TriConsumer_ } from "@package/org/apache/logging/log4j/util";
import { $Enum, $Record } from "@package/java/lang";
import { $Map_, $Map } from "@package/java/util";

declare module "@package/fr/frinn/custommachinery/impl/component/config" {
    export class $SideConfig$Template<M extends $SideConfig$SideMode> {
    }
    export interface $SideConfig$Template<M extends $SideConfig$SideMode> {
        guiData(): $SideConfig$ConfigGuiData;
        enabled(): boolean;
        color(): $Color;
        sides(): $Map<$RelativeSide, M>;
    }
    export class $SideConfig$ConfigGuiData extends $Record {
        exit(): $SideConfig$ConfigButtonData;
        input(): $SideConfig$ConfigButtonData;
        top(): $SideConfig$ConfigButtonData;
        left(): $SideConfig$ConfigButtonData;
        right(): $SideConfig$ConfigButtonData;
        front(): $SideConfig$ConfigButtonData;
        back(): $SideConfig$ConfigButtonData;
        output(): $SideConfig$ConfigButtonData;
        height(): number;
        width(): number;
        bottom(): $SideConfig$ConfigButtonData;
        none(): $SideConfig$ConfigButtonData;
        title(): $Component;
        background(): $TextureInfo;
        static DEFAULT_TITLE: $Component;
        static DEFAULT_EXIT_SPRITES: $SideConfig$SpriteData;
        static DEFAULT_RIGHT: $SideConfig$ConfigButtonData;
        static CODEC: $NamedCodec<$SideConfig$ConfigGuiData>;
        static DEFAULT_EXIT: $SideConfig$ConfigButtonData;
        static DEFAULT_NONE: $SideConfig$ConfigButtonData;
        static DEFAULT_TOP: $SideConfig$ConfigButtonData;
        static DEFAULT_BOTTOM: $SideConfig$ConfigButtonData;
        static DEFAULT_INPUT: $SideConfig$ConfigButtonData;
        static DEFAULT_SIDE_MODE_SPRITES: $SideConfig$SpriteData;
        static DEFAULT_NONE_SPRITES: $SideConfig$SpriteData;
        static DEFAULT_IO_SPRITES: $SideConfig$SpriteData;
        static DEFAULT_BACK: $SideConfig$ConfigButtonData;
        static DEFAULT_FRONT: $SideConfig$ConfigButtonData;
        static DEFAULT_OUTPUT: $SideConfig$ConfigButtonData;
        static DEFAULT_LEFT: $SideConfig$ConfigButtonData;
        static DEFAULT_BACKGROUND: $TextureInfo;
        static DEFAULT: $SideConfig$ConfigGuiData;
        constructor(width: number, height: number, background: $TextureInfo_, title: $Component_, exit: $SideConfig$ConfigButtonData_, top: $SideConfig$ConfigButtonData_, bottom: $SideConfig$ConfigButtonData_, left: $SideConfig$ConfigButtonData_, right: $SideConfig$ConfigButtonData_, front: $SideConfig$ConfigButtonData_, back: $SideConfig$ConfigButtonData_, none: $SideConfig$ConfigButtonData_, input: $SideConfig$ConfigButtonData_, output: $SideConfig$ConfigButtonData_);
    }
    /**
     * Values that may be interpreted as {@link $SideConfig$ConfigGuiData}.
     */
    export type $SideConfig$ConfigGuiData_ = { width?: number, background?: $TextureInfo_, left?: $SideConfig$ConfigButtonData_, front?: $SideConfig$ConfigButtonData_, input?: $SideConfig$ConfigButtonData_, right?: $SideConfig$ConfigButtonData_, bottom?: $SideConfig$ConfigButtonData_, exit?: $SideConfig$ConfigButtonData_, title?: $Component_, height?: number, top?: $SideConfig$ConfigButtonData_, output?: $SideConfig$ConfigButtonData_, none?: $SideConfig$ConfigButtonData_, back?: $SideConfig$ConfigButtonData_,  } | [width?: number, background?: $TextureInfo_, left?: $SideConfig$ConfigButtonData_, front?: $SideConfig$ConfigButtonData_, input?: $SideConfig$ConfigButtonData_, right?: $SideConfig$ConfigButtonData_, bottom?: $SideConfig$ConfigButtonData_, exit?: $SideConfig$ConfigButtonData_, title?: $Component_, height?: number, top?: $SideConfig$ConfigButtonData_, output?: $SideConfig$ConfigButtonData_, none?: $SideConfig$ConfigButtonData_, back?: $SideConfig$ConfigButtonData_, ];
    export class $SideConfig$ConfigButtonData extends $Record {
        sprites(): $SideConfig$SpriteData;
        x(): number;
        y(): number;
        height(): number;
        width(): number;
        static CODEC: $NamedCodec<$SideConfig$ConfigButtonData>;
        constructor(x: number, y: number, width: number, height: number, sprites: $SideConfig$SpriteData_);
    }
    /**
     * Values that may be interpreted as {@link $SideConfig$ConfigButtonData}.
     */
    export type $SideConfig$ConfigButtonData_ = { sprites?: $SideConfig$SpriteData_, height?: number, width?: number, y?: number, x?: number,  } | [sprites?: $SideConfig$SpriteData_, height?: number, width?: number, y?: number, x?: number, ];
    export class $IOSideConfig extends $SideConfig<$IOSideMode> {
        isAutoInput(): boolean;
        isAutoOutput(): boolean;
        setSideMode(arg0: $RelativeSide_, arg1: $IOSideMode_): void;
        copy(): $IOSideConfig;
        setAutoOutput(arg0: boolean): void;
        setAutoInput(arg0: boolean): void;
        canAutoIO(arg0: $Direction_): boolean;
        static DEFAULT_COLOR: $Color;
        constructor(arg0: $Direction_, arg1: $Map_<$RelativeSide_, $IOSideMode_>, arg2: boolean, arg3: boolean, arg4: boolean, arg5: $Color, arg6: $SideConfig$ConfigGuiData_);
    }
    export class $SideConfig$SideMode {
    }
    export interface $SideConfig$SideMode {
        color(): number;
        title(): $Component;
    }
    export class $RelativeSide extends $Enum<$RelativeSide> {
        static values(): $RelativeSide[];
        static valueOf(arg0: string): $RelativeSide;
        getDirection(arg0: $Direction_): $Direction;
        getTranslationName(): $Component;
        static fromDirections(arg0: $Direction_, arg1: $Direction_): $RelativeSide;
        static CODEC: $NamedCodec<$RelativeSide>;
        static TOP: $RelativeSide;
        static LEFT: $RelativeSide;
        static FRONT: $RelativeSide;
        static RIGHT: $RelativeSide;
        static BACK: $RelativeSide;
        static BOTTOM: $RelativeSide;
        get translationName(): $Component;
    }
    /**
     * Values that may be interpreted as {@link $RelativeSide}.
     */
    export type $RelativeSide_ = "top" | "bottom" | "front" | "right" | "back" | "left";
    export class $SideConfig$SpriteData extends $Record {
        textureHovered(): $ResourceLocation;
        texture(): $ResourceLocation;
        static CODEC: $NamedCodec<$SideConfig$SpriteData>;
        constructor(texture: $ResourceLocation_, textureHovered: $ResourceLocation_);
    }
    /**
     * Values that may be interpreted as {@link $SideConfig$SpriteData}.
     */
    export type $SideConfig$SpriteData_ = { textureHovered?: $ResourceLocation_, texture?: $ResourceLocation_,  } | [textureHovered?: $ResourceLocation_, texture?: $ResourceLocation_, ];
    export class $SideConfig<M extends $SideConfig$SideMode> {
        setCallback(arg0: $TriConsumer_<$RelativeSide, M, M>): void;
        getDirectionMode(arg0: $Direction_): M;
        getSideMode(arg0: $RelativeSide_): M;
        setSideMode(arg0: $RelativeSide_, arg1: M): void;
        isEnabled(): boolean;
        set(arg0: $SideConfig<M>): void;
        copy(): $SideConfig<M>;
        deserialize(arg0: $CompoundTag_): void;
        serialize(): $CompoundTag;
        setNext(arg0: $RelativeSide_): void;
        setPrevious(arg0: $RelativeSide_): void;
        getFacing(): $Direction;
        getColor(): $Color;
        getGuiData(): $SideConfig$ConfigGuiData;
        static DEFAULT_COLOR: $Color;
        constructor(arg0: $Direction_, arg1: $Map_<$RelativeSide_, M>, arg2: boolean, arg3: $Color, arg4: $SideConfig$ConfigGuiData_);
        set callback(value: $TriConsumer_<$RelativeSide, M, M>);
        get enabled(): boolean;
        set next(value: $RelativeSide_);
        set previous(value: $RelativeSide_);
        get facing(): $Direction;
        get color(): $Color;
        get guiData(): $SideConfig$ConfigGuiData;
    }
    export class $IOSideConfig$Template extends $Record implements $SideConfig$Template<$IOSideMode> {
        guiData(): $SideConfig$ConfigGuiData;
        enabled(): boolean;
        color(): $Color;
        build(arg0: $Direction_): $IOSideConfig;
        sides(): $Map<$RelativeSide, $IOSideMode>;
        autoInput(): boolean;
        autoOutput(): boolean;
        static CODEC: $NamedCodec<$IOSideConfig$Template>;
        static DEFAULT_ALL_OUTPUT: $IOSideConfig$Template;
        static DEFAULT_ALL_NONE: $IOSideConfig$Template;
        static DEFAULT_ALL_BOTH: $IOSideConfig$Template;
        static DEFAULT_ALL_NONE_DISABLED: $IOSideConfig$Template;
        static DEFAULT_ALL_INPUT: $IOSideConfig$Template;
        constructor(sides: $Map_<$RelativeSide_, $IOSideMode_>, autoInput: boolean, autoOutput: boolean, enabled: boolean, color: $Color, guiData: $SideConfig$ConfigGuiData_);
    }
    /**
     * Values that may be interpreted as {@link $IOSideConfig$Template}.
     */
    export type $IOSideConfig$Template_ = { enabled?: boolean, guiData?: $SideConfig$ConfigGuiData_, sides?: $Map_<$RelativeSide_, $IOSideMode_>, autoInput?: boolean, autoOutput?: boolean, color?: $Color,  } | [enabled?: boolean, guiData?: $SideConfig$ConfigGuiData_, sides?: $Map_<$RelativeSide_, $IOSideMode_>, autoInput?: boolean, autoOutput?: boolean, color?: $Color, ];
    export class $IOSideMode extends $Enum<$IOSideMode> implements $SideConfig$SideMode {
        isOutput(): boolean;
        isNone(): boolean;
        static values(): $IOSideMode[];
        static valueOf(arg0: string): $IOSideMode;
        next(): $IOSideMode;
        color(): number;
        previous(): $IOSideMode;
        isInput(): boolean;
        title(): $Component;
        static INPUT: $IOSideMode;
        static CODEC: $NamedCodec<$IOSideMode>;
        static OUTPUT: $IOSideMode;
        static NONE: $IOSideMode;
        static BOTH: $IOSideMode;
        get output(): boolean;
        get none(): boolean;
        get input(): boolean;
    }
    /**
     * Values that may be interpreted as {@link $IOSideMode}.
     */
    export type $IOSideMode_ = "input" | "output" | "both" | "none";
}
