import { $ChunkPos, $Level, $Level_ } from "@package/net/minecraft/world/level";
import { $IICProxyProvider } from "@package/blusunrize/immersiveengineering/api/wires/proxy";
import { $ItemStack } from "@package/net/minecraft/world/item";
import { $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Player } from "@package/net/minecraft/world/entity/player";
import { $SavedData } from "@package/net/minecraft/world/level/saveddata";
import { $LocalNetworkHandler, $IWorldTickable, $ILocalHandlerProvider } from "@package/blusunrize/immersiveengineering/api/wires/localhandlers";
import { $LinkedHashSet, $List, $List_, $Collection } from "@package/java/util";
import { $Consumer_, $BooleanSupplier, $Function } from "@package/java/util/function";
import { $BlockPos, $BlockPos_ } from "@package/net/minecraft/core";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $DualCodec } from "@package/malte0811/dualcodecs";
import { $ByteBuf } from "@package/io/netty/buffer";
import { $Runnable_, $Record, $Comparable, $Class } from "@package/java/lang";
import { $LevelEvent$Unload } from "@package/net/neoforged/neoforge/event/level";
import { $Vec3_, $Vec3 } from "@package/net/minecraft/world/phys";
import { $SetRestrictedField } from "@package/blusunrize/immersiveengineering/api/utils";
export * as localhandlers from "@package/blusunrize/immersiveengineering/api/wires/localhandlers";

