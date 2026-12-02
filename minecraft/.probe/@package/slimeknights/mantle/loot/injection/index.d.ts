import { $Codec } from "@package/com/mojang/serialization";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $LootPoolEntryContainer } from "@package/net/minecraft/world/level/storage/loot/entries";
import { $Record } from "@package/java/lang";
import { $List, $List_ } from "@package/java/util";
import { $LootTable } from "@package/net/minecraft/world/level/storage/loot";

declare module "@package/slimeknights/mantle/loot/injection" {
    export class $LootTableInjection extends $Record {
        name(): $ResourceLocation;
        pools(): $List<$LootTableInjection$LootPoolInjection>;
        static CODEC: $Codec<$LootTableInjection>;
        constructor(name: $ResourceLocation_, pools: $List_<$LootTableInjection$LootPoolInjection_>);
    }
    /**
     * Values that may be interpreted as {@link $LootTableInjection}.
     */
    export type $LootTableInjection_ = RegistryTypes.MantleLootInjectors | { pools?: $List_<$LootTableInjection$LootPoolInjection_>, name?: $ResourceLocation_,  } | [pools?: $List_<$LootTableInjection$LootPoolInjection_>, name?: $ResourceLocation_, ];
    export interface $LootTableInjection extends RegistryMarked<RegistryTypes.MantleLootInjectorsTag, RegistryTypes.MantleLootInjectors> {}
    export class $LootTableInjection$LootPoolInjection extends $Record {
        name(): string;
        entries(): $List<$LootPoolEntryContainer>;
        inject(arg0: $LootTable): void;
        static CODEC: $Codec<$LootTableInjection$LootPoolInjection>;
        constructor(name: string, entries: $List_<$LootPoolEntryContainer>);
    }
    /**
     * Values that may be interpreted as {@link $LootTableInjection$LootPoolInjection}.
     */
    export type $LootTableInjection$LootPoolInjection_ = { entries?: $List_<$LootPoolEntryContainer>, name?: string,  } | [entries?: $List_<$LootPoolEntryContainer>, name?: string, ];
}
