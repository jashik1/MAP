import { $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $FluidStack_, $FluidStack } from "@package/net/neoforged/neoforge/fluids";
import { $ITileWrapper } from "@package/mekanism/common/tile/interfaces";
import { $LevelBlock } from "@package/dev/latvian/mods/kubejs/level";
import { $UUID, $List, $UUID_, $Set_, $Collection, $Map, $Set } from "@package/java/util";
import { $TileEntityStructuralMultiblock } from "@package/mekanism/common/tile/prefab";
import { $ItemPredicate_ } from "@package/dev/latvian/mods/kubejs/item";
import { $IFluidHandler$FluidAction_ } from "@package/net/neoforged/neoforge/fluids/capability";
import { $InteractionHand_, $ItemInteractionResult, $Container } from "@package/net/minecraft/world";
import { $IChemicalTank, $ChemicalStack, $IMekanismChemicalHandler } from "@package/mekanism/api/chemical";
import { $Supplier_, $BiPredicate } from "@package/java/util/function";
import { $HolderLookup$Provider, $BlockPos, $BlockPos_, $Direction_, $Direction } from "@package/net/minecraft/core";
import { $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $ITileHeatHandler } from "@package/mekanism/common/capabilities/heat";
import { $Enum } from "@package/java/lang";
import { $Int2ObjectSortedMap } from "@package/it/unimi/dsi/fastutil/ints";
import { $Level, $Level_ } from "@package/net/minecraft/world/level";
import { $IExtendedFluidTank, $IMekanismFluidHandler } from "@package/mekanism/api/fluid";
import { $ILangEntry_ } from "@package/mekanism/api/text";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $VoxelCuboid, $BlockPosBuilder, $VoxelPlane, $IShape } from "@package/mekanism/common/lib/math/voxel";
import { $IItemHandler } from "@package/net/neoforged/neoforge/items";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $Action_, $AutomationType } from "@package/mekanism/api";
import { $IMekanismInventory, $IInventorySlot } from "@package/mekanism/api/inventory";
import { $BlockEntity } from "@package/net/minecraft/world/level/block/entity";
import { $IHeatCapacitor, $HeatAPI$HeatTransfer, $IHeatHandler } from "@package/mekanism/api/heat";
import { $IEnergyContainer, $IMekanismStrictEnergyHandler } from "@package/mekanism/api/energy";

