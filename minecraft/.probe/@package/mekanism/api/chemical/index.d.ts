import { $IWithData, $DataMapType } from "@package/net/neoforged/neoforge/registries/datamaps";
import { $TagKey, $TagKey_ } from "@package/net/minecraft/tags";
import { $Codec, $MapCodec } from "@package/com/mojang/serialization";
import { $IHasTranslationKey, $IHasTextComponent } from "@package/mekanism/api/text";
import { $Item, $Item$TooltipContext, $TooltipFlag } from "@package/net/minecraft/world/item";
import { $Tag_, $Tag, $CompoundTag, $CompoundTag_ } from "@package/net/minecraft/nbt";
import { $Component_, $Component } from "@package/net/minecraft/network/chat";
import { $List, $List_, $Collection, $Map } from "@package/java/util";
import { $AutomationType_, $Action_, $IContentsListener } from "@package/mekanism/api";
import { $ToDoubleFunction_, $Function_, $ToIntBiFunction_, $Consumer_, $Predicate_, $BiFunction_, $ToLongBiFunction_, $ToDoubleBiFunction_, $ToLongFunction_, $ToIntFunction_ } from "@package/java/util/function";
import { $INBTSerializable } from "@package/net/neoforged/neoforge/common/util";
import { $HolderLookup$Provider, $Holder_, $HolderSet_, $Holder, $Direction_, $Direction } from "@package/net/minecraft/core";
import { $Stream } from "@package/java/util/stream";
import { RegistryMarked, RegistryTypes } from "@special/types";
import { $RegistryFriendlyByteBuf } from "@package/net/minecraft/network";
import { $ResourceLocation_, $ResourceLocation } from "@package/net/minecraft/resources";
import { $Class } from "@package/java/lang";
import { $IChemicalProvider } from "@package/mekanism/api/providers";
import { $ChemicalAttribute, $ChemicalAttributeValidator, $IChemicalAttributeContainer } from "@package/mekanism/api/chemical/attribute";
import { $IChemicalAttribute } from "@package/mekanism/api/datamaps/chemical/attribute";
import { $StreamCodec } from "@package/net/minecraft/network/codec";
export * as attribute from "@package/mekanism/api/chemical/attribute";

