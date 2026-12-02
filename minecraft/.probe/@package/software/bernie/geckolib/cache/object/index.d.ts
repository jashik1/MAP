import { $Direction_, $Direction } from "@package/net/minecraft/core";
import { $ModelProperties_, $ModelProperties, $FaceUV$Rotation_ } from "@package/software/bernie/geckolib/loading/json/raw";
import { $Record } from "@package/java/lang";
import { $List, $List_ } from "@package/java/util";
import { $BoneSnapshot } from "@package/software/bernie/geckolib/animation/state";
import { $Vec3_, $Vec3 } from "@package/net/minecraft/world/phys";
import { $Matrix4f, $Vector3d, $Matrix3f, $Vector3f } from "@package/org/joml";

declare module "@package/software/bernie/geckolib/cache/object" {
    export class $BakedGeoModel extends $Record {
        topLevelBones(): $List<$GeoBone>;
        searchForChildBone(arg0: $GeoBone, arg1: string): $GeoBone;
        getBone(arg0: string): ($GeoBone) | undefined;
        properties(): $ModelProperties;
        constructor(topLevelBones: $List_<$GeoBone>, properties: $ModelProperties_);
    }
    /**
     * Values that may be interpreted as {@link $BakedGeoModel}.
     */
    export type $BakedGeoModel_ = { topLevelBones?: $List_<$GeoBone>, properties?: $ModelProperties_,  } | [topLevelBones?: $List_<$GeoBone>, properties?: $ModelProperties_, ];
    export class $GeoBone {
        isHidingChildren(): boolean;
        getChildBones(): $List<$GeoBone>;
        isTrackingMatrices(): boolean;
        getScaleZ(): number;
        getPivotX(): number;
        getRotZ(): number;
        getPivotY(): number;
        getScaleX(): number;
        getScaleY(): number;
        getPivotZ(): number;
        getReset(): boolean;
        getWorldPosition(): $Vector3d;
        updatePosition(arg0: number, arg1: number, arg2: number): void;
        getModelPosition(): $Vector3d;
        getPositionVector(): $Vector3d;
        setModelPosition(arg0: $Vector3d): void;
        getLocalPosition(): $Vector3d;
        saveSnapshot(): $BoneSnapshot;
        hasRotationChanged(): boolean;
        shouldNeverRender(): boolean;
        setChildrenHidden(arg0: boolean): void;
        resetStateChanges(): void;
        updateScale(arg0: number, arg1: number, arg2: number): void;
        hasPositionChanged(): boolean;
        hasScaleChanged(): boolean;
        getScaleVector(): $Vector3d;
        markScaleAsChanged(): void;
        setHidden(arg0: boolean): void;
        getInflate(): number;
        updatePivot(arg0: number, arg1: number, arg2: number): void;
        addRotationOffsetFromBone(arg0: $GeoBone): void;
        setTrackingMatrices(arg0: boolean): void;
        getWorldSpaceMatrix(): $Matrix4f;
        getModelRotationMatrix(): $Matrix4f;
        markRotationAsChanged(): void;
        getModelSpaceMatrix(): $Matrix4f;
        markPositionAsChanged(): void;
        getLocalSpaceMatrix(): $Matrix4f;
        saveInitialSnapshot(): void;
        setWorldSpaceNormal(arg0: $Matrix3f): void;
        getWorldSpaceNormal(): $Matrix3f;
        getName(): string;
        isHidden(): boolean;
        getParent(): $GeoBone;
        getMirror(): boolean;
        setModelSpaceMatrix(arg0: $Matrix4f): void;
        setWorldSpaceMatrix(arg0: $Matrix4f): void;
        setLocalSpaceMatrix(arg0: $Matrix4f): void;
        getCubes(): $List<$GeoCube>;
        setPosY(arg0: number): void;
        setPosX(arg0: number): void;
        setPosZ(arg0: number): void;
        setScaleY(arg0: number): void;
        setScaleZ(arg0: number): void;
        setPivotZ(arg0: number): void;
        getPosZ(): number;
        setRotZ(arg0: number): void;
        setScaleX(arg0: number): void;
        updateRotation(arg0: number, arg1: number, arg2: number): void;
        setPivotX(arg0: number): void;
        setPivotY(arg0: number): void;
        getPosX(): number;
        getPosY(): number;
        getRotationVector(): $Vector3d;
        getInitialSnapshot(): $BoneSnapshot;
        getRotY(): number;
        getRotX(): number;
        setRotX(arg0: number): void;
        setRotY(arg0: number): void;
        constructor(arg0: $GeoBone, arg1: string, arg2: boolean, arg3: number, arg4: boolean, arg5: boolean);
        get hidingChildren(): boolean;
        get childBones(): $List<$GeoBone>;
        get reset(): boolean;
        get worldPosition(): $Vector3d;
        get positionVector(): $Vector3d;
        get localPosition(): $Vector3d;
        set childrenHidden(value: boolean);
        get scaleVector(): $Vector3d;
        get inflate(): number;
        get modelRotationMatrix(): $Matrix4f;
        get name(): string;
        get parent(): $GeoBone;
        get mirror(): boolean;
        get cubes(): $List<$GeoCube>;
        get rotationVector(): $Vector3d;
        get initialSnapshot(): $BoneSnapshot;
    }
    export class $GeoQuad extends $Record {
        direction(): $Direction;
        static build(arg0: $GeoVertex_[], arg1: number[], arg2: number[], arg3: $FaceUV$Rotation_, arg4: number, arg5: number, arg6: boolean, arg7: $Direction_): $GeoQuad;
        /**
         * @deprecated
         */
        static build(arg0: $GeoVertex_[], arg1: number[], arg2: number[], arg3: number, arg4: number, arg5: boolean, arg6: $Direction_): $GeoQuad;
        static build(arg0: $GeoVertex_[], arg1: number, arg2: number, arg3: number, arg4: number, arg5: $FaceUV$Rotation_, arg6: number, arg7: number, arg8: boolean, arg9: $Direction_): $GeoQuad;
        /**
         * @deprecated
         */
        static build(arg0: $GeoVertex_[], arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number, arg7: boolean, arg8: $Direction_): $GeoQuad;
        normal(): $Vector3f;
        vertices(): $GeoVertex[];
        constructor(vertices: $GeoVertex_[], normal: $Vector3f, direction: $Direction_);
    }
    /**
     * Values that may be interpreted as {@link $GeoQuad}.
     */
    export type $GeoQuad_ = { normal?: $Vector3f, vertices?: $GeoVertex_[], direction?: $Direction_,  } | [normal?: $Vector3f, vertices?: $GeoVertex_[], direction?: $Direction_, ];
    export class $GeoCube extends $Record {
        size(): $Vec3;
        inflate(): number;
        pivot(): $Vec3;
        mirror(): boolean;
        quads(): $GeoQuad[];
        rotation(): $Vec3;
        constructor(quads: $GeoQuad_[], pivot: $Vec3_, rotation: $Vec3_, size: $Vec3_, inflate: number, mirror: boolean);
    }
    /**
     * Values that may be interpreted as {@link $GeoCube}.
     */
    export type $GeoCube_ = { pivot?: $Vec3_, quads?: $GeoQuad_[], rotation?: $Vec3_, size?: $Vec3_, inflate?: number, mirror?: boolean,  } | [pivot?: $Vec3_, quads?: $GeoQuad_[], rotation?: $Vec3_, size?: $Vec3_, inflate?: number, mirror?: boolean, ];
    export class $GeoVertex extends $Record {
        withUVs(arg0: number, arg1: number): $GeoVertex;
        texU(): number;
        texV(): number;
        position(): $Vector3f;
        constructor(arg0: number, arg1: number, arg2: number);
        constructor(position: $Vector3f, texU: number, texV: number);
    }
    /**
     * Values that may be interpreted as {@link $GeoVertex}.
     */
    export type $GeoVertex_ = { position?: $Vector3f, texV?: number, texU?: number,  } | [position?: $Vector3f, texV?: number, texU?: number, ];
}