declare module "@package/mekanism/common/lib/multiblock" {
    export class $IMultiblockBase {
    }
    export interface $IMultiblockBase extends $ITileWrapper {
        getMultiblockData(manager: $MultiblockManager<never>): $MultiblockData;
        getDefaultData(): $MultiblockData;
        resetForFormed(): void;
        hasStructure(structure: $Structure): boolean;
        setMultiblockData(manager: $MultiblockManager<never>, multiblockData: $MultiblockData): void;
        resetStructure(manager: $MultiblockManager<never>): $Structure;
        onActivate(player: $Player, hand: $InteractionHand_, stack: $ItemStack_): $ItemInteractionResult;
        setStructure(manager: $MultiblockManager<never>, structure: $Structure): void;
        getStructure(manager: $MultiblockManager<never>): $Structure;
        get defaultData(): $MultiblockData;
    }
    export class $IMultiblock<T extends $MultiblockData> {
    }
    export interface $IMultiblock<T extends $MultiblockData> extends $IMultiblockBase {
        getDefaultData(): T;
        hasStructure(structure: $Structure): boolean;
        canBeMaster(): boolean;
        createMultiblock(): T;
        isMaster(): boolean;
        setStructure(structure: $Structure): void;
        setStructure(manager: $MultiblockManager<never>, structure: $Structure): void;
        createFormationProtocol(): $FormationProtocol<T>;
        getManager(): $MultiblockManager<T>;
        getStructure(manager: $MultiblockManager<never>): $Structure;
        getStructure(): $Structure;
        getMultiblock(): T;
        resetCache(): void;
        getCacheID(): $UUID;
        get defaultData(): T;
        get master(): boolean;
        get manager(): $MultiblockManager<T>;
        get multiblock(): T;
        get cacheID(): $UUID;
    }
    export class $MultiblockData implements $IMekanismInventory, $IMekanismFluidHandler, $IMekanismStrictEnergyHandler, $ITileHeatHandler, $IMekanismChemicalHandler {
        setShape(shape: $IShape): boolean;
        remove(world: $Level_, oldStructure: $Structure): void;
        length(): number;
        getBounds(): $VoxelCuboid;
        isDirty(): boolean;
        height(): number;
        width(): number;
        getLevel(): $Level;
        setVolume(volume: number): void;
        getMinPos(): $BlockPos;
        onCreated(world: $Level_): void;
        isFormed(): boolean;
        resetDirty(): void;
        markDirty(): void;
        tick(world: $Level_): boolean;
        getEnergyContainers(side: $Direction_): $List<$IEnergyContainer>;
        getHeatCapacitors(side: $Direction_): $List<$IHeatCapacitor>;
        onContentsChanged(): void;
        notExternalFormedBiPred<T>(): $BiPredicate<T, $AutomationType>;
        getCurrentRedstoneLevel(): number;
        isPositionOutsideBounds(pos: $BlockPos_): boolean;
        forceUpdateComparatorLevel(): void;
        allowsStructuralGuiAccess(multiblock: $TileEntityStructuralMultiblock): boolean;
        isPositionInsideBounds<T extends $MultiblockData>(structure: $Structure, pos: $BlockPos_): boolean;
        markDirtyComparator(world: $Level_): void;
        notifyAllUpdateComparator(world: $Level_): void;
        meltdownHappened(world: $Level_): void;
        readUpdateTag(tag: $CompoundTag_, provider: $HolderLookup$Provider): void;
        writeUpdateTag(tag: $CompoundTag_, provider: $HolderLookup$Provider): void;
        formedBiPred<T>(): $BiPredicate<T, $AutomationType>;
        setFormedForce(formed: boolean): void;
        getOutsideSide(pos: $BlockPos_): $Direction;
        getValveData(): $Collection<$IValveHandler$ValveData>;
        isKnownLocation(pos: $BlockPos_): boolean;
        getVolume(): number;
        getMaxPos(): $BlockPos;
        getChemicalTanks(side: $Direction_): $List<$IChemicalTank>;
        getFluidTanks(side: $Direction_): $List<$IExtendedFluidTank>;
        getInventorySlots(side: $Direction_): $List<$IInventorySlot>;
        getSlots(arg0: $Direction_): number;
        getStackInSlot(arg0: number, arg1: $Direction_): $ItemStack;
        isInventoryEmpty(): boolean;
        isInventoryEmpty(arg0: $Direction_): boolean;
        hasInventory(): boolean;
        getInventorySlot(arg0: number, arg1: $Direction_): $IInventorySlot;
        insertItem(arg0: number, arg1: $ItemStack_, arg2: $Direction_, arg3: $Action_): $ItemStack;
        extractItem(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): $ItemStack;
        getSlotLimit(arg0: number, arg1: $Direction_): number;
        setStackInSlot(arg0: number, arg1: $ItemStack_, arg2: $Direction_): void;
        isItemValid(arg0: number, arg1: $ItemStack_, arg2: $Direction_): boolean;
        getTanks(arg0: $Direction_): number;
        getFluidTank(arg0: number, arg1: $Direction_): $IExtendedFluidTank;
        getTankCapacity(arg0: number, arg1: $Direction_): number;
        insertFluid(arg0: number, arg1: $FluidStack_, arg2: $Direction_, arg3: $Action_): $FluidStack;
        insertFluid(arg0: $FluidStack_, arg1: $Direction_, arg2: $Action_): $FluidStack;
        extractFluid(arg0: number, arg1: $Direction_, arg2: $Action_): $FluidStack;
        extractFluid(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): $FluidStack;
        extractFluid(arg0: $FluidStack_, arg1: $Direction_, arg2: $Action_): $FluidStack;
        getFluidInTank(arg0: number, arg1: $Direction_): $FluidStack;
        setFluidInTank(arg0: number, arg1: $FluidStack_, arg2: $Direction_): void;
        isFluidValid(arg0: number, arg1: $FluidStack_, arg2: $Direction_): boolean;
        canHandleFluid(): boolean;
        getEnergy(arg0: number, arg1: $Direction_): number;
        setEnergy(arg0: number, arg1: number, arg2: $Direction_): void;
        getNeededEnergy(arg0: number, arg1: $Direction_): number;
        getEnergyContainer(arg0: number, arg1: $Direction_): $IEnergyContainer;
        canHandleEnergy(): boolean;
        getMaxEnergy(arg0: number, arg1: $Direction_): number;
        insertEnergy(arg0: number, arg1: $Direction_, arg2: $Action_): number;
        insertEnergy(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): number;
        extractEnergy(arg0: number, arg1: $Direction_, arg2: $Action_): number;
        extractEnergy(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): number;
        getEnergyContainerCount(arg0: $Direction_): number;
        simulateEnvironment(): number;
        updateHeatCapacitors(side: $Direction_): void;
        incrementAdjacentTransfer(currentAdjacentTransfer: number, tempToTransfer: number, side: $Direction_): number;
        getAmbientTemperature(side: $Direction_): number;
        getAdjacent(side: $Direction_): $IHeatHandler;
        simulateAdjacent(): number;
        simulate(): $HeatAPI$HeatTransfer;
        getChemicalInTank(arg0: number, arg1: $Direction_): $ChemicalStack;
        getChemicalTank(arg0: number, arg1: $Direction_): $IChemicalTank;
        canHandleChemicals(): boolean;
        setChemicalInTank(arg0: number, arg1: $ChemicalStack, arg2: $Direction_): void;
        insertChemical(arg0: number, arg1: $ChemicalStack, arg2: $Direction_, arg3: $Action_): $ChemicalStack;
        insertChemical(arg0: $ChemicalStack, arg1: $Direction_, arg2: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: $Direction_, arg2: $Action_): $ChemicalStack;
        extractChemical(arg0: $ChemicalStack, arg1: $Direction_, arg2: $Action_): $ChemicalStack;
        isValid(arg0: number, arg1: $ChemicalStack, arg2: $Direction_): boolean;
        getCountChemicalTanks(arg0: $Direction_): number;
        getChemicalTankCapacity(arg0: number, arg1: $Direction_): number;
        getSlots(): number;
        getInventorySideFor(): $Direction;
        getStackInSlot(arg0: number): $ItemStack;
        insertItem(arg0: number, arg1: $ItemStack_, arg2: boolean): $ItemStack;
        extractItem(arg0: number, arg1: number, arg2: boolean): $ItemStack;
        getSlotLimit(arg0: number): number;
        setStackInSlot(arg0: number, arg1: $ItemStack_): void;
        isItemValid(arg0: number, arg1: $ItemStack_): boolean;
        getTanks(): number;
        getTankCapacity(arg0: number): number;
        insertFluid(arg0: number, arg1: $FluidStack_, arg2: $Action_): $FluidStack;
        getFluidSideFor(): $Direction;
        extractFluid(arg0: number, arg1: number, arg2: $Action_): $FluidStack;
        getFluidInTank(arg0: number): $FluidStack;
        setFluidInTank(arg0: number, arg1: $FluidStack_): void;
        isFluidValid(arg0: number, arg1: $FluidStack_): boolean;
        getEnergy(arg0: number): number;
        setEnergy(arg0: number, arg1: number): void;
        getNeededEnergy(arg0: number): number;
        getMaxEnergy(arg0: number): number;
        insertEnergy(arg0: number, arg1: number, arg2: $Action_): number;
        extractEnergy(arg0: number, arg1: number, arg2: $Action_): number;
        getEnergySideFor(): $Direction;
        getEnergyContainerCount(): number;
        getTemperature(arg0: number, arg1: $Direction_): number;
        getTotalInverseConductionCoefficient(arg0: $Direction_): number;
        canHandleHeat(): boolean;
        handleHeat(arg0: number, arg1: number, arg2: $Direction_): void;
        handleHeat(arg0: number, arg1: $Direction_): void;
        getHeatCapacitor(arg0: number, arg1: $Direction_): $IHeatCapacitor;
        getHeatCapacity(arg0: number, arg1: $Direction_): number;
        getInverseConduction(arg0: number, arg1: $Direction_): number;
        getTotalInverseInsulation(arg0: $Direction_): number;
        getHeatCapacitorCount(arg0: $Direction_): number;
        getTotalHeatCapacity(arg0: $Direction_): number;
        getTotalTemperature(arg0: $Direction_): number;
        getInverseInsulation(arg0: number, arg1: $Direction_): number;
        getChemicalInTank(arg0: number): $ChemicalStack;
        setChemicalInTank(arg0: number, arg1: $ChemicalStack): void;
        insertChemical(arg0: number, arg1: $ChemicalStack, arg2: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: number, arg2: $Action_): $ChemicalStack;
        isValid(arg0: number, arg1: $ChemicalStack): boolean;
        getSideFor(): $Direction;
        getChemicalTankCapacity(arg0: number): number;
        getChemicalTanks(): number;
        /**
         * @deprecated
         */
        fill(arg0: $FluidStack_, arg1: $IFluidHandler$FluidAction_): number;
        /**
         * @deprecated
         */
        drain(arg0: $FluidStack_, arg1: $IFluidHandler$FluidAction_): $FluidStack;
        /**
         * @deprecated
         */
        drain(arg0: number, arg1: $IFluidHandler$FluidAction_): $FluidStack;
        insertFluid(arg0: $FluidStack_, arg1: $Action_): $FluidStack;
        extractFluid(arg0: $FluidStack_, arg1: $Action_): $FluidStack;
        extractFluid(arg0: number, arg1: $Action_): $FluidStack;
        insertEnergy(arg0: number, arg1: $Action_): number;
        extractEnergy(arg0: number, arg1: $Action_): number;
        getTemperature(arg0: number): number;
        getHeatSideFor(): $Direction;
        handleHeat(arg0: number, arg1: number): void;
        handleHeat(arg0: number): void;
        getHeatCapacity(arg0: number): number;
        getInverseConduction(arg0: number): number;
        getHeatCapacitorCount(): number;
        getTotalHeatCapacity(): number;
        getTotalTemperature(): number;
        getTotalInverseConduction(): number;
        insertChemical(arg0: $ChemicalStack, arg1: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: $Action_): $ChemicalStack;
        extractChemical(arg0: $ChemicalStack, arg1: $Action_): $ChemicalStack;
        kjs$self(): $IItemHandler;
        kjs$getBlock(level: $Level_): $LevelBlock;
        kjs$isMutable(): boolean;
        kjs$setStackInSlot(slot: number, stack: $ItemStack_): void;
        isEmpty(): boolean;
        find(): number;
        find(match: $ItemPredicate_): number;
        clear(match: $ItemPredicate_): void;
        clear(): void;
        count(): number;
        count(match: $ItemPredicate_): number;
        asContainer(): $Container;
        countNonEmpty(match: $ItemPredicate_): number;
        countNonEmpty(): number;
        getHeight(): number;
        setChanged(): void;
        getAllItems(): $List<$ItemStack>;
        insertItem(stack: $ItemStack_, simulate: boolean): $ItemStack;
        getWidth(): number;
        extractItem(slot: number, amount: number, simulate: boolean): $ItemStack;
        getSlotLimit(slot: number): number;
        getStackInSlot(slot: number): $ItemStack;
        getSlots(): number;
        insertItem(slot: number, stack: $ItemStack_, simulate: boolean): $ItemStack;
        isItemValid(slot: number, stack: $ItemStack_): boolean;
        recheckStructure: boolean;
        hasMaster: boolean;
        valves: $Set<$IValveHandler$ValveData>;
        renderLocation: $BlockPos;
        inventoryID: $UUID;
        locations: $Set<$BlockPos>;
        internalLocations: $Set<$BlockPos>;
        constructor(tile: $BlockEntity);
        set shape(value: $IShape);
        get bounds(): $VoxelCuboid;
        get dirty(): boolean;
        get level(): $Level;
        get minPos(): $BlockPos;
        get formed(): boolean;
        get currentRedstoneLevel(): number;
        set formedForce(value: boolean);
        get valveData(): $Collection<$IValveHandler$ValveData>;
        get maxPos(): $BlockPos;
        get inventorySideFor(): $Direction;
        get fluidSideFor(): $Direction;
        get energySideFor(): $Direction;
        get sideFor(): $Direction;
        get heatSideFor(): $Direction;
        get totalInverseConduction(): number;
        get empty(): boolean;
        get allItems(): $List<$ItemStack>;
    }
    export class $Structure {
        getMultiblockData(): $MultiblockData;
        doImmediateUpdate<TILE extends $BlockEntity>(tile: TILE, tryValidate: boolean): void;
        setMultiblockData(multiblockData: $MultiblockData): void;
        size(): number;
        add(s: $Structure): void;
        contains(pos: $BlockPos_): boolean;
        isValid(): boolean;
        invalidate(world: $Level_): void;
        getTile(pos: $BlockPos_): $IMultiblockBase;
        getManager(): $MultiblockManager<never>;
        tick<TILE extends $BlockEntity>(tile: TILE, tryValidate: boolean): void;
        runUpdate<TILE extends $BlockEntity>(tile: TILE): $FormationProtocol$FormationResult;
        getMajorAxisMap(axis: $Structure$Axis_): $Int2ObjectSortedMap<$VoxelPlane>;
        getMinorAxisMap(axis: $Structure$Axis_): $Int2ObjectSortedMap<$VoxelPlane>;
        removeMultiblock(world: $Level_): void;
        markForUpdate(world: $Level_, invalidate: boolean): void;
        getController(): $IMultiblock<never>;
        static INVALID: $Structure;
        constructor(node: $IMultiblockBase);
        get valid(): boolean;
        get manager(): $MultiblockManager<never>;
        get controller(): $IMultiblock<never>;
    }
    export class $FormationProtocol$FormationResult {
        getResultText(): $Component;
        static fail(text: $Component_): $FormationProtocol$FormationResult;
        static fail(text: $Component_, noIgnore: boolean): $FormationProtocol$FormationResult;
        static fail(text: $ILangEntry_, pos: $BlockPos_): $FormationProtocol$FormationResult;
        static fail(text: $ILangEntry_, noIgnore: boolean): $FormationProtocol$FormationResult;
        static fail(text: $ILangEntry_, pos: $BlockPos_, state: $BlockState_, noIgnore: boolean): $FormationProtocol$FormationResult;
        static fail(text: $ILangEntry_, pos: $BlockPos_, state: $BlockState_): $FormationProtocol$FormationResult;
        static fail(text: $ILangEntry_, pos: $BlockPos_, noIgnore: boolean): $FormationProtocol$FormationResult;
        static fail(text: $ILangEntry_): $FormationProtocol$FormationResult;
        isFormed(): boolean;
        isNoIgnore(): boolean;
        static SUCCESS: $FormationProtocol$FormationResult;
        static FAIL: $FormationProtocol$FormationResult;
        get resultText(): $Component;
        get formed(): boolean;
        get noIgnore(): boolean;
    }
    export class $MultiblockManager<T extends $MultiblockData> {
        createValidator(): $IStructureValidator<T>;
        getName(): string;
        static reset(): void;
        getCache(multiblockID: $UUID_): $MultiblockCache<T>;
        trackCache(id: $UUID_, cache: $MultiblockCache<T>): void;
        markTicked(multiblock: T): void;
        getUniqueInventoryID(): $UUID;
        handleDirtyMultiblock(multiblock: T): void;
        isCompatible(tile: $BlockEntity): boolean;
        static createOrLoadAll(): void;
        getNameLower(): string;
        replaceCaches(staleIds: $Set_<$UUID_>, id: $UUID_, cache: $MultiblockCache<T>): void;
        createCache(): $MultiblockCache<T>;
        constructor(name: string, cacheSupplier: $Supplier_<$MultiblockCache<T>>, validatorSupplier: $Supplier_<$IStructureValidator<T>>);
        get name(): string;
        get uniqueInventoryID(): $UUID;
        get nameLower(): string;
    }
    export class $IStructuralMultiblock {
    }
    export interface $IStructuralMultiblock extends $IMultiblockBase {
        getStructureMap(): $Map<$MultiblockManager<never>, $Structure>;
        canInterface(manager: $MultiblockManager<never>): boolean;
        hasFormedMultiblock(): boolean;
        structuralGuiAccessAllowed(): boolean;
        multiblockUnformed(structure: $Structure): void;
        multiblockFormed(multiblock: $MultiblockData): void;
        get structureMap(): $Map<$MultiblockManager<never>, $Structure>;
    }
    export class $Structure$Axis extends $Enum<$Structure$Axis> {
        static get(side: $Direction_): $Structure$Axis;
        static values(): $Structure$Axis[];
        static valueOf(name: string): $Structure$Axis;
        set(pos: $BlockPosBuilder, val: number): void;
        horizontal(): $Structure$Axis;
        vertical(): $Structure$Axis;
        getCoord(pos: $BlockPos_): number;
        static X: $Structure$Axis;
        static Y: $Structure$Axis;
        static Z: $Structure$Axis;
    }
    /**
     * Values that may be interpreted as {@link $Structure$Axis}.
     */
    export type $Structure$Axis_ = "x" | "y" | "z";
    export class $IValveHandler$ValveData {
        onTransfer(): void;
        side: $Direction;
        activeTicks: number;
        location: $BlockPos;
        prevActive: boolean;
        constructor(location: $BlockPos_, side: $Direction_);
    }
}
