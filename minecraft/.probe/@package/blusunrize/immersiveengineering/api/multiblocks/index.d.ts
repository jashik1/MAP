import { $Level, $Level_ } from "@package/net/minecraft/world/level";
import { $TagKey_ } from "@package/net/minecraft/tags";
import { $ICancellableEvent } from "@package/net/neoforged/bus/api";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $MultiBufferSource_ } from "@package/net/minecraft/client/renderer";
import { $Component } from "@package/net/minecraft/network/chat";
import { $StructureTemplate$Palette, $StructureTemplate$StructureBlockInfo, $StructureTemplate$StructureBlockInfo_, $StructureTemplate } from "@package/net/minecraft/world/level/levelgen/structure/templatesystem";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $List, $Map_, $Map, $List_ } from "@package/java/util";
import { $PlayerEvent } from "@package/net/neoforged/neoforge/event/entity/player";
import { $Consumer_, $Function_ } from "@package/java/util/function";
import { $BlockPos, $BlockPos_, $Direction_, $NonNullList, $Vec3i } from "@package/net/minecraft/core";
import { $BlockState_, $BlockState } from "@package/net/minecraft/world/level/block/state";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $PoseStack } from "@package/com/mojang/blaze3d/vertex";
import { $Rotation_, $Block_, $Mirror_, $Block } from "@package/net/minecraft/world/level/block";
import { $Record } from "@package/java/lang";

