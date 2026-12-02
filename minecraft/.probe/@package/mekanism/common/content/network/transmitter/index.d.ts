import { $TransmissionType, $DynamicBufferedNetwork, $ConnectionType_, $TransmissionType_, $CompatibleTransmitterValidator, $ConnectionType, $DynamicNetwork } from "@package/mekanism/common/lib/transmitter";
import { $IChemicalTracker } from "@package/mekanism/common/capabilities/chemical";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $BasicEnergyContainer } from "@package/mekanism/common/capabilities/energy";
import { $FluidStack_, $FluidStack } from "@package/net/neoforged/neoforge/fluids";
import { $ITileWrapper } from "@package/mekanism/common/tile/interfaces";
import { $List, $UUID_, $Collection_, $Set } from "@package/java/util";
import { $IFluidHandler$FluidAction_, $IFluidHandler } from "@package/net/neoforged/neoforge/fluids/capability";
import { $InteractionResult } from "@package/net/minecraft/world";
import { $IChemicalHandler, $IChemicalTank, $ChemicalStack } from "@package/mekanism/api/chemical";
import { $HolderLookup$Provider, $BlockPos, $Holder_, $GlobalPos, $Direction_, $Direction } from "@package/net/minecraft/core";
import { $BasicFluidTank } from "@package/mekanism/common/capabilities/fluid";
import { $EnergyAcceptorCache, $AbstractAcceptorCache, $AcceptorCache } from "@package/mekanism/common/lib/transmitter/acceptor";
import { $Level } from "@package/net/minecraft/world/level";
import { $IExtendedFluidTank, $IMekanismFluidHandler } from "@package/mekanism/api/fluid";
import { $TransmitterUpgradeData, $PressurizedTubeUpgradeData, $MechanicalPipeUpgradeData, $UniversalCableUpgradeData } from "@package/mekanism/common/upgrade/transmitter";
import { $FluidNetwork, $EnergyNetwork, $ChemicalNetwork } from "@package/mekanism/common/content/network";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $Action_, $Chunk3D } from "@package/mekanism/api";
import { $IAlloyTier_, $ITier } from "@package/mekanism/api/tier";
import { $TileEntityTransmitter } from "@package/mekanism/common/tile/transmitter";
import { $Block } from "@package/net/minecraft/world/level/block";
import { $BlockEntity } from "@package/net/minecraft/world/level/block/entity";
import { $IEnergyContainer, $IStrictEnergyHandler, $IMekanismStrictEnergyHandler } from "@package/mekanism/api/energy";
import { $TubeTier, $PipeTier, $CableTier } from "@package/mekanism/common/tier";

