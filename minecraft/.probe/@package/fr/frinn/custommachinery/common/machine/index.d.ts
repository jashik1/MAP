import { $File } from "@package/java/io";
import { $TagKey } from "@package/net/minecraft/tags";
import { $MinecraftServer } from "@package/net/minecraft/server";
import { $NamedMapCodec } from "@package/fr/frinn/custommachinery/impl/codec";
import { $MutableComponent, $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $IMachineModelLocation } from "@package/fr/frinn/custommachinery/impl/util";
import { $MachineShape } from "@package/fr/frinn/custommachinery/common/util";
import { $FileTime } from "@package/java/nio/file/attribute";
import { $AmbientSound, $CMSoundType } from "@package/fr/frinn/custommachinery/common/util/sound";
import { $VoxelShape } from "@package/net/minecraft/world/phys/shapes";
import { $List, $Map_, $Map, $List_ } from "@package/java/util";
import { $IProcessorTemplate, $IProcessor } from "@package/fr/frinn/custommachinery/api/crafting";
import { $MachineAppearanceProperty, $MachineStatus_, $IMachineAppearance, $MachineAppearanceProperty_, $ICustomMachine } from "@package/fr/frinn/custommachinery/api/machine";
import { $IGuiElement } from "@package/fr/frinn/custommachinery/api/guielement";
import { $NamedCodec } from "@package/fr/frinn/custommachinery/api/codec";
import { $Function } from "@package/java/util/function";
import { $Direction } from "@package/net/minecraft/core";
import { $ChatFormatting } from "@package/net/minecraft";
import { $IMachineComponent, $IMachineComponentTemplate } from "@package/fr/frinn/custommachinery/api/component";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Block } from "@package/net/minecraft/world/level/block";
import { $Enum, $Record, $Object } from "@package/java/lang";
export * as builder from "@package/fr/frinn/custommachinery/common/machine/builder";

