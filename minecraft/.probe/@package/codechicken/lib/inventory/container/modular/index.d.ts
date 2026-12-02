import { $IntList } from "@package/it/unimi/dsi/fastutil/ints";
import { $Consumer_ } from "@package/java/util/function";
import { $NonNullList } from "@package/net/minecraft/core";
import { $ItemStack, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $Logger } from "@package/org/slf4j";
import { $MCDataOutput, $MCDataInput } from "@package/codechicken/lib/data";
import { $SlotGroup, $DataSync } from "@package/codechicken/lib/gui/modular/lib/container";
import { $Player, $Inventory } from "@package/net/minecraft/world/entity/player";
import { $ContainerListener, $Slot, $DataSlot, $ContainerSynchronizer, $AbstractContainerMenu, $MenuType } from "@package/net/minecraft/world/inventory";
import { $List, $Map, $Set } from "@package/java/util";

declare module "@package/codechicken/lib/inventory/container/modular" {
    export class $ModularGuiContainerMenu extends $AbstractContainerMenu {
        sendPacketToClient(arg0: number, arg1: $Consumer_<$MCDataOutput>): void;
        sendPacketToServer(arg0: number, arg1: $Consumer_<$MCDataOutput>): void;
        mapSlot(arg0: $Slot, arg1: $SlotGroup): void;
        static canStacksMerge(arg0: $ItemStack_, arg1: $ItemStack_): boolean;
        static handlePacketFromServer(arg0: $Player, arg1: $MCDataInput): void;
        handlePacketFromServer(arg0: $Player, arg1: number, arg2: $MCDataInput): void;
        static handlePacketFromClient(arg0: $Player, arg1: $MCDataInput): void;
        handlePacketFromClient(arg0: $Player, arg1: number, arg2: $MCDataInput): void;
        quickcraftSlots: $Set<$Slot>;
        dataSlots: $List<$DataSlot>;
        slotGroups: $List<$SlotGroup>;
        remoteCarried: $ItemStack;
        static QUICKCRAFT_HEADER_START: number;
        remoteSlots: $NonNullList<$ItemStack>;
        inventory: $Inventory;
        static QUICKCRAFT_HEADER_CONTINUE: number;
        static QUICKCRAFT_TYPE_CLONE: number;
        slotGroupMap: $Map<$Slot, $SlotGroup>;
        containerId: number;
        dataSyncs: $List<$DataSync<never>>;
        static QUICKCRAFT_TYPE_CHARITABLE: number;
        carried: $ItemStack;
        stateId: number;
        lastSlots: $NonNullList<$ItemStack>;
        static QUICKCRAFT_TYPE_GREEDY: number;
        static QUICKCRAFT_HEADER_END: number;
        slots: $NonNullList<$Slot>;
        static CARRIED_SLOT_SIZE: number;
        static SLOT_CLICKED_OUTSIDE: number;
        zonedSlots: $Map<number, $List<$Slot>>;
        quickcraftType: number;
        synchronizer: $ContainerSynchronizer;
        remoteDataSlots: $IntList;
        static LOGGER: $Logger;
        menuType: $MenuType<never>;
        containerListeners: $List<$ContainerListener>;
        quickcraftStatus: number;
    }
}
