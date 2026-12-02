import { $InteractionHand_ } from "@package/net/minecraft/world";
import { $Predicate_ } from "@package/java/util/function";
import { $ItemStack_, $ItemStack } from "@package/net/minecraft/world/item";
import { $MCDataInput } from "@package/codechicken/lib/data";
import { $EquipmentSlot } from "@package/net/minecraft/world/entity";
import { $Inventory, $Player } from "@package/net/minecraft/world/entity/player";
import { $ByteBuf } from "@package/io/netty/buffer";

declare module "@package/com/brandon3055/brandonscore/inventory" {
    export class $PlayerSlot {
        static findStack(arg0: $Inventory, arg1: $Predicate_<$ItemStack>): $PlayerSlot;
        static findStackActiveFirst(arg0: $Inventory, arg1: $Predicate_<$ItemStack>): $PlayerSlot;
        static fromString(arg0: string): $PlayerSlot;
        getStackInSlot(arg0: $Player): $ItemStack;
        getEquipmentSlot(): $EquipmentSlot;
        getSlotIndex(): number;
        toBuff(arg0: $ByteBuf): void;
        static fromBuff(arg0: $ByteBuf): $PlayerSlot;
        static fromBuff(arg0: $MCDataInput): $PlayerSlot;
        setStackInSlot(arg0: $Player, arg1: $ItemStack_): void;
        getCatIndex(): number;
        static fromIndexes(arg0: number, arg1: number): $PlayerSlot;
        constructor(arg0: number, arg1: $PlayerSlot$EnumInvCategory);
        constructor(arg0: $Player, arg1: $InteractionHand_);
        get equipmentSlot(): $EquipmentSlot;
        get slotIndex(): number;
        get catIndex(): number;
    }
}
