import { $ItemStack, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $CompoundTag } from "@package/net/minecraft/nbt";
import { $Component, $Component_ } from "@package/net/minecraft/network/chat";
import { $LivingEntity } from "@package/net/minecraft/world/entity";
import { $FluidStack_, $FluidStack } from "@package/net/neoforged/neoforge/fluids";
import { $CachedLevelBlock } from "@package/dev/latvian/mods/kubejs/level";
import { $UUID } from "@package/java/util";
import { $KubeEvent } from "@package/dev/latvian/mods/kubejs/event";
import { $IMachineRecipe, $ICraftingContext } from "@package/fr/frinn/custommachinery/api/crafting";
import { $MachineTile, $MachineStatus } from "@package/fr/frinn/custommachinery/api/machine";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $Object } from "@package/java/lang";
import { $CustomMachineTile } from "@package/fr/frinn/custommachinery/common/init";
import { $SideConfig } from "@package/fr/frinn/custommachinery/impl/component/config";

declare module "@package/fr/frinn/custommachinery/common/integration/kubejs/function" {
    export class $FunctionKubeEvent implements $KubeEvent {
        getRecipe(): $IMachineRecipe;
        getContext(): $FunctionKubeEvent;
        error(arg1: $Component_): void;
        getTile(): $MachineTile;
        getBlock(): $CachedLevelBlock;
        getMachine(): $MachineJS;
        getCtx(): $FunctionKubeEvent;
        getBaseSpeed(): number;
        getRecipeId(): $ResourceLocation;
        getRemainingTime(): number;
        getModifiedSpeed(): number;
        setBaseSpeed(arg0: number): void;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `exit` denotes a `default` outcome.
         */
        exit(value: $Object): $Object;
        /**
         * Cancels the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(): $Object;
        /**
         * Cancels the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `cancel` denotes a `false` outcome.
         */
        cancel(value: $Object): $Object;
        /**
         * Stops the event with default exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(): $Object;
        /**
         * Stops the event with the given exit value. Execution will be stopped **immediately**.
         * 
         * `success` denotes a `true` outcome.
         */
        success(value: $Object): $Object;
        constructor(arg0: $ICraftingContext);
        get recipe(): $IMachineRecipe;
        get context(): $FunctionKubeEvent;
        get tile(): $MachineTile;
        get block(): $CachedLevelBlock;
        get machine(): $MachineJS;
        get ctx(): $FunctionKubeEvent;
        get recipeId(): $ResourceLocation;
        get remainingTime(): number;
        get modifiedSpeed(): number;
    }
    export class $MachineJS {
        unlockSlot(arg0: string): void;
        lockSlot(arg0: string): void;
        getEnergyCapacity(): number;
        getFluidCapacity(arg0: string): number;
        removeEnergy(arg0: number, arg1: boolean): number;
        repairMachine(arg0: number): void;
        removeFluid(arg0: $FluidStack_, arg1: boolean): $FluidStack;
        addFluidToTank(arg0: string, arg1: $FluidStack_, arg2: boolean): number;
        disableChunkload(): void;
        getItemStored(arg0: string): $ItemStack;
        getFluidStored(arg0: string): $FluidStack;
        setItemStored(arg0: string, arg1: $ItemStack_): void;
        getItemCapacity(arg0: string): number;
        enableChunkload(arg0: number): void;
        getComponentConfig(arg0: string): $SideConfig<never>;
        getComponentConfig(arg0: string, arg1: string): $SideConfig<never>;
        removeItemFromSlot(arg0: string, arg1: number, arg2: boolean): $ItemStack;
        isSlotLocked(arg0: string): boolean;
        getChunkloadRadius(): number;
        damageMachine(arg0: number): void;
        isChunkloadEnabled(): boolean;
        setFluidStored(arg0: string, arg1: $FluidStack_): void;
        removeFluidFromTank(arg0: string, arg1: number, arg2: boolean): $FluidStack;
        getMachineDurability(): number;
        getMachineMaxDurability(): number;
        setMachineDurability(arg0: number): void;
        static of(arg0: $Object): $MachineJS;
        getId(): string;
        getOwner(): $LivingEntity;
        setOwner(arg0: $LivingEntity): void;
        getData(): $CompoundTag;
        getStatus(): $MachineStatus;
        setId(arg0: string): void;
        addEnergy(arg0: number, arg1: boolean): number;
        getEnergyStored(): number;
        addItemToSlot(arg0: string, arg1: $ItemStack_, arg2: boolean): $ItemStack;
        getBlockEntity(): $CustomMachineTile;
        getOwnerId(): $UUID;
        setPaused(arg0: boolean): void;
        isOwner(arg0: $LivingEntity): boolean;
        getPaused(): boolean;
        addFluid(arg0: $FluidStack_, arg1: boolean): number;
        setEnergyStored(arg0: number): void;
        getOwnerName(): $Component;
        get energyCapacity(): number;
        get chunkloadRadius(): number;
        get chunkloadEnabled(): boolean;
        get machineMaxDurability(): number;
        get data(): $CompoundTag;
        get status(): $MachineStatus;
        get blockEntity(): $CustomMachineTile;
        get ownerId(): $UUID;
        get ownerName(): $Component;
    }
}
