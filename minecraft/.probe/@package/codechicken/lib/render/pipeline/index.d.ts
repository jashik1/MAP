import { $CCRenderState } from "@package/codechicken/lib/render";

declare module "@package/codechicken/lib/render/pipeline" {
    export class $IVertexOperation {
        static operationCount(): number;
        static registerOperation(): number;
    }
    export interface $IVertexOperation {
        operate(arg0: $CCRenderState): void;
        load(arg0: $CCRenderState): boolean;
        operationID(): number;
    }
}
