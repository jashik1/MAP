import { $GeoBone } from "@package/software/bernie/geckolib/cache/object";

declare module "@package/software/bernie/geckolib/animation/state" {
    export class $BoneSnapshot {
        getScaleZ(): number;
        getRotZ(): number;
        getScaleX(): number;
        getScaleY(): number;
        updateScale(arg0: number, arg1: number, arg2: number): void;
        getBone(): $GeoBone;
        startRotAnim(): void;
        startScaleAnim(): void;
        startPosAnim(): void;
        stopPosAnim(arg0: number): void;
        stopScaleAnim(arg0: number): void;
        stopRotAnim(arg0: number): void;
        getOffsetY(): number;
        getOffsetZ(): number;
        getLastResetRotationTick(): number;
        getLastResetPositionTick(): number;
        isScaleAnimInProgress(): boolean;
        getLastResetScaleTick(): number;
        isPosAnimInProgress(): boolean;
        isRotAnimInProgress(): boolean;
        static copy(arg0: $BoneSnapshot): $BoneSnapshot;
        updateOffset(arg0: number, arg1: number, arg2: number): void;
        getOffsetX(): number;
        updateRotation(arg0: number, arg1: number, arg2: number): void;
        getRotY(): number;
        getRotX(): number;
        constructor(arg0: $GeoBone);
        get scaleZ(): number;
        get rotZ(): number;
        get scaleX(): number;
        get scaleY(): number;
        get bone(): $GeoBone;
        get offsetY(): number;
        get offsetZ(): number;
        get lastResetRotationTick(): number;
        get lastResetPositionTick(): number;
        get scaleAnimInProgress(): boolean;
        get lastResetScaleTick(): number;
        get posAnimInProgress(): boolean;
        get rotAnimInProgress(): boolean;
        get offsetX(): number;
        get rotY(): number;
        get rotX(): number;
    }
}