declare module "@package/fr/frinn/custommachinery/common/machine" {
    export class $MachineAppearance extends $Record implements $IMachineAppearance {
        getHardness(): number;
        static defaultProperties(): $Map<$MachineAppearanceProperty<never>, $Object>;
        getLightLevel(): number;
        getResistance(): number;
        getMiningLevel(): $TagKey<$Block>;
        getProperty<T>(arg0: $MachineAppearanceProperty_<T>): T;
        properties(): $Map<$MachineAppearanceProperty<never>, $Object>;
        copy(): $MachineAppearance;
        getShape(): $MachineShape;
        requiresCorrectToolForDrops(): boolean;
        getAmbientSound(): $AmbientSound;
        shouldKeepInventory(): boolean;
        getInteractionSound(): $CMSoundType;
        getColor(): number;
        getBlockModel(): $IMachineModelLocation;
        getCollisionShape(): $Function<$Direction, $VoxelShape>;
        getItemModel(): $IMachineModelLocation;
        getTool(): $List<$TagKey<$Block>>;
        static CODEC: $NamedMapCodec<$Map<$MachineAppearanceProperty<never>, $Object>>;
        static DEFAULT: $MachineAppearance;
        constructor(properties: $Map_<$MachineAppearanceProperty_<never>, $Object>);
        get hardness(): number;
        get lightLevel(): number;
        get resistance(): number;
        get miningLevel(): $TagKey<$Block>;
        get shape(): $MachineShape;
        get ambientSound(): $AmbientSound;
        get interactionSound(): $CMSoundType;
        get color(): number;
        get blockModel(): $IMachineModelLocation;
        get collisionShape(): $Function<$Direction, $VoxelShape>;
        get itemModel(): $IMachineModelLocation;
        get tool(): $List<$TagKey<$Block>>;
    }
    /**
     * Values that may be interpreted as {@link $MachineAppearance}.
     */
    export type $MachineAppearance_ = { properties?: $Map_<$MachineAppearanceProperty_<never>, $Object>,  } | [properties?: $Map_<$MachineAppearanceProperty_<never>, $Object>, ];
    export class $MachineLocation extends $Record {
        static fromDefault(arg0: $ResourceLocation_, arg1: string): $MachineLocation;
        static fromDatapack(arg0: $ResourceLocation_, arg1: string, arg2: $FileTime, arg3: $FileTime): $MachineLocation;
        static fromDatapackZip(arg0: $ResourceLocation_, arg1: string, arg2: $FileTime, arg3: $FileTime): $MachineLocation;
        static fromKubeJSScript(arg0: $ResourceLocation_, arg1: string): $MachineLocation;
        static fromKubeJS(arg0: $ResourceLocation_, arg1: string, arg2: $FileTime, arg3: $FileTime): $MachineLocation;
        loader(): $MachineLocation$Loader;
        id(): $ResourceLocation;
        getFile(arg0: $MinecraftServer): $File;
        static getFile(arg0: $MinecraftServer, arg1: $ResourceLocation_, arg2: $MachineLocation$Loader_, arg3: string): $File;
        modified(): $FileTime;
        created(): $FileTime;
        packName(): string;
        getText(): $MutableComponent;
        static fromLoader(arg0: $MachineLocation$Loader_, arg1: $ResourceLocation_, arg2: string, arg3: $FileTime, arg4: $FileTime): $MachineLocation;
        canEdit(): boolean;
        static CODEC: $NamedCodec<$MachineLocation>;
        constructor(id: $ResourceLocation_, loader: $MachineLocation$Loader_, packName: string, created: $FileTime, modified: $FileTime);
        get text(): $MutableComponent;
    }
    /**
     * Values that may be interpreted as {@link $MachineLocation}.
     */
    export type $MachineLocation_ = { id?: $ResourceLocation_, loader?: $MachineLocation$Loader_, packName?: string, created?: $FileTime, modified?: $FileTime,  } | [id?: $ResourceLocation_, loader?: $MachineLocation$Loader_, packName?: string, created?: $FileTime, modified?: $FileTime, ];
    export class $CustomMachine implements $ICustomMachine {
        getComponentTemplates(): $List<$IMachineComponentTemplate<$IMachineComponent>>;
        getGuiElements(): $List<$IGuiElement>;
        getCatalysts(): $List<$ResourceLocation>;
        getJeiElements(): $List<$IGuiElement>;
        isDummy(): boolean;
        getName(): $Component;
        getLocation(): $MachineLocation;
        getId(): $ResourceLocation;
        getAppearance(arg0: $MachineStatus_): $MachineAppearance;
        setLocation(arg0: $MachineLocation_): $CustomMachine;
        getTooltips(): $List<$Component>;
        getAppearanceManager(): $MachineAppearanceManager;
        getRecipeIds(): $List<$ResourceLocation>;
        getProcessorTemplate(): $IProcessorTemplate<$IProcessor>;
        static CODEC: $NamedCodec<$CustomMachine>;
        static DUMMY: $CustomMachine;
        static DUMMY_ID: $ResourceLocation;
        constructor(arg0: $Component_, arg1: $MachineAppearanceManager, arg2: $List_<$Component_>, arg3: $List_<$IGuiElement>, arg4: $List_<$IGuiElement>, arg5: $List_<$ResourceLocation_>, arg6: $List_<$IMachineComponentTemplate<$IMachineComponent>>, arg7: $IProcessorTemplate<$IProcessor>);
        get componentTemplates(): $List<$IMachineComponentTemplate<$IMachineComponent>>;
        get guiElements(): $List<$IGuiElement>;
        get catalysts(): $List<$ResourceLocation>;
        get jeiElements(): $List<$IGuiElement>;
        get dummy(): boolean;
        get name(): $Component;
        get id(): $ResourceLocation;
        get tooltips(): $List<$Component>;
        get appearanceManager(): $MachineAppearanceManager;
        get recipeIds(): $List<$ResourceLocation>;
        get processorTemplate(): $IProcessorTemplate<$IProcessor>;
    }
    export class $MachineLocation$Loader extends $Enum<$MachineLocation$Loader> {
        getTranslatedName(): $MutableComponent;
        static values(): $MachineLocation$Loader[];
        static valueOf(arg0: string): $MachineLocation$Loader;
        static CODEC: $NamedCodec<$MachineLocation$Loader>;
        color: $ChatFormatting;
        static DATAPACK: $MachineLocation$Loader;
        static KUBEJS_SCRIPT: $MachineLocation$Loader;
        canEdit: boolean;
        static DATAPACK_ZIP: $MachineLocation$Loader;
        static DEFAULT: $MachineLocation$Loader;
        static KUBEJS: $MachineLocation$Loader;
        get translatedName(): $MutableComponent;
    }
    /**
     * Values that may be interpreted as {@link $MachineLocation$Loader}.
     */
    export type $MachineLocation$Loader_ = "default" | "datapack" | "datapack_zip" | "kubejs" | "kubejs_script";
    export class $MachineAppearanceManager {
        getAppearance(arg0: $MachineStatus_): $MachineAppearance;
        getStatusProperties(arg0: $MachineStatus_): $Map<$MachineAppearanceProperty<never>, $Object>;
        getDefaultProperties(): $Map<$MachineAppearanceProperty<never>, $Object>;
        static CODEC: $NamedCodec<$MachineAppearanceManager>;
        static DEFAULT: $MachineAppearanceManager;
        constructor(arg0: $Map_<$MachineAppearanceProperty_<never>, $Object>, arg1: $MachineAppearance_, arg2: $MachineAppearance_, arg3: $MachineAppearance_, arg4: $MachineAppearance_);
        get defaultProperties(): $Map<$MachineAppearanceProperty<never>, $Object>;
    }
}
