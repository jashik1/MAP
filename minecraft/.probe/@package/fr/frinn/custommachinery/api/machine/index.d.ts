import { $TagKey } from "@package/net/minecraft/tags";
import { $MutableComponent, $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $IMachineModelLocation } from "@package/fr/frinn/custommachinery/impl/util";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $AmbientSound, $CMSoundType } from "@package/fr/frinn/custommachinery/common/util/sound";
import { $VoxelShape } from "@package/net/minecraft/world/phys/shapes";
import { $UUID, $List, $List_ } from "@package/java/util";
import { $IMachineUpgradeManager } from "@package/fr/frinn/custommachinery/api/upgrade";
import { $IProcessorTemplate, $IProcessor } from "@package/fr/frinn/custommachinery/api/crafting";
import { $StringRepresentable } from "@package/net/minecraft/util";
import { $IGuiElement } from "@package/fr/frinn/custommachinery/api/guielement";
import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $Function } from "@package/java/util/function";
import { $BlockPos_, $Registry, $Direction } from "@package/net/minecraft/core";
import { $IMachineComponentManager } from "@package/fr/frinn/custommachinery/api/component";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $ResourceLocation_, $ResourceKey, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Block } from "@package/net/minecraft/world/level/block";
import { $Enum } from "@package/java/lang";
import { $BlockEntityType_, $BlockEntity } from "@package/net/minecraft/world/level/block/entity";

declare module "@package/fr/frinn/custommachinery/api/machine" {
    export interface $MachineAppearanceProperty<T> extends RegistryMarked<RegistryTypes.CustommachineryAppearancePropertyTag, RegistryTypes.CustommachineryAppearanceProperty> {}
    export class $IMachineAppearance {
    }
    export interface $IMachineAppearance {
        getHardness(): number;
        getLightLevel(): number;
        getResistance(): number;
        getMiningLevel(): $TagKey<$Block>;
        getProperty<T>(arg0: $MachineAppearanceProperty_<T>): T;
        copy(): $IMachineAppearance;
        getShape(): $Function<$Direction, $VoxelShape>;
        requiresCorrectToolForDrops(): boolean;
        getAmbientSound(): $AmbientSound;
        shouldKeepInventory(): boolean;
        getInteractionSound(): $CMSoundType;
        getColor(): number;
        getBlockModel(): $IMachineModelLocation;
        getCollisionShape(): $Function<$Direction, $VoxelShape>;
        getItemModel(): $IMachineModelLocation;
        getTool(): $List<$TagKey<$Block>>;
        get hardness(): number;
        get lightLevel(): number;
        get resistance(): number;
        get miningLevel(): $TagKey<$Block>;
        get shape(): $Function<$Direction, $VoxelShape>;
        get ambientSound(): $AmbientSound;
        get interactionSound(): $CMSoundType;
        get color(): number;
        get blockModel(): $IMachineModelLocation;
        get collisionShape(): $Function<$Direction, $VoxelShape>;
        get itemModel(): $IMachineModelLocation;
        get tool(): $List<$TagKey<$Block>>;
    }
    export class $MachineAppearanceProperty<T> {
        getDefaultValue(): T;
        getId(): $ResourceLocation;
        static create<T>(arg0: $NamedCodec<T>, arg1: T): $MachineAppearanceProperty<T>;
        getCodec(): $NamedCodec<T>;
        static REGISTRY_KEY: $ResourceKey<$Registry<$MachineAppearanceProperty<never>>>;
        get defaultValue(): T;
        get id(): $ResourceLocation;
        get codec(): $NamedCodec<T>;
    }
    /**
     * Values that may be interpreted as {@link $MachineAppearanceProperty}.
     */
    export type $MachineAppearanceProperty_<T> = RegistryTypes.CustommachineryAppearanceProperty;
    export class $MachineTile extends $BlockEntity {
        refreshClientData(): void;
        getUpgradeManager(): $IMachineUpgradeManager;
        resetProcess(): void;
        getGuiElements(): $List<$IGuiElement>;
        refreshMachine(arg0: $ResourceLocation_): void;
        getMessage(): $Component;
        getId(): $ResourceLocation;
        getOwner(): $LivingEntity;
        setOwner(arg0: $LivingEntity): void;
        getStatus(): $MachineStatus;
        isPaused(): boolean;
        getAppearance(): $IMachineAppearance;
        getMachine(): $ICustomMachine;
        getComponentManager(): $IMachineComponentManager;
        refreshMachineContainer(): void;
        setCustomGuiElements(arg0: $List_<$IGuiElement>): void;
        setCustomAppearance(arg0: $IMachineAppearance): void;
        isUnloaded(): boolean;
        setStatus(arg0: $MachineStatus_): void;
        setStatus(arg0: $MachineStatus_, arg1: $Component_): void;
        getOwnerId(): $UUID;
        setPaused(arg0: boolean): void;
        isOwner(arg0: $LivingEntity): boolean;
        getProcessor(): $IProcessor;
        getOwnerName(): $Component;
        static ATTACHMENTS_NBT_KEY: string;
        constructor(arg0: $BlockEntityType_<never>, arg1: $BlockPos_, arg2: $BlockState_);
        get upgradeManager(): $IMachineUpgradeManager;
        get guiElements(): $List<$IGuiElement>;
        get message(): $Component;
        get id(): $ResourceLocation;
        get appearance(): $IMachineAppearance;
        get machine(): $ICustomMachine;
        get componentManager(): $IMachineComponentManager;
        set customGuiElements(value: $List_<$IGuiElement>);
        set customAppearance(value: $IMachineAppearance);
        get unloaded(): boolean;
        get ownerId(): $UUID;
        get processor(): $IProcessor;
        get ownerName(): $Component;
    }
    export class $ICustomMachine {
    }
    export interface $ICustomMachine {
        getGuiElements(): $List<$IGuiElement>;
        isDummy(): boolean;
        getName(): $Component;
        getId(): $ResourceLocation;
        getAppearance(arg0: $MachineStatus_): $IMachineAppearance;
        getRecipeIds(): $List<$ResourceLocation>;
        getProcessorTemplate(): $IProcessorTemplate<never>;
        get guiElements(): $List<$IGuiElement>;
        get dummy(): boolean;
        get name(): $Component;
        get id(): $ResourceLocation;
        get recipeIds(): $List<$ResourceLocation>;
        get processorTemplate(): $IProcessorTemplate<never>;
    }
    export class $MachineStatus extends $Enum<$MachineStatus> implements $StringRepresentable {
        getTranslatedName(): $MutableComponent;
        static value(arg0: string): $MachineStatus;
        static values(): $MachineStatus[];
        static valueOf(arg0: string): $MachineStatus;
        getSerializedName(): string;
        getRemappedEnumConstantName(): string;
        static PAUSED: $MachineStatus;
        static ERRORED: $MachineStatus;
        static RUNNING: $MachineStatus;
        static IDLE: $MachineStatus;
        get translatedName(): $MutableComponent;
        get serializedName(): string;
        get remappedEnumConstantName(): string;
    }
    /**
     * Values that may be interpreted as {@link $MachineStatus}.
     */
    export type $MachineStatus_ = "idle" | "running" | "errored" | "paused";
}
