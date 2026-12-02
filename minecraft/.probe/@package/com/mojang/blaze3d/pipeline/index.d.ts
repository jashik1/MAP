import { $ConcurrentLinkedQueue } from "@package/java/util/concurrent";
import { $Enum } from "@package/java/lang";

declare module "@package/com/mojang/blaze3d/pipeline" {
    export class $MainTarget$AttachmentState extends $Enum<$MainTarget$AttachmentState> {
    }
    /**
     * Values that may be interpreted as {@link $MainTarget$AttachmentState}.
     */
    export type $MainTarget$AttachmentState_ = "none" | "color" | "depth" | "color_depth";
    export class $RenderCall {
    }
    export interface $RenderCall {
        execute(): void;
    }
    /**
     * Values that may be interpreted as {@link $RenderCall}.
     */
    export type $RenderCall_ = (() => void);
    export class $RenderTarget {
        checkStatus(): void;
        setClearColor(red: number, green: number, blue: number, alpha: number): void;
        clear(useDepth: boolean): void;
        resize(width: number, height: number, disableBlend: boolean): void;
        isStencilEnabled(): boolean;
        setFilterMode(filterMode: number): void;
        getDepthTextureId(): number;
        copyDepthFrom(otherTarget: $RenderTarget): void;
        getColorTextureId(): number;
        enableStencil(): void;
        createBuffers(width: number, height: number, disableBlend: boolean): void;
        bindWrite(useDepth: boolean): void;
        destroyBuffers(): void;
        unbindRead(): void;
        bindRead(): void;
        unbindWrite(): void;
        blitToScreen(width: number, height: number, disableBlend: boolean): void;
        blitToScreen(width: number, height: number): void;
        useDepth: boolean;
        filterMode: number;
        viewWidth: number;
        frameBufferId: number;
        width: number;
        viewHeight: number;
        height: number;
        constructor(useDepth: boolean);
        get stencilEnabled(): boolean;
        get depthTextureId(): number;
        get colorTextureId(): number;
    }
    export class $MainTarget extends $RenderTarget {
        useDepth: boolean;
        filterMode: number;
        static DEFAULT_HEIGHT: number;
        viewWidth: number;
        frameBufferId: number;
        width: number;
        viewHeight: number;
        static DEFAULT_WIDTH: number;
        height: number;
        constructor(width: number, height: number);
    }
    export class $RenderPipeline {
        getRecordingQueue(): $ConcurrentLinkedQueue<$RenderCall>;
        getProcessedQueue(): $ConcurrentLinkedQueue<$RenderCall>;
        processRecordedQueue(): void;
        recordRenderCall(renderCall: $RenderCall_): void;
        beginRecording(): boolean;
        endRecording(): void;
        canBeginRecording(): boolean;
        canBeginProcessing(): boolean;
        startRendering(): $ConcurrentLinkedQueue<$RenderCall>;
        endProcessing(): void;
        beginProcessing(): boolean;
        constructor();
        get recordingQueue(): $ConcurrentLinkedQueue<$RenderCall>;
        get processedQueue(): $ConcurrentLinkedQueue<$RenderCall>;
    }
    export class $MainTarget$Dimension {
    }
    export class $TextureTarget extends $RenderTarget {
        useDepth: boolean;
        filterMode: number;
        viewWidth: number;
        frameBufferId: number;
        width: number;
        viewHeight: number;
        height: number;
        constructor(width: number, height: number, useDepth: boolean, clearError: boolean);
    }
}