declare module "@package/mekanism/api/chemical" {
    export class $ChemicalBuilder {
        /**
         * @deprecated
         */
        isGaseous(): boolean;
        static pigment(): $ChemicalBuilder;
        tint(arg0: number): $ChemicalBuilder;
        /**
         * @deprecated
         */
        getAttributeMap(): $Map<$Class<$ChemicalAttribute>, $ChemicalAttribute>;
        static builder(arg0: $ResourceLocation_): $ChemicalBuilder;
        static builder(): $ChemicalBuilder;
        /**
         * @deprecated
         */
        "with"(arg0: $ChemicalAttribute): $ChemicalBuilder;
        getTexture(): $ResourceLocation;
        /**
         * @deprecated
         */
        getOreTag(): $TagKey<$Item>;
        /**
         * @deprecated
         */
        gaseous(): $ChemicalBuilder;
        static dirtySlurry(): $ChemicalBuilder;
        static cleanSlurry(): $ChemicalBuilder;
        /**
         * @deprecated
         */
        ore(arg0: $ResourceLocation_): $ChemicalBuilder;
        /**
         * @deprecated
         */
        ore(arg0: $TagKey_<$Item>): $ChemicalBuilder;
        getTint(): number;
        static infuseType(): $ChemicalBuilder;
        get attributeMap(): $Map<$Class<$ChemicalAttribute>, $ChemicalAttribute>;
        get texture(): $ResourceLocation;
        get oreTag(): $TagKey<$Item>;
    }
    export class $ChemicalStack implements $IHasTextComponent, $IHasTranslationKey, $IChemicalAttributeContainer<$ChemicalStack>, $IWithData<$Chemical> {
        getChemical(): $Chemical;
        getChemicalHolder(): $Holder<$Chemical>;
        isRadioactive(): boolean;
        static isSameChemical(arg0: $ChemicalStack, arg1: $ChemicalStack): boolean;
        /**
         * @deprecated
         */
        getAttributeTypes(): $Collection<$Class<$ChemicalAttribute>>;
        getRadioactivity(): number;
        getChemicalTint(): number;
        getTextComponent(): $Component;
        /**
         * @deprecated
         */
        get<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>): ATTRIBUTE;
        isEmpty(): boolean;
        split(arg0: number): $ChemicalStack;
        save(arg0: $HolderLookup$Provider): $Tag;
        save(arg0: $HolderLookup$Provider, arg1: $Tag_): $Tag;
        static parse(arg0: $HolderLookup$Provider, arg1: $Tag_): ($ChemicalStack) | undefined;
        copy(): $ChemicalStack;
        is(arg0: $Predicate_<$Holder<$Chemical>>): boolean;
        is(arg0: $Holder_<$Chemical>): boolean;
        is(arg0: $HolderSet_<$Chemical>): boolean;
        is(arg0: $Chemical_): boolean;
        is(arg0: $TagKey_<$Chemical>): boolean;
        /**
         * @deprecated
         */
        getAttributes(): $Collection<$ChemicalAttribute>;
        grow(arg0: number): void;
        getData<T>(arg0: $DataMapType<$Chemical_, T>): T;
        /**
         * @deprecated
         */
        has(arg0: $Class<$ChemicalAttribute>): boolean;
        getChemicalColorRepresentation(): number;
        appendHoverText(arg0: $Item$TooltipContext, arg1: $List_<$Component_>, arg2: $TooltipFlag): void;
        saveOptional(arg0: $HolderLookup$Provider): $Tag;
        static parseOptional(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): $ChemicalStack;
        limitSize(arg0: number): void;
        copyAndClear(): $ChemicalStack;
        static fixedAmountCodec(arg0: number): $Codec<$ChemicalStack>;
        copyWithAmount(arg0: number): $ChemicalStack;
        shrink(arg0: number): void;
        getTags(): $Stream<$TagKey<$Chemical>>;
        getAmount(): number;
        /**
         * @deprecated
         */
        getLegacy<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>): ATTRIBUTE;
        /**
         * @deprecated
         */
        hasLegacy(arg0: $Class<$ChemicalAttribute>): boolean;
        /**
         * @deprecated
         */
        getTypeRegistryName(): $ResourceLocation;
        getTranslationKey(): string;
        setAmount(arg0: number): void;
        /**
         * @deprecated
         */
        ifAttributePresent<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $Consumer_<ATTRIBUTE>): void;
        /**
         * @deprecated
         */
        mapAttributeToLong<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToLongFunction_<ATTRIBUTE>): number;
        /**
         * @deprecated
         */
        mapAttributeToLong<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToLongBiFunction_<$ChemicalStack, ATTRIBUTE>): number;
        /**
         * @deprecated
         */
        mapAttributeToInt<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToIntFunction_<ATTRIBUTE>): number;
        /**
         * @deprecated
         */
        mapAttributeToInt<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToIntBiFunction_<$ChemicalStack, ATTRIBUTE>): number;
        /**
         * @deprecated
         */
        mapAttribute<ATTRIBUTE extends $ChemicalAttribute, V>(arg0: $Class<ATTRIBUTE>, arg1: $Function_<ATTRIBUTE, V>, arg2: V): V;
        /**
         * @deprecated
         */
        mapAttribute<ATTRIBUTE extends $ChemicalAttribute, V>(arg0: $Class<ATTRIBUTE>, arg1: $BiFunction_<$ChemicalStack, ATTRIBUTE, V>, arg2: V): V;
        /**
         * @deprecated
         */
        mapAttributeToDouble<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToDoubleBiFunction_<$ChemicalStack, ATTRIBUTE>): number;
        /**
         * @deprecated
         */
        mapAttributeToDouble<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToDoubleFunction_<ATTRIBUTE>): number;
        static LENIENT_OPTIONAL_CODEC: $Codec<$ChemicalStack>;
        static CODEC: $Codec<$ChemicalStack>;
        /**
         * @deprecated
         */
        static CHEMICAL_NON_EMPTY_CODEC: $Codec<$Chemical>;
        static MAP_CODEC: $MapCodec<$ChemicalStack>;
        static OPTIONAL_CODEC: $Codec<$ChemicalStack>;
        static CHEMICAL_NON_EMPTY_HOLDER_CODEC: $Codec<$Holder<$Chemical>>;
        static EMPTY: $ChemicalStack;
        static OPTIONAL_STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $ChemicalStack>;
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $ChemicalStack>;
        /**
         * @deprecated
         */
        constructor(arg0: $Chemical_, arg1: number);
        constructor(arg0: $Holder_<$Chemical>, arg1: number);
        get chemical(): $Chemical;
        get chemicalHolder(): $Holder<$Chemical>;
        get radioactive(): boolean;
        get attributeTypes(): $Collection<$Class<$ChemicalAttribute>>;
        get radioactivity(): number;
        get chemicalTint(): number;
        get textComponent(): $Component;
        get empty(): boolean;
        get attributes(): $Collection<$ChemicalAttribute>;
        get chemicalColorRepresentation(): number;
        get tags(): $Stream<$TagKey<$Chemical>>;
        get typeRegistryName(): $ResourceLocation;
        get translationKey(): string;
    }
    export class $Chemical implements $IChemicalProvider, $IChemicalAttributeContainer<$Chemical> {
        /**
         * @deprecated
         */
        isGaseous(): boolean;
        /**
         * @deprecated
         */
        isEmptyType(): boolean;
        /**
         * @deprecated
         */
        isGaseousLegacy(): boolean;
        static parseHolder(arg0: $HolderLookup$Provider, arg1: $Tag_): ($Holder<$Chemical>) | undefined;
        getChemical(): $Chemical;
        isRadioactive(): boolean;
        /**
         * @deprecated
         */
        getAsHolder(): $Holder<$Chemical>;
        /**
         * @deprecated
         */
        getAttributeTypes(): $Collection<$Class<$ChemicalAttribute>>;
        getRadioactivity(): number;
        getTextComponent(): $Component;
        /**
         * @deprecated
         */
        get<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>): ATTRIBUTE;
        /**
         * @deprecated
         */
        save(arg0: $HolderLookup$Provider): $Tag;
        /**
         * @deprecated
         */
        static parse(arg0: $HolderLookup$Provider, arg1: $Tag_): ($Chemical) | undefined;
        /**
         * @deprecated
         */
        is(arg0: $TagKey_<$Chemical>): boolean;
        /**
         * @deprecated
         */
        getAttributes(): $Collection<$ChemicalAttribute>;
        /**
         * @deprecated
         */
        addAttribute(arg0: $ChemicalAttribute): void;
        /**
         * @deprecated
         */
        has(arg0: $Class<$ChemicalAttribute>): boolean;
        getIcon(): $ResourceLocation;
        updateFromDataMap(arg0: $Holder_<$Chemical>): void;
        /**
         * @deprecated
         */
        saveOptional(arg0: $HolderLookup$Provider): $Tag;
        /**
         * @deprecated
         */
        static parseOptional(arg0: $HolderLookup$Provider, arg1: string): $Chemical;
        getModernAttributes(): $List<$IChemicalAttribute>;
        static parseOptionalHolder(arg0: $HolderLookup$Provider, arg1: string): $Holder<$Chemical>;
        /**
         * @deprecated
         */
        getLegacyAttributes(): $Collection<$ChemicalAttribute>;
        /**
         * @deprecated
         */
        getOreTag(): $TagKey<$Item>;
        /**
         * @deprecated
         */
        getTags(): $Stream<$TagKey<$Chemical>>;
        /**
         * @deprecated
         */
        getLegacy<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>): ATTRIBUTE;
        getTint(): number;
        /**
         * @deprecated
         */
        hasLegacy(arg0: $Class<$ChemicalAttribute>): boolean;
        hasAttributesWithValidation(): boolean;
        getColorRepresentation(): number;
        getTranslationKey(): string;
        getStack(arg0: number): $ChemicalStack;
        getRegistryName(): $ResourceLocation;
        /**
         * @deprecated
         */
        ifAttributePresent<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $Consumer_<ATTRIBUTE>): void;
        /**
         * @deprecated
         */
        mapAttributeToLong<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToLongFunction_<ATTRIBUTE>): number;
        /**
         * @deprecated
         */
        mapAttributeToLong<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToLongBiFunction_<$Chemical, ATTRIBUTE>): number;
        /**
         * @deprecated
         */
        mapAttributeToInt<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToIntFunction_<ATTRIBUTE>): number;
        /**
         * @deprecated
         */
        mapAttributeToInt<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToIntBiFunction_<$Chemical, ATTRIBUTE>): number;
        /**
         * @deprecated
         */
        mapAttribute<ATTRIBUTE extends $ChemicalAttribute, V>(arg0: $Class<ATTRIBUTE>, arg1: $Function_<ATTRIBUTE, V>, arg2: V): V;
        /**
         * @deprecated
         */
        mapAttribute<ATTRIBUTE extends $ChemicalAttribute, V>(arg0: $Class<ATTRIBUTE>, arg1: $BiFunction_<$Chemical, ATTRIBUTE, V>, arg2: V): V;
        /**
         * @deprecated
         */
        mapAttributeToDouble<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToDoubleBiFunction_<$Chemical, ATTRIBUTE>): number;
        /**
         * @deprecated
         */
        mapAttributeToDouble<ATTRIBUTE extends $ChemicalAttribute>(arg0: $Class<ATTRIBUTE>, arg1: $ToDoubleFunction_<ATTRIBUTE>): number;
        getName(): string;
        /**
         * @deprecated
         */
        static CODEC: $Codec<$Chemical>;
        static HOLDER_CODEC: $Codec<$Holder<$Chemical>>;
        static HOLDER_STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $Holder<$Chemical>>;
        /**
         * @deprecated
         */
        static STREAM_CODEC: $StreamCodec<$RegistryFriendlyByteBuf, $Chemical>;
        constructor(arg0: $ChemicalBuilder);
        get gaseous(): boolean;
        get emptyType(): boolean;
        get gaseousLegacy(): boolean;
        get chemical(): $Chemical;
        get radioactive(): boolean;
        get asHolder(): $Holder<$Chemical>;
        get attributeTypes(): $Collection<$Class<$ChemicalAttribute>>;
        get radioactivity(): number;
        get textComponent(): $Component;
        get attributes(): $Collection<$ChemicalAttribute>;
        get icon(): $ResourceLocation;
        get modernAttributes(): $List<$IChemicalAttribute>;
        get legacyAttributes(): $Collection<$ChemicalAttribute>;
        get oreTag(): $TagKey<$Item>;
        get tags(): $Stream<$TagKey<$Chemical>>;
        get tint(): number;
        get colorRepresentation(): number;
        get translationKey(): string;
        get registryName(): $ResourceLocation;
        get name(): string;
    }
    /**
     * Values that may be interpreted as {@link $Chemical}.
     */
    export type $Chemical_ = RegistryTypes.MekanismChemical;
    export interface $Chemical extends RegistryMarked<RegistryTypes.MekanismChemicalTag, RegistryTypes.MekanismChemical> {}
    export class $IChemicalHandler {
    }
    export interface $IChemicalHandler {
        getChemicalInTank(arg0: number): $ChemicalStack;
        setChemicalInTank(arg0: number, arg1: $ChemicalStack): void;
        insertChemical(arg0: number, arg1: $ChemicalStack, arg2: $Action_): $ChemicalStack;
        insertChemical(arg0: $ChemicalStack, arg1: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: number, arg2: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: $Action_): $ChemicalStack;
        extractChemical(arg0: $ChemicalStack, arg1: $Action_): $ChemicalStack;
        isValid(arg0: number, arg1: $ChemicalStack): boolean;
        getChemicalTankCapacity(arg0: number): number;
        getChemicalTanks(): number;
        get chemicalTanks(): number;
    }
    export class $IMekanismChemicalHandler {
    }
    export interface $IMekanismChemicalHandler extends $ISidedChemicalHandler, $IContentsListener {
        getChemicalInTank(arg0: number, arg1: $Direction_): $ChemicalStack;
        getChemicalTank(arg0: number, arg1: $Direction_): $IChemicalTank;
        canHandleChemicals(): boolean;
        setChemicalInTank(arg0: number, arg1: $ChemicalStack, arg2: $Direction_): void;
        insertChemical(arg0: number, arg1: $ChemicalStack, arg2: $Direction_, arg3: $Action_): $ChemicalStack;
        insertChemical(arg0: $ChemicalStack, arg1: $Direction_, arg2: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: $Direction_, arg2: $Action_): $ChemicalStack;
        extractChemical(arg0: $ChemicalStack, arg1: $Direction_, arg2: $Action_): $ChemicalStack;
        isValid(arg0: number, arg1: $ChemicalStack, arg2: $Direction_): boolean;
        getCountChemicalTanks(arg0: $Direction_): number;
        getChemicalTankCapacity(arg0: number, arg1: $Direction_): number;
        getChemicalTanks(arg0: $Direction_): $List<$IChemicalTank>;
    }
    export class $ISidedChemicalHandler {
    }
    export interface $ISidedChemicalHandler extends $IChemicalHandler {
        getChemicalInTank(arg0: number, arg1: $Direction_): $ChemicalStack;
        getChemicalInTank(arg0: number): $ChemicalStack;
        setChemicalInTank(arg0: number, arg1: $ChemicalStack, arg2: $Direction_): void;
        setChemicalInTank(arg0: number, arg1: $ChemicalStack): void;
        insertChemical(arg0: number, arg1: $ChemicalStack, arg2: $Action_): $ChemicalStack;
        insertChemical(arg0: number, arg1: $ChemicalStack, arg2: $Direction_, arg3: $Action_): $ChemicalStack;
        insertChemical(arg0: $ChemicalStack, arg1: $Direction_, arg2: $Action_): $ChemicalStack;
        extractChemical(arg0: $ChemicalStack, arg1: $Direction_, arg2: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: $Direction_, arg2: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: number, arg2: $Direction_, arg3: $Action_): $ChemicalStack;
        extractChemical(arg0: number, arg1: number, arg2: $Action_): $ChemicalStack;
        isValid(arg0: number, arg1: $ChemicalStack): boolean;
        isValid(arg0: number, arg1: $ChemicalStack, arg2: $Direction_): boolean;
        getSideFor(): $Direction;
        getCountChemicalTanks(arg0: $Direction_): number;
        getChemicalTankCapacity(arg0: number, arg1: $Direction_): number;
        getChemicalTankCapacity(arg0: number): number;
        getChemicalTanks(): number;
        get sideFor(): $Direction;
        get chemicalTanks(): number;
    }
    export class $IChemicalTank {
    }
    export interface $IChemicalTank extends $INBTSerializable<$CompoundTag>, $IContentsListener {
        growStack(arg0: number, arg1: $Action_): number;
        setEmpty(): void;
        getTypeHolder(): $Holder<$Chemical>;
        isTypeEqual(arg0: $Holder_<$Chemical>): boolean;
        /**
         * @deprecated
         */
        isTypeEqual(arg0: $Chemical_): boolean;
        isTypeEqual(arg0: $ChemicalStack): boolean;
        getAttributeValidator(): $ChemicalAttributeValidator;
        extract(arg0: number, arg1: $Action_, arg2: $AutomationType_): $ChemicalStack;
        insert(arg0: $ChemicalStack, arg1: $Action_, arg2: $AutomationType_): $ChemicalStack;
        isEmpty(): boolean;
        /**
         * @deprecated
         */
        getType(): $Chemical;
        getStack(): $ChemicalStack;
        isValid(arg0: $ChemicalStack): boolean;
        getCapacity(): number;
        setStack(arg0: $ChemicalStack): void;
        getStored(): number;
        getNeeded(): number;
        shrinkStack(arg0: number, arg1: $Action_): number;
        setStackSize(arg0: number, arg1: $Action_): number;
        setStackUnchecked(arg0: $ChemicalStack): void;
        deserializeNBT(arg0: $HolderLookup$Provider, arg1: $CompoundTag_): void;
        serializeNBT(arg0: $HolderLookup$Provider): $CompoundTag;
        get typeHolder(): $Holder<$Chemical>;
        get attributeValidator(): $ChemicalAttributeValidator;
        get type(): $Chemical;
        get capacity(): number;
        get stored(): number;
        get needed(): number;
        set stackUnchecked(value: $ChemicalStack);
    }
}
