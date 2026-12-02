import { $ItemLike } from "@package/net/minecraft/world/level";
import { $ChemicalStack, $Chemical, $Chemical_ } from "@package/mekanism/api/chemical";
import { $ItemStack } from "@package/net/minecraft/world/item";
import { $IHasTranslationKey, $IHasTextComponent } from "@package/mekanism/api/text";
import { $Component } from "@package/net/minecraft/network/chat";
import { $ResourceLocation } from "@package/net/minecraft/resources";
import { $ICustomModule, $ModuleData_, $ModuleData } from "@package/mekanism/api/gear";

declare module "@package/mekanism/api/providers" {
    /**
     * @deprecated
     */
    export class $IBaseProvider {
    }
    export interface $IBaseProvider extends $IHasTextComponent, $IHasTranslationKey {
        getTextComponent(): $Component;
        getName(): string;
        getRegistryName(): $ResourceLocation;
        get textComponent(): $Component;
        get name(): string;
        get registryName(): $ResourceLocation;
    }
    /**
     * @deprecated
     */
    export class $IModuleDataProvider<MODULE extends $ICustomModule<MODULE>> {
    }
    export interface $IModuleDataProvider<MODULE extends $ICustomModule<MODULE>> extends $IBaseProvider {
        getRegistryName(): $ResourceLocation;
        getModuleData(): $ModuleData<MODULE>;
        getTranslationKey(): string;
        get registryName(): $ResourceLocation;
        get moduleData(): $ModuleData<MODULE>;
        get translationKey(): string;
    }
    /**
     * Values that may be interpreted as {@link $IModuleDataProvider}.
     */
    export type $IModuleDataProvider_<MODULE> = (() => $ModuleData_<MODULE>);
    /**
     * @deprecated
     */
    export class $IItemProvider {
    }
    export interface $IItemProvider extends $IBaseProvider, $ItemLike {
        getTextComponent(): $Component;
        getItemStack(): $ItemStack;
        getItemStack(arg0: number): $ItemStack;
        getRegistryName(): $ResourceLocation;
        getTranslationKey(): string;
        get textComponent(): $Component;
        get registryName(): $ResourceLocation;
        get translationKey(): string;
    }
    /**
     * Values that may be interpreted as {@link $IItemProvider}.
     */
    export type $IItemProvider_ = (() => void);
    /**
     * @deprecated
     */
    export class $IChemicalProvider {
    }
    export interface $IChemicalProvider extends $IBaseProvider {
        getChemical(): $Chemical;
        getTextComponent(): $Component;
        getStack(arg0: number): $ChemicalStack;
        getRegistryName(): $ResourceLocation;
        getTranslationKey(): string;
        get chemical(): $Chemical;
        get textComponent(): $Component;
        get registryName(): $ResourceLocation;
        get translationKey(): string;
    }
    /**
     * Values that may be interpreted as {@link $IChemicalProvider}.
     */
    export type $IChemicalProvider_ = (() => $Chemical_);
}