declare module "@package/mekanism/common/content/network/transmitter" {
    export class $PressurizedTube extends $BufferedTransmitter<$IChemicalHandler, $ChemicalNetwork, $ChemicalStack, $PressurizedTube> implements $IChemicalTracker, $IUpgradeableTransmitter<$PressurizedTubeUpgradeData> {
        getTier(): $TubeTier;
        getChemicalTank(): $IChemicalTank;
        pullFromAcceptors(): void;
        releaseShare(): $ChemicalStack;
        createNetworkByMerging(toMerge: $Collection_<$ChemicalNetwork>): $ChemicalNetwork;
        createEmptyNetworkWithID(networkID: $UUID_): $ChemicalNetwork;
        getBufferWithFallback(): $ChemicalStack;
        getAcceptorCache(): $AcceptorCache<$IChemicalHandler>;
        dataTypeMatches(data: $TransmitterUpgradeData): boolean;
        getShare(): $ChemicalStack;
        onContentsChanged(): void;
        getUpgradeData(): $PressurizedTubeUpgradeData;
        parseUpgradeData(data: $PressurizedTubeUpgradeData): void;
        getChemicalTanks(side: $Direction_): $List<$IChemicalTank>;
        canUpgrade(alloyTier: $IAlloyTier_): boolean;
        chemicalTank: $IChemicalTank;
        tier: $TubeTier;
        saveShare: $ChemicalStack;
        currentTransmitterConnections: number;
        constructor(blockProvider: $Holder_<$Block>, tile: $TileEntityTransmitter);
        get bufferWithFallback(): $ChemicalStack;
        get acceptorCache(): $AcceptorCache<$IChemicalHandler>;
        get share(): $ChemicalStack;
        get upgradeData(): $PressurizedTubeUpgradeData;
    }
    export class $BufferedTransmitter<ACCEPTOR, NETWORK extends $DynamicBufferedNetwork<ACCEPTOR, NETWORK, BUFFER, TRANSMITTER>, BUFFER, TRANSMITTER extends $BufferedTransmitter<ACCEPTOR, NETWORK, BUFFER, TRANSMITTER>> extends $Transmitter<ACCEPTOR, NETWORK, TRANSMITTER> {
        releaseShare(): BUFFER;
        noBufferOrFallback(): boolean;
        getBufferWithFallback(): BUFFER;
        getCapacity(): number;
        getShare(): BUFFER;
        currentTransmitterConnections: number;
        constructor(tile: $TileEntityTransmitter, ...transmissionTypes: $TransmissionType_[]);
        get bufferWithFallback(): BUFFER;
        get capacity(): number;
        get share(): BUFFER;
    }
    export class $MechanicalPipe extends $BufferedTransmitter<$IFluidHandler, $FluidNetwork, $FluidStack, $MechanicalPipe> implements $IMekanismFluidHandler, $IUpgradeableTransmitter<$MechanicalPipeUpgradeData> {
        getTier(): $PipeTier;
        pullFromAcceptors(): void;
        releaseShare(): $FluidStack;
        takeFluid(fluid: $FluidStack_, action: $Action_): $FluidStack;
        createNetworkByMerging(networks: $Collection_<$FluidNetwork>): $FluidNetwork;
        createEmptyNetworkWithID(networkID: $UUID_): $FluidNetwork;
        getBufferWithFallback(): $FluidStack;
        getAcceptorCache(): $AcceptorCache<$IFluidHandler>;
        dataTypeMatches(data: $TransmitterUpgradeData): boolean;
        getShare(): $FluidStack;
        onContentsChanged(): void;
        getUpgradeData(): $MechanicalPipeUpgradeData;
        parseUpgradeData(data: $MechanicalPipeUpgradeData): void;
        getFluidTanks(side: $Direction_): $List<$IExtendedFluidTank>;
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
        canUpgrade(alloyTier: $IAlloyTier_): boolean;
        getTanks(): number;
        getTankCapacity(arg0: number): number;
        insertFluid(arg0: number, arg1: $FluidStack_, arg2: $Action_): $FluidStack;
        getFluidSideFor(): $Direction;
        extractFluid(arg0: number, arg1: number, arg2: $Action_): $FluidStack;
        getFluidInTank(arg0: number): $FluidStack;
        setFluidInTank(arg0: number, arg1: $FluidStack_): void;
        isFluidValid(arg0: number, arg1: $FluidStack_): boolean;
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
        tier: $PipeTier;
        saveShare: $FluidStack;
        buffer: $BasicFluidTank;
        currentTransmitterConnections: number;
        constructor(blockProvider: $Holder_<$Block>, tile: $TileEntityTransmitter);
        get bufferWithFallback(): $FluidStack;
        get acceptorCache(): $AcceptorCache<$IFluidHandler>;
        get share(): $FluidStack;
        get upgradeData(): $MechanicalPipeUpgradeData;
        get fluidSideFor(): $Direction;
    }
    export class $Transmitter<ACCEPTOR, NETWORK extends $DynamicNetwork<ACCEPTOR, NETWORK, TRANSMITTER>, TRANSMITTER extends $Transmitter<ACCEPTOR, NETWORK, TRANSMITTER>> implements $ITileWrapper {
        isRemote(): boolean;
        getSupportedTransmissionTypes(): $Set<$TransmissionType>;
        getTileChunk(): $Chunk3D;
        getTileGlobalPos(): $GlobalPos;
        requestsUpdate(): void;
        canConnectMutual(side: $Direction_, cachedTransmitter: TRANSMITTER): boolean;
        canConnectMutual(side: $Direction_, cachedTile: $BlockEntity): boolean;
        markDirtyAcceptor(side: $Direction_): void;
        handlesRedstone(): boolean;
        isValidTransmitter(transmitter: $TileEntityTransmitter, side: $Direction_): boolean;
        isConnectionType(side: $Direction_, typeToCheck: $ConnectionType_): boolean;
        getAcceptor(side: $Direction_): ACCEPTOR;
        getTransmitterNetwork(): NETWORK;
        onNeighborBlockChange(side: $Direction_): void;
        hasTransmitterNetwork(): boolean;
        validateAndTakeShare(): void;
        setTransmitterNetwork(network: NETWORK): void;
        setTransmitterNetwork(network: NETWORK, requestNow: boolean): boolean;
        getAllCurrentConnections(): number;
        static connectionMapContainsSide(connections: number, side: $Direction_): boolean;
        getConnectionTypeRaw(side: $Direction_): $ConnectionType;
        setConnectionTypeRaw(side: $Direction_, type: $ConnectionType_): void;
        getPossibleAcceptorConnections(): number;
        getPossibleTransmitterConnections(): number;
        isOrphan(): boolean;
        takeShare(): void;
        setOrphan(nowOrphaned: boolean): void;
        getNewOrphanValidator(): $CompatibleTransmitterValidator<ACCEPTOR, NETWORK, TRANSMITTER>;
        createNetworkByMerging(toMerge: $Collection_<NETWORK>): NETWORK;
        createEmptyNetworkWithID(networkID: $UUID_): NETWORK;
        setConnectionTypesRaw(connectionTypes: $ConnectionType_[]): void;
        supportsTransmissionType(transmitter: $Transmitter<never, never, never>): boolean;
        supportsTransmissionType(transmitter: $TileEntityTransmitter): boolean;
        getConnectionTypesRaw(): $ConnectionType[];
        canConnectToAcceptor(side: $Direction_): boolean;
        refreshAcceptorConnections(side: $Direction_): void;
        isValidTransmitterBasic(transmitter: $TileEntityTransmitter, side: $Direction_): boolean;
        remove(): void;
        write(provider: $HolderLookup$Provider, nbtTags: $CompoundTag_): $CompoundTag;
        read(provider: $HolderLookup$Provider, nbtTags: $CompoundTag_): void;
        isValid(): boolean;
        getLevel(): $Level;
        isRedstoneActivated(): boolean;
        getConnectionType(side: $Direction_): $ConnectionType;
        onModeChange(side: $Direction_): void;
        startUpgrading(): void;
        refreshConnections(side: $Direction_): void;
        refreshConnections(): void;
        onConfigure(player: $Player, side: $Direction_): $InteractionResult;
        getAcceptorCache(): $AbstractAcceptorCache<ACCEPTOR, never>;
        onWorldSeparate(stillPresent: boolean): void;
        getTransmitterTile(): $TileEntityTransmitter;
        notifyTileChange(): void;
        getWorldPositionLong(): number;
        onRightClick(player: $Player, side: $Direction_): $InteractionResult;
        handleUpdateTag(tag: $CompoundTag_, provider: $HolderLookup$Provider): boolean;
        canConnect(side: $Direction_): boolean;
        getBlockPos(): $BlockPos;
        isUpgrading(): boolean;
        getReducedUpdateTag(provider: $HolderLookup$Provider, updateTag: $CompoundTag_): $CompoundTag;
        currentTransmitterConnections: number;
        constructor(transmitterTile: $TileEntityTransmitter, ...transmissionTypes: $TransmissionType_[]);
        get remote(): boolean;
        get supportedTransmissionTypes(): $Set<$TransmissionType>;
        get tileChunk(): $Chunk3D;
        get tileGlobalPos(): $GlobalPos;
        get allCurrentConnections(): number;
        get possibleAcceptorConnections(): number;
        get possibleTransmitterConnections(): number;
        get newOrphanValidator(): $CompatibleTransmitterValidator<ACCEPTOR, NETWORK, TRANSMITTER>;
        get valid(): boolean;
        get level(): $Level;
        get redstoneActivated(): boolean;
        get acceptorCache(): $AbstractAcceptorCache<ACCEPTOR, never>;
        get transmitterTile(): $TileEntityTransmitter;
        get worldPositionLong(): number;
        get blockPos(): $BlockPos;
        get upgrading(): boolean;
    }
    export class $IUpgradeableTransmitter<DATA extends $TransmitterUpgradeData> {
    }
    export interface $IUpgradeableTransmitter<DATA extends $TransmitterUpgradeData> {
        getTier(): $ITier;
        dataTypeMatches(data: $TransmitterUpgradeData): boolean;
        canUpgrade(alloyTier: $IAlloyTier_): boolean;
        getUpgradeData(): DATA;
        parseUpgradeData(data: DATA): void;
        get tier(): $ITier;
        get upgradeData(): DATA;
    }
    export class $UniversalCable extends $BufferedTransmitter<$IStrictEnergyHandler, $EnergyNetwork, number, $UniversalCable> implements $IMekanismStrictEnergyHandler, $IUpgradeableTransmitter<$UniversalCableUpgradeData> {
        getTier(): $CableTier;
        pullFromAcceptors(): void;
        releaseShare(): number;
        createNetworkByMerging(networks: $Collection_<$EnergyNetwork>): $EnergyNetwork;
        createEmptyNetworkWithID(networkID: $UUID_): $EnergyNetwork;
        getBufferWithFallback(): number;
        getAcceptorCache(): $EnergyAcceptorCache;
        dataTypeMatches(data: $TransmitterUpgradeData): boolean;
        getShare(): number;
        getEnergyContainers(side: $Direction_): $List<$IEnergyContainer>;
        onContentsChanged(): void;
        getUpgradeData(): $UniversalCableUpgradeData;
        parseUpgradeData(data: $UniversalCableUpgradeData): void;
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
        canUpgrade(alloyTier: $IAlloyTier_): boolean;
        getEnergy(arg0: number): number;
        setEnergy(arg0: number, arg1: number): void;
        getNeededEnergy(arg0: number): number;
        getMaxEnergy(arg0: number): number;
        insertEnergy(arg0: number, arg1: number, arg2: $Action_): number;
        extractEnergy(arg0: number, arg1: number, arg2: $Action_): number;
        getEnergySideFor(): $Direction;
        getEnergyContainerCount(): number;
        insertEnergy(arg0: number, arg1: $Action_): number;
        extractEnergy(arg0: number, arg1: $Action_): number;
        tier: $CableTier;
        lastWrite: number;
        buffer: $BasicEnergyContainer;
        currentTransmitterConnections: number;
        constructor(blockProvider: $Holder_<$Block>, tile: $TileEntityTransmitter);
        get bufferWithFallback(): number;
        get acceptorCache(): $EnergyAcceptorCache;
        get share(): number;
        get upgradeData(): $UniversalCableUpgradeData;
        get energySideFor(): $Direction;
    }
}