declare module "@package/blusunrize/immersiveengineering/api/multiblocks" {
    export class $ClientMultiblocks$MultiblockManualData {
    }
    export interface $ClientMultiblocks$MultiblockManualData {
        getTotalMaterials(): $NonNullList<$ItemStack>;
        canRenderFormedStructure(): boolean;
        renderFormedStructure(arg0: $PoseStack, arg1: $MultiBufferSource_): void;
        get totalMaterials(): $NonNullList<$ItemStack>;
    }
    export class $MultiblockHandler$IMultiblock {
    }
    export interface $MultiblockHandler$IMultiblock {
        disassemble(arg0: $Level_, arg1: $BlockPos_, arg2: boolean, arg3: $Direction_): void;
        isBlockTrigger(arg0: $BlockState_, arg1: $Direction_, arg2: $Level_): boolean;
        createStructure(arg0: $Level_, arg1: $BlockPos_, arg2: $Direction_, arg3: $Player): boolean;
        getSize(arg0: $Level_): $Vec3i;
        getDisplayName(): $Component;
        getBlock(): $Block;
        getUniqueName(): $ResourceLocation;
        initializeClient(arg0: $Consumer_<$ClientMultiblocks$MultiblockManualData>): void;
        getStructure(arg0: $Level_): $List<$StructureTemplate$StructureBlockInfo>;
        getManualScale(): number;
        getTriggerOffset(): $BlockPos;
        get displayName(): $Component;
        get block(): $Block;
        get uniqueName(): $ResourceLocation;
        get manualScale(): number;
        get triggerOffset(): $BlockPos;
    }
    export class $BlockMatcher$Result {
        isDefault(): boolean;
        static allow(arg0: number): $BlockMatcher$Result;
        static combine(arg0: $BlockMatcher$Result, arg1: $BlockMatcher$Result): $BlockMatcher$Result;
        static deny(arg0: number): $BlockMatcher$Result;
        isDeny(): boolean;
        isAllow(): boolean;
        static DEFAULT: $BlockMatcher$Result;
        get default(): boolean;
    }
    export class $TemplateMultiblock$TemplateData extends $Record {
        triggerState(): $BlockState;
        blocksWithoutAir(): $List<$StructureTemplate$StructureBlockInfo>;
        template(): $StructureTemplate;
        constructor(template: $StructureTemplate, blocksWithoutAir: $List_<$StructureTemplate$StructureBlockInfo_>, triggerState: $BlockState_);
    }
    /**
     * Values that may be interpreted as {@link $TemplateMultiblock$TemplateData}.
     */
    export type $TemplateMultiblock$TemplateData_ = { template?: $StructureTemplate, blocksWithoutAir?: $List_<$StructureTemplate$StructureBlockInfo_>, triggerState?: $BlockState_,  } | [template?: $StructureTemplate, blocksWithoutAir?: $List_<$StructureTemplate$StructureBlockInfo_>, triggerState?: $BlockState_, ];
    export class $BlockMatcher$MatcherPredicate {
    }
    export interface $BlockMatcher$MatcherPredicate {
        matches(arg0: $BlockState_, arg1: $BlockState_, arg2: $Level_ | null, arg3: $BlockPos_ | null): $BlockMatcher$Result;
    }
    /**
     * Values that may be interpreted as {@link $BlockMatcher$MatcherPredicate}.
     */
    export type $BlockMatcher$MatcherPredicate_ = ((arg0: $BlockState, arg1: $BlockState, arg2: $Level, arg3: $BlockPos) => $BlockMatcher$Result);
    export class $TemplateMultiblock implements $MultiblockHandler$IMultiblock {
        disassemble(arg0: $Level_, arg1: $BlockPos_, arg2: boolean, arg3: $Direction_): void;
        isBlockTrigger(arg0: $BlockState_, arg1: $Direction_, arg2: $Level_): boolean;
        createStructure(arg0: $Level_, arg1: $BlockPos_, arg2: $Direction_, arg3: $Player): boolean;
        static withSettingsAndOffset(arg0: $BlockPos_, arg1: $BlockPos_, arg2: boolean, arg3: $Direction_): $BlockPos;
        static withSettingsAndOffset(arg0: $BlockPos_, arg1: $BlockPos_, arg2: $Mirror_, arg3: $Rotation_): $BlockPos;
        getTemplateLocation(): $ResourceLocation;
        getMasterFromOriginOffset(): $BlockPos;
        canBeMirrored(): boolean;
        static getAbsoluteOffset(arg0: $BlockPos_, arg1: boolean, arg2: $Direction_): $BlockPos;
        static getAbsoluteOffset(arg0: $BlockPos_, arg1: $Mirror_, arg2: $Rotation_): $BlockPos;
        getSize(arg0: $Level_): $Vec3i;
        static setCallbacks(arg0: $Function_<$BlockState, $ItemStack>, arg1: $Function_<$StructureTemplate, $List<$StructureTemplate$Palette>>): void;
        getUniqueName(): $ResourceLocation;
        getTemplate(arg0: $Level_): $TemplateMultiblock$TemplateData;
        getStructure(arg0: $Level_): $List<$StructureTemplate$StructureBlockInfo>;
        getTriggerOffset(): $BlockPos;
        getBlock(): $Block;
        static SYNCED_CLIENT_TEMPLATES: $Map<$ResourceLocation, $StructureTemplate>;
        constructor(arg0: $ResourceLocation_, arg1: $BlockPos_, arg2: $BlockPos_, arg3: $BlockPos_);
        constructor(arg0: $ResourceLocation_, arg1: $BlockPos_, arg2: $BlockPos_, arg3: $BlockPos_, arg4: $Map_<$Block_, $TagKey_<$Block>>);
        constructor(arg0: $ResourceLocation_, arg1: $BlockPos_, arg2: $BlockPos_, arg3: $BlockPos_, arg4: $List_<$BlockMatcher$MatcherPredicate_>);
        get templateLocation(): $ResourceLocation;
        get masterFromOriginOffset(): $BlockPos;
        get uniqueName(): $ResourceLocation;
        get triggerOffset(): $BlockPos;
        get block(): $Block;
    }
    export class $MultiblockHandler$MultiblockFormEvent extends $PlayerEvent implements $ICancellableEvent {
        getClickedBlock(): $BlockPos;
        getMultiblock(): $MultiblockHandler$IMultiblock;
        getHammer(): $ItemStack;
        setCanceled(arg0: boolean): void;
        isCanceled(): boolean;
        constructor(arg0: $Player, arg1: $MultiblockHandler$IMultiblock, arg2: $BlockPos_, arg3: $ItemStack_);
        get clickedBlock(): $BlockPos;
        get multiblock(): $MultiblockHandler$IMultiblock;
        get hammer(): $ItemStack;
    }
}
