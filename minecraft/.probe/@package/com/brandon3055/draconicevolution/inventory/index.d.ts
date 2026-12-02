import { $IntList } from "@package/it/unimi/dsi/fastutil/ints";
import { $ModuleHost, $PropertyProvider } from "@package/com/brandon3055/draconicevolution/api/capability";
import { $Logger } from "@package/org/slf4j";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $PlayerSlot } from "@package/com/brandon3055/brandonscore/inventory";
import { $PropertyData } from "@package/com/brandon3055/draconicevolution/client/gui/modular/itemconfig";
import { $SlotGroup, $DataSync } from "@package/codechicken/lib/gui/modular/lib/container";
import { $ModularGuiContainerMenu } from "@package/codechicken/lib/inventory/container/modular";
import { $Player, $Inventory } from "@package/net/minecraft/world/entity/player";
import { $Pair } from "@package/com/brandon3055/brandonscore/lib";
import { $UUID, $List, $Map, $Set, $UUID_, $List_ } from "@package/java/util";
import { $Consumer_ } from "@package/java/util/function";
import { $HolderLookup$Provider, $NonNullList } from "@package/net/minecraft/core";
import { $ServerPlayer } from "@package/net/minecraft/server/level";
import { $Stream } from "@package/java/util/stream";
import { $FriendlyByteBuf } from "@package/net/minecraft/network";
import { $Slot, $DataSlot, $ContainerSynchronizer, $MenuType, $ContainerListener } from "@package/net/minecraft/world/inventory";
import { $Runnable_ } from "@package/java/lang";

declare module "@package/com/brandon3055/draconicevolution/inventory" {
    export class $ModularMenuCommon {
        static getProviders(arg0: $Stream<$ItemStack_>, arg1: $HolderLookup$Provider): $Stream<$ModuleHost>;
        static getHosts(arg0: $Stream<$ItemStack_>, arg1: $HolderLookup$Provider): $Stream<$ModuleHost>;
    }
    export interface $ModularMenuCommon {
        getSlots(): $List<$Slot>;
        getInventoryStacks(): $Stream<$ItemStack>;
        findProvider(arg0: $UUID_, arg1: $HolderLookup$Provider): $PropertyProvider;
        findHost(arg0: $UUID_, arg1: $HolderLookup$Provider): $ModuleHost;
        getIdentity(arg0: $ItemStack_, arg1: $HolderLookup$Provider): $UUID;
        get slots(): $List<$Slot>;
        get inventoryStacks(): $Stream<$ItemStack>;
    }
    /**
     * Values that may be interpreted as {@link $ModularMenuCommon}.
     */
    export type $ModularMenuCommon_ = (() => $List_<$Slot>);
    export class $ConfigurableItemMenu extends $ModularGuiContainerMenu implements $ModularMenuCommon {
        static getPlayerInventory(arg0: $Inventory): $Stream<$ItemStack>;
        static tryOpenGui(arg0: $ServerPlayer): void;
        setOnInventoryChange(arg0: $Runnable_): void;
        getSelectedIdentity(): $UUID;
        setSelectionListener(arg0: $Consumer_<boolean>): void;
        getSlots(): $List<$Slot>;
        static handlePropertyData(arg0: $Player, arg1: $PropertyData): void;
        static getStackProviders(arg0: $Stream<$ItemStack_>): $Stream<$Pair<$ItemStack, $ModuleHost>>;
        getLastStack(): $ItemStack;
        getInventoryStacks(): $Stream<$ItemStack>;
        findProvider(arg0: $UUID_, arg1: $HolderLookup$Provider): $PropertyProvider;
        findHost(arg0: $UUID_, arg1: $HolderLookup$Provider): $ModuleHost;
        getIdentity(arg0: $ItemStack_, arg1: $HolderLookup$Provider): $UUID;
        quickcraftSlots: $Set<$Slot>;
        dataSlots: $List<$DataSlot>;
        slotGroups: $List<$SlotGroup>;
        remoteCarried: $ItemStack;
        static QUICKCRAFT_HEADER_START: number;
        remoteSlots: $NonNullList<$ItemStack>;
        main: $SlotGroup;
        inventory: $Inventory;
        static QUICKCRAFT_HEADER_CONTINUE: number;
        hotBar: $SlotGroup;
        static QUICKCRAFT_TYPE_CLONE: number;
        slotGroupMap: $Map<$Slot, $SlotGroup>;
        curios: $SlotGroup;
        containerId: number;
        dataSyncs: $List<$DataSync<never>>;
        static QUICKCRAFT_TYPE_CHARITABLE: number;
        carried: $ItemStack;
        stateId: number;
        lastSlots: $NonNullList<$ItemStack>;
        offhand: $SlotGroup;
        static QUICKCRAFT_TYPE_GREEDY: number;
        static QUICKCRAFT_HEADER_END: number;
        slots: $NonNullList<$Slot>;
        armor: $SlotGroup;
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
        constructor(arg0: number, arg1: $Inventory, arg2: $FriendlyByteBuf);
        constructor(arg0: number, arg1: $Inventory, arg2: $PlayerSlot);
        set onInventoryChange(value: $Runnable_);
        get selectedIdentity(): $UUID;
        set selectionListener(value: $Consumer_<boolean>);
        get lastStack(): $ItemStack;
        get inventoryStacks(): $Stream<$ItemStack>;
    }
}