declare module "@package/blusunrize/immersiveengineering/api/wires" {
    export class $GlobalWireNetwork extends $SavedData implements $IWorldTickable {
        removeAllConnectionsAt(arg0: $IImmersiveConnectable, arg1: $Consumer_<$Connection>): void;
        removeAllConnectionsAt(arg0: $ConnectionPoint_, arg1: $Consumer_<$Connection>): void;
        getLocalNet(arg0: $BlockPos_): $LocalWireNetwork;
        getLocalNet(arg0: $ConnectionPoint_): $LocalWireNetwork;
        getNullableLocalNet(arg0: $ConnectionPoint_): $LocalWireNetwork;
        getNullableLocalNet(arg0: $BlockPos_): $LocalWireNetwork;
        removeAndDropConnection(arg0: $Connection, arg1: $BlockPos_, arg2: $Level_): void;
        getExistingConnector(arg0: $ConnectionPoint_): $IImmersiveConnectable;
        onConnectorUnload(arg0: $IImmersiveConnectable): void;
        onConnectorLoad(arg0: $IImmersiveConnectable, arg1: $Level_): void;
        onConnectorLoad(arg0: $IImmersiveConnectable, arg1: boolean): void;
        removeConnector(arg0: $IImmersiveConnectable): void;
        getProxyProvider(): $IICProxyProvider;
        getAllConnectorsIn(arg0: $ChunkPos): $Collection<$ConnectionPoint>;
        removeInsertAndDropConnection(arg0: $Connection, arg1: $Player, arg2: $Level_): void;
        update(arg0: $Level_): void;
        updateCatenaryData(arg0: $Connection): void;
        addConnection(arg0: $Connection): void;
        static onWorldUnload(arg0: $LevelEvent$Unload): void;
        readFromNBT(arg0: $CompoundTag_): void;
        getCollisionData(): $WireCollisionData;
        removeConnection(arg0: $Connection): void;
        static getNetwork(arg0: $Level_): $GlobalWireNetwork;
        static GET_NET_UNCACHED: $SetRestrictedField<$Function<$Level, $GlobalWireNetwork>>;
        static VALIDATE_CONNECTIONS: $SetRestrictedField<$BooleanSupplier>;
        static SANITIZE_CONNECTIONS: $SetRestrictedField<$BooleanSupplier>;
        constructor(arg0: boolean, arg1: $IICProxyProvider, arg2: $IWireSyncManager);
        get proxyProvider(): $IICProxyProvider;
        get collisionData(): $WireCollisionData;
    }
    export class $WireType implements $ILocalHandlerProvider {
        static getValue(arg0: string): $WireType;
        getMaxLength(): number;
        getCategory(): string;
        getUniqueName(): string;
        static getValues(): $LinkedHashSet<$WireType>;
        getRenderDiameter(): number;
        getWireCoil(arg0: $Connection): $ItemStack;
        static getIEWireTypes(): $Collection<$WireType>;
        getColour(arg0: $Connection): number;
        getSlack(): number;
        getRequestedHandlers(): $Collection<$ResourceLocation>;
        static INTERNAL_CONNECTION: $WireType;
        static HV_CATEGORY: string;
        static REDSTONE: $WireType;
        static COPPER: $WireType;
        static REDSTONE_CATEGORY: string;
        static LV_CATEGORY: string;
        static CODECS: $DualCodec<$ByteBuf, $WireType>;
        static STRUCTURE_ROPE: $WireType;
        static STRUCTURE_STEEL: $WireType;
        static STEEL: $WireType;
        static ELECTRUM_INSULATED: $WireType;
        static COPPER_INSULATED: $WireType;
        static STRUCTURE_CATEGORY: string;
        static MV_CATEGORY: string;
        static ELECTRUM: $WireType;
        constructor();
        get maxLength(): number;
        get category(): string;
        get uniqueName(): string;
        static get values(): $LinkedHashSet<$WireType>;
        get renderDiameter(): number;
        static get IEWireTypes(): $Collection<$WireType>;
        get slack(): number;
        get requestedHandlers(): $Collection<$ResourceLocation>;
    }
    export class $IConnectionTemplate {
    }
    export interface $IConnectionTemplate {
        getStoredConnections(): $List<$IConnectionTemplate$TemplateConnection>;
        get storedConnections(): $List<$IConnectionTemplate$TemplateConnection>;
    }
    /**
     * Values that may be interpreted as {@link $IConnectionTemplate}.
     */
    export type $IConnectionTemplate_ = (() => $List_<$IConnectionTemplate$TemplateConnection_>);
    export class $ConnectionPoint extends $Record implements $Comparable<$ConnectionPoint> {
        index(): number;
        compareTo(arg0: $ConnectionPoint_): number;
        position(): $BlockPos;
        createTag(): $CompoundTag;
        getY(): number;
        getX(): number;
        getZ(): number;
        static CODECS: $DualCodec<$ByteBuf, $ConnectionPoint>;
        constructor(arg0: $CompoundTag_);
        constructor(position: $BlockPos_, index: number);
        get y(): number;
        get x(): number;
        get z(): number;
    }
    /**
     * Values that may be interpreted as {@link $ConnectionPoint}.
     */
    export type $ConnectionPoint_ = { index?: number, position?: $BlockPos_,  } | [index?: number, position?: $BlockPos_, ];
    export class $LocalWireNetwork implements $IWorldTickable {
        getConnectionPoints(): $Collection<$ConnectionPoint>;
        getConnector(arg0: $ConnectionPoint_): $IImmersiveConnectable;
        getConnector(arg0: $BlockPos_): $IImmersiveConnectable;
        addAsFutureTask(arg0: $Runnable_): void;
        getAllHandlers(): $Collection<$LocalNetworkHandler>;
        update(arg0: $Level_): void;
        getHandler<T extends $LocalNetworkHandler>(arg0: $ResourceLocation_, arg1: $Class<T>): T;
        getVersion(): number;
        isValid(arg0: $ConnectionPoint_): boolean;
        isValid(): boolean;
        getConnectors(): $Collection<$BlockPos>;
        setInvalid(): void;
        getConnections(arg0: $BlockPos_): $Collection<$Connection>;
        getConnections(arg0: $ConnectionPoint_): $Collection<$Connection>;
        writeToNBT(): $CompoundTag;
        constructor(arg0: $CompoundTag_, arg1: $GlobalWireNetwork);
        constructor(arg0: $GlobalWireNetwork);
        get connectionPoints(): $Collection<$ConnectionPoint>;
        get allHandlers(): $Collection<$LocalNetworkHandler>;
        get version(): number;
        get connectors(): $Collection<$BlockPos>;
    }
    export class $IConnectionTemplate$TemplateConnection extends $Record {
        type(): $WireType;
        endA(): $ConnectionPoint;
        endB(): $ConnectionPoint;
        toNBT(): $CompoundTag;
        constructor(arg0: $CompoundTag_);
        constructor(endA: $ConnectionPoint_, endB: $ConnectionPoint_, type: $WireType);
    }
    /**
     * Values that may be interpreted as {@link $IConnectionTemplate$TemplateConnection}.
     */
    export type $IConnectionTemplate$TemplateConnection_ = { endA?: $ConnectionPoint_, type?: $WireType, endB?: $ConnectionPoint_,  } | [endA?: $ConnectionPoint_, type?: $WireType, endB?: $ConnectionPoint_, ];
    export class $Connection$CatenaryData extends $Record {
        offsetX(): number;
        offsetY(): number;
        reverse(arg0: $Vec3_): $Connection$CatenaryData;
        scale(): number;
        delta(): $Vec3;
        isVertical(): boolean;
        horLength(): number;
        getSlope(arg0: number): number;
        vecA(): $Vec3;
        getRenderPoint(arg0: number): $Vec3;
        getPoint(arg0: number): $Vec3;
        getDeltaX(): number;
        getDeltaY(): number;
        getDeltaZ(): number;
        constructor(isVertical: boolean, offsetX: number, offsetY: number, scale: number, delta: $Vec3_, horLength: number, vecA: $Vec3_);
        get vertical(): boolean;
        get deltaX(): number;
        get deltaY(): number;
        get deltaZ(): number;
    }
    /**
     * Values that may be interpreted as {@link $Connection$CatenaryData}.
     */
    export type $Connection$CatenaryData_ = { isVertical?: boolean, delta?: $Vec3_, offsetY?: number, offsetX?: number, vecA?: $Vec3_, horLength?: number, scale?: number,  } | [isVertical?: boolean, delta?: $Vec3_, offsetY?: number, offsetX?: number, vecA?: $Vec3_, horLength?: number, scale?: number, ];
    export class $Connection {
        isInternal(): boolean;
        isEnd(arg0: $ConnectionPoint_): boolean;
        getEndAOffset(): $Vec3;
        getContainingNet(arg0: $GlobalWireNetwork): $LocalWireNetwork;
        getEnds(): $ConnectionPoint[];
        getEndFor(arg0: $BlockPos_): $ConnectionPoint;
        isPositiveEnd(arg0: $ConnectionPoint_): boolean;
        getEndBOffset(): $Vec3;
        getLength(): number;
        getEndB(): $ConnectionPoint;
        getEndA(): $ConnectionPoint;
        getOtherEnd(arg0: $ConnectionPoint_): $ConnectionPoint;
        transformPosition(arg0: number, arg1: $ConnectionPoint_): number;
        getSlope(arg0: number, arg1: $ConnectionPoint_): number;
        toNBT(): $CompoundTag;
        getPoint(arg0: number, arg1: $ConnectionPoint_): $Vec3;
        getCatenaryData(): $Connection$CatenaryData;
        static makeCatenaryData(arg0: $Vec3_, arg1: $Vec3_, arg2: number): $Connection$CatenaryData;
        static RENDER_POINTS_PER_WIRE: number;
        type: $WireType;
        constructor(arg0: $BlockPos_, arg1: number, arg2: number);
        constructor(arg0: $WireType, arg1: $ConnectionPoint_, arg2: $ConnectionPoint_, arg3: $GlobalWireNetwork);
        constructor(arg0: $CompoundTag_);
        constructor(arg0: $WireType, arg1: $ConnectionPoint_, arg2: $ConnectionPoint_, arg3: $Vec3_, arg4: $Vec3_);
        get internal(): boolean;
        get endAOffset(): $Vec3;
        get ends(): $ConnectionPoint[];
        get endBOffset(): $Vec3;
        get length(): number;
        get endB(): $ConnectionPoint;
        get endA(): $ConnectionPoint;
        get catenaryData(): $Connection$CatenaryData;
    }
}
