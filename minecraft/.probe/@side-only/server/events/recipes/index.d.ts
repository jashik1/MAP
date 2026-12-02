import { $Ingredient_, $CraftingBookCategory_, $CookingBookCategory_ } from "@package/net/minecraft/world/item/crafting";
import { $MobCategory_ } from "@package/net/minecraft/world/entity";
import { $FluidStack_ } from "@package/net/neoforged/neoforge/fluids";
import { $GeneratorFuelFactory, $ClocheRecipeFactory } from "@package/com/chen1335/immersiveEngineeringJs/kubejs/factories";
import { $TankKubeRecipe, $FireCraftingKubeRecipe, $AlloySmelterKubeRecipe, $SoulBinderKubeRecipe } from "@package/com/almostreliable/kubeio/recipe";
import { $MineralMix$BiomeTagPredicate_ } from "@package/blusunrize/immersiveengineering/api/excavator";
import { $Set_, $Map_, $List_ } from "@package/java/util";
import { $SagMillingRecipe$BonusType_ } from "@package/com/enderio/enderio/content/machines/sag_mill";
import { $IGuiElement } from "@package/fr/frinn/custommachinery/api/guielement";
import { $SizedFluidIngredient, $FluidIngredient_ } from "@package/net/neoforged/neoforge/fluids/crafting";
import { $ChemicalStack } from "@package/mekanism/api/chemical";
import { $TickDuration_ } from "@package/dev/latvian/mods/kubejs/util";
import { $BlockState_ } from "@package/net/minecraft/world/level/block/state";
import { $RecipeRequirement } from "@package/fr/frinn/custommachinery/api/requirement";
import { $SizedIngredient_ } from "@package/net/neoforged/neoforge/common/crafting";
import { $TagKey_ } from "@package/net/minecraft/tags";
import { $Item_, $ItemStack_ } from "@package/net/minecraft/world/item";
import { $Fluid_ } from "@package/net/minecraft/world/level/material";
import { $EntityData } from "@package/com/buuz135/industrial/recipe/data";
import { $HeatCondition_, $ProcessingOutput } from "@package/com/simibubi/create/content/processing/recipe";
import { $ChemicalStackIngredient } from "@package/mekanism/api/recipes/ingredients";
import { $KubeRecipe } from "@package/dev/latvian/mods/kubejs/recipe";
import { $CustomMachineRecipeBuilderJS, $CustomCraftRecipeBuilderJS } from "@package/fr/frinn/custommachinery/common/integration/kubejs";
import { $ResourceKey_, $ResourceLocation_ } from "@package/net/minecraft/resources";
import { $MachineAppearance_ } from "@package/fr/frinn/custommachinery/common/machine";
import { $Block_ } from "@package/net/minecraft/world/level/block";
import { $LevelStem } from "@package/net/minecraft/world/level/dimension";
import { $StackWithChance_, $TagOutput, $IngredientWithSize, $ClocheRenderFunction } from "@package/blusunrize/immersiveengineering/api/crafting";
import { $LaserDrillRarity_ } from "@package/com/buuz135/industrial/recipe";

declare module "@side-only/server/events/recipes" {
    export class Mekanism$PigmentExtracting extends $KubeRecipe {
        output(output: $ChemicalStack): this;
        input(input: $SizedIngredient_): this;
    }
    export class Create$Cutting extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Mekanism$ChemicalConversion extends $KubeRecipe {
        output(output: $ChemicalStack): this;
        input(input: $SizedIngredient_): this;
    }
    export class Create$MechanicalCrafting extends $KubeRecipe {
        result(result: $ItemStack_): this;
        pattern(pattern: $List_<string>): this;
        key(key: $Map_<string, $Ingredient_>): this;
        kjsMirror(kjsMirror: boolean): this;
        kjsShrink(kjsShrink: boolean): this;
        category(category: $CraftingBookCategory_): this;
        showNotification(showNotification: boolean): this;
        acceptMirrored(acceptMirrored: boolean): this;
        buildingCategory(): this;
        equipmentCategory(): this;
        redstoneCategory(): this;
        noShrink(): this;
        noNotification(): this;
        noMirror(): this;
    }
    export class Create$Milling extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Enderio$Slicing extends $KubeRecipe {
        energy(energy: number): this;
    }
    export class Custommachinery$CustomMachine extends $CustomMachineRecipeBuilderJS {
        machine(machine: $ResourceLocation_): this;
        time(time: $TickDuration_): this;
        requirements(requirements: $List_<$RecipeRequirement<any, any>>): this;
        jei(jei: $List_<$RecipeRequirement<any, any>>): this;
        priority(priority: number): this;
        jeiPriority(jeiPriority: number): this;
        error(error: boolean): this;
        hidden(hidden: boolean): this;
        appearance(appearance: $MachineAppearance_): this;
        gui(gui: $List_<$IGuiElement>): this;
        cores(cores: $List_<number>): this;
        singleCore(singleCore: boolean): this;
        resetOnError(): this;
        singleCore(): this;
        hide(): this;
    }
    export class Immersiveengineering$CokeOven extends $KubeRecipe {
        result(result: $TagOutput): this;
        input(input: $IngredientWithSize): this;
        time(time: number): this;
        creosote(creosote: number): this;
    }
    export class Industrialforegoing$LaserDrillOre extends $KubeRecipe {
        output(output: $SizedIngredient_): this;
        catalyst(catalyst: $Ingredient_): this;
        rarity(rarity: $List_<$LaserDrillRarity_>): this;
        entityData(entityData: $EntityData): this;
    }
    export class Minecraft$Stonecutting extends $KubeRecipe {
        result(result: $ItemStack_): this;
        ingredient(ingredient: $Ingredient_): this;
    }
    export class Create$Crushing extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Create$Haunting extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Enderio$FireCrafting extends $FireCraftingKubeRecipe {
        blockAfterBurning(blockAfterBurning: $Block_): this;
        dimensions(dimensions: $List_<$ResourceKey_<$LevelStem>>): this;
    }
    export class Minecraft$CampfireCooking extends $KubeRecipe {
        result(result: $ItemStack_): this;
        ingredient(ingredient: $Ingredient_): this;
        xp(xp: number): this;
        time(time: $TickDuration_): this;
        category(category: $CookingBookCategory_): this;
    }
    export class Immersiveengineering$Crusher extends $KubeRecipe {
        result(result: $TagOutput): this;
        input(input: $Ingredient_): this;
        energy(energy: number): this;
        secondaries(secondaries: $List_<$StackWithChance_>): this;
    }
    export class Industrialforegoing$StoneworkGenerate extends $KubeRecipe {
        output(output: $ItemStack_): this;
        waterNeed(waterNeed: number): this;
        lavaNeed(lavaNeed: number): this;
        waterConsume(waterConsume: number): this;
        lavaConsume(lavaConsume: number): this;
    }
    export class Extendedcrafting$ShapelessTable extends $KubeRecipe {
        result(result: $ItemStack_): this;
        ingredients(ingredients: $List_<$Ingredient_>): this;
        category(category: $CraftingBookCategory_): this;
        buildingCategory(): this;
        equipmentCategory(): this;
        redstoneCategory(): this;
    }
    export class Enderio$SoulBinding extends $SoulBinderKubeRecipe {
        energy(energy: number): this;
        experience(experience: number): this;
        entityType(entityType: $ResourceLocation_): this;
        mobCategory(mobCategory: $MobCategory_): this;
        soulData(soulData: string): this;
    }
    export class Enderio$Tank extends $TankKubeRecipe {
    }
    export class Mekanism$Painting extends $KubeRecipe {
        output(output: $ItemStack_): this;
        itemInput(itemInput: $SizedIngredient_): this;
        chemicalInput(chemicalInput: $ChemicalStackIngredient): this;
        perTickUsage(perTickUsage: boolean): this;
    }
    export class Mekanism$Reaction extends $KubeRecipe {
        itemInput(itemInput: $SizedIngredient_): this;
        fluidInput(fluidInput: $SizedFluidIngredient): this;
        chemicalInput(chemicalInput: $ChemicalStackIngredient): this;
        duration(duration: $TickDuration_): this;
        itemOutput(itemOutput: $ItemStack_): this;
        chemicalOutput(chemicalOutput: $ChemicalStack): this;
        energyRequired(energyRequired: number): this;
    }
    export class Extendedcrafting$ShapedTable extends $KubeRecipe {
        result(result: $ItemStack_): this;
        pattern(pattern: $List_<string>): this;
        key(key: $Map_<string, $Ingredient_>): this;
        kjsMirror(kjsMirror: boolean): this;
        kjsShrink(kjsShrink: boolean): this;
        category(category: $CraftingBookCategory_): this;
        showNotification(showNotification: boolean): this;
        buildingCategory(): this;
        equipmentCategory(): this;
        redstoneCategory(): this;
        noShrink(): this;
        noNotification(): this;
        noMirror(): this;
    }
    export class Minecraft$CraftingShapeless extends $KubeRecipe {
        result(result: $ItemStack_): this;
        ingredients(ingredients: $List_<$Ingredient_>): this;
        category(category: $CraftingBookCategory_): this;
        buildingCategory(): this;
        equipmentCategory(): this;
        redstoneCategory(): this;
    }
    export class Create$ItemApplication extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        keepHeldItem(keepHeldItem: boolean): this;
        superheated(): this;
        heated(): this;
        keepHeldItem(): this;
    }
    export class Immersiveengineering$Squeezer extends $KubeRecipe {
        input(input: $IngredientWithSize): this;
        energy(energy: number): this;
        fluid(fluid: $FluidStack_): this;
        result(result: $TagOutput): this;
    }
    export class Create$Pressing extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Immersiveengineering$Alloy extends $KubeRecipe {
        result(result: $TagOutput): this;
        input0(input0: $IngredientWithSize): this;
        input1(input1: $IngredientWithSize): this;
        time(time: number): this;
    }
    export class Industrialforegoing$Crusher extends $KubeRecipe {
        input(input: $Ingredient_): this;
        output(output: $Ingredient_): this;
    }
    export class Mekanism$Crushing extends $KubeRecipe {
        output(output: $ItemStack_): this;
        input(input: $SizedIngredient_): this;
    }
    export class Minecraft$Smoking extends $KubeRecipe {
        result(result: $ItemStack_): this;
        ingredient(ingredient: $Ingredient_): this;
        xp(xp: number): this;
        time(time: $TickDuration_): this;
        category(category: $CookingBookCategory_): this;
    }
    export class Minecraft$SmithingTransform extends $KubeRecipe {
        result(result: $ItemStack_): this;
        template(template: $Ingredient_): this;
        base(base: $Ingredient_): this;
        addition(addition: $Ingredient_): this;
    }
    export class Enderio$Painting extends $KubeRecipe {
    }
    export class Immersiveengineering$Blueprint extends $KubeRecipe {
        category(category: string): this;
        result(result: $TagOutput): this;
        inputs(inputs: $List_<$IngredientWithSize>): this;
    }
    export class Mekanismtools$Paxel extends $KubeRecipe {
        result(result: $ItemStack_): this;
        pattern(pattern: $List_<string>): this;
        key(key: $Map_<string, $Ingredient_>): this;
        kjsMirror(kjsMirror: boolean): this;
        kjsShrink(kjsShrink: boolean): this;
        category(category: $CraftingBookCategory_): this;
        showNotification(showNotification: boolean): this;
        buildingCategory(): this;
        equipmentCategory(): this;
        redstoneCategory(): this;
        noShrink(): this;
        noNotification(): this;
        noMirror(): this;
    }
    export class Mekanism$PigmentMixing extends $KubeRecipe {
        output(output: $ChemicalStack): this;
        leftInput(leftInput: $ChemicalStackIngredient): this;
        rightInput(rightInput: $ChemicalStackIngredient): this;
    }
    export class Immersiveengineering$Refinery extends $KubeRecipe {
        result(result: $FluidStack_): this;
        energy(energy: number): this;
        input0(input0: $SizedFluidIngredient): this;
        catalyst(catalyst: $Ingredient_): this;
        input1(input1: $SizedFluidIngredient): this;
    }
    export class Immersiveengineering$BlastFurnaceFuel extends $KubeRecipe {
        input(input: $Ingredient_): this;
        time(time: number): this;
    }
    export class Minecraft$SmithingTrim extends $KubeRecipe {
        template(template: $Ingredient_): this;
        base(base: $Ingredient_): this;
        addition(addition: $Ingredient_): this;
    }
    export class Mekanism$ChemicalInfusing extends $KubeRecipe {
        output(output: $ChemicalStack): this;
        leftInput(leftInput: $ChemicalStackIngredient): this;
        rightInput(rightInput: $ChemicalStackIngredient): this;
    }
    export class Immersiveengineering$Sawmill extends $KubeRecipe {
        result(result: $TagOutput): this;
        input(input: $Ingredient_): this;
        energy(energy: number): this;
        stripped(stripped: $TagOutput): this;
        strippingSecondaries(strippingSecondaries: $List_<$TagOutput>): this;
        secondaryOutputs(secondaryOutputs: $List_<$TagOutput>): this;
    }
    export class Mekanism$Compressing extends $KubeRecipe {
        output(output: $ItemStack_): this;
        itemInput(itemInput: $SizedIngredient_): this;
        chemicalInput(chemicalInput: $ChemicalStackIngredient): this;
        perTickUsage(perTickUsage: boolean): this;
    }
    export class Mekanism$Evaporating extends $KubeRecipe {
        output(output: $FluidStack_): this;
        input(input: $SizedFluidIngredient): this;
    }
    export class Mekanism$Combining extends $KubeRecipe {
        output(output: $ItemStack_): this;
        mainInput(mainInput: $SizedIngredient_): this;
        extraInput(extraInput: $SizedIngredient_): this;
    }
    export class Minecraft$CraftingShaped extends $KubeRecipe {
        result(result: $ItemStack_): this;
        pattern(pattern: $List_<string>): this;
        key(key: $Map_<string, $Ingredient_>): this;
        kjsMirror(kjsMirror: boolean): this;
        kjsShrink(kjsShrink: boolean): this;
        category(category: $CraftingBookCategory_): this;
        showNotification(showNotification: boolean): this;
        buildingCategory(): this;
        equipmentCategory(): this;
        redstoneCategory(): this;
        noShrink(): this;
        noNotification(): this;
        noMirror(): this;
    }
    export class Mekanism$Activating extends $KubeRecipe {
        output(output: $ChemicalStack): this;
        input(input: $ChemicalStackIngredient): this;
    }
    export class Create$Deploying extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        keepHeldItem(keepHeldItem: boolean): this;
        superheated(): this;
        heated(): this;
        keepHeldItem(): this;
    }
    export class Create$Splashing extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class DocumentedRecipes {
        industrialforegoing: {
            laser_drill_ore(output: $SizedIngredient_, catalyst: $Ingredient_, rarity?: $List_<$LaserDrillRarity_>, entityData?: $EntityData): Industrialforegoing$LaserDrillOre;
            fluid_extractor(input: $Ingredient_, result: $BlockState_, breakChance: number, output: $FluidStack_, defaultRecipe?: boolean): Industrialforegoing$FluidExtractor;
            dissolution_chamber(input: $List_<$Ingredient_>, inputFluid: $SizedFluidIngredient, output: $ItemStack_, processingTime: number): Industrialforegoing$DissolutionChamber;
            crusher(input: $Ingredient_, output: $Ingredient_): Industrialforegoing$Crusher;
            stonework_generate(output: $ItemStack_, waterNeed: number, lavaNeed: number, waterConsume: number, lavaConsume: number): Industrialforegoing$StoneworkGenerate;
            laser_drill_fluid(output: $SizedFluidIngredient, catalyst: $Ingredient_, rarity?: $List_<$LaserDrillRarity_>, entityData?: $EntityData): Industrialforegoing$LaserDrillFluid;
        }
        minecraft: {
            smoking(result: $ItemStack_, ingredient: $Ingredient_, xp?: number, time?: $TickDuration_): Minecraft$Smoking;
            crafting_shaped(result: $ItemStack_, pattern: $List_<string>, key: $Map_<string, $Ingredient_>): Minecraft$CraftingShaped;
            smithing_transform(result: $ItemStack_, template: $Ingredient_, base: $Ingredient_, addition: $Ingredient_): Minecraft$SmithingTransform;
            crafting_shapeless(result: $ItemStack_, ingredients: $List_<$Ingredient_>): Minecraft$CraftingShapeless;
            smithing_trim(template: $Ingredient_, base: $Ingredient_, addition: $Ingredient_): Minecraft$SmithingTrim;
            campfire_cooking(result: $ItemStack_, ingredient: $Ingredient_, xp?: number, time?: $TickDuration_): Minecraft$CampfireCooking;
            smelting(result: $ItemStack_, ingredient: $Ingredient_, xp?: number, time?: $TickDuration_): Minecraft$Smelting;
            stonecutting(result: $ItemStack_, ingredient: $Ingredient_): Minecraft$Stonecutting;
            blasting(result: $ItemStack_, ingredient: $Ingredient_, xp?: number, time?: $TickDuration_): Minecraft$Blasting;
        }
        kubejs: {
            shaped(result: $ItemStack_, pattern: $List_<string>, key: $Map_<string, $Ingredient_>): Kubejs$Shaped;
            shapeless(result: $ItemStack_, ingredients: $List_<$Ingredient_>): Kubejs$Shapeless;
        }
        avaritia: {
            compressor(ingredients: $List_<$Ingredient_>, result: $ItemStack_, cost: number): Avaritia$Compressor;
            extreme_shapeless(ingredients: $List_<$Ingredient_>, result: $ItemStack_, singularities?: boolean): Avaritia$ExtremeShapeless;
            extreme_shaped(pattern: $List_<string>, key: $Map_<string, $Ingredient_>, result: $ItemStack_): Avaritia$ExtremeShaped;
        }
        immersiveengineering: {
            cloche(results: $List_<$StackWithChance_>, input: $Ingredient_, soil: $Ingredient_, time: number, fluid?: $FluidIngredient_, render?: $ClocheRenderFunction): Immersiveengineering$Cloche;
            blast_furnace(result: $TagOutput, input: $IngredientWithSize, time: number, slag?: $TagOutput): Immersiveengineering$BlastFurnace;
            alloy(result: $TagOutput, input0: $IngredientWithSize, input1: $IngredientWithSize, time?: number): Immersiveengineering$Alloy;
            arc_furnace(results: $List_<$TagOutput>, input: $IngredientWithSize, time: number, energy: number, additives?: $List_<$IngredientWithSize>, secondaries?: $List_<$StackWithChance_>, slag?: $TagOutput): Immersiveengineering$ArcFurnace;
            generator_fuel(burnTime: number, fluidTag?: $TagKey_<any>, fluidList?: $List_<$Fluid_>): Immersiveengineering$GeneratorFuel;
            sawmill(result: $TagOutput, input: $Ingredient_, energy: number, stripped?: $TagOutput, strippingSecondaries?: $List_<$TagOutput>, secondaryOutputs?: $List_<$TagOutput>): Immersiveengineering$Sawmill;
            blueprint(category: string, result: $TagOutput, inputs: $List_<$IngredientWithSize>): Immersiveengineering$Blueprint;
            fermenter(input: $IngredientWithSize, energy: number, fluid: $FluidStack_, result: $TagOutput): Immersiveengineering$Fermenter;
            fertilizer(input: $Ingredient_, growthModifier: number): Immersiveengineering$Fertilizer;
            bottling_machine(results: $List_<$TagOutput>, inputs: $List_<$IngredientWithSize>, fluid: $SizedFluidIngredient): Immersiveengineering$BottlingMachine;
            refinery(result: $FluidStack_, energy: number, input0: $SizedFluidIngredient, catalyst?: $Ingredient_, input1?: $SizedFluidIngredient): Immersiveengineering$Refinery;
            mineral_mix(ores: $List_<$StackWithChance_>, spoils: $List_<$StackWithChance_>, weight: number, biomePredicates: $Set_<$MineralMix$BiomeTagPredicate_>, failChance?: number, sampleBackground?: $Block_): Immersiveengineering$MineralMix;
            coke_oven(result: $TagOutput, input: $IngredientWithSize, time: number, creosote: number): Immersiveengineering$CokeOven;
            mixer(result: $FluidStack_, fluid: $SizedFluidIngredient, inputs: $List_<$IngredientWithSize>, energy: number): Immersiveengineering$Mixer;
            squeezer(input: $IngredientWithSize, energy: number, fluid: $FluidStack_, result: $TagOutput): Immersiveengineering$Squeezer;
            blast_furnace_fuel(input: $Ingredient_, time: number): Immersiveengineering$BlastFurnaceFuel;
            metal_press(result: $TagOutput, input: $IngredientWithSize, mold: $Item_, energy: number): Immersiveengineering$MetalPress;
            crusher(result: $TagOutput, input: $Ingredient_, energy?: number, secondaries?: $List_<$StackWithChance_>): Immersiveengineering$Crusher;
        }
        mekanismtools: {
            paxel(result: $ItemStack_, pattern: $List_<string>, key: $Map_<string, $Ingredient_>): Mekanismtools$Paxel;
        }
        custommachinery: {
            custom_craft(machine: $ResourceLocation_, output: $ItemStack_): Custommachinery$CustomCraft;
            custom_machine(machine: $ResourceLocation_, time: $TickDuration_, appearance?: $MachineAppearance_): Custommachinery$CustomMachine;
        }
        extendedcrafting: {
            shaped_table(result: $ItemStack_, pattern: $List_<string>, key: $Map_<string, $Ingredient_>): Extendedcrafting$ShapedTable;
            shapeless_table(result: $ItemStack_, ingredients: $List_<$Ingredient_>): Extendedcrafting$ShapelessTable;
        }
        enderio: {
            soul_binding(energy?: number, experience?: number): Enderio$SoulBinding;
            enchanting(costMultiplier?: number): Enderio$Enchanting;
            slicing(energy?: number): Enderio$Slicing;
            tank(): Enderio$Tank;
            fire_crafting(): Enderio$FireCrafting;
            alloy_smelting(energy?: number, experience?: number): Enderio$AlloySmelting;
            painting(): Enderio$Painting;
            vat_fermenting(ticks?: number): Enderio$VatFermenting;
            weather_change(): Enderio$WeatherChange;
            sag_milling(energy?: number, bonus?: $SagMillingRecipe$BonusType_): Enderio$SagMilling;
        }
        mekanism: {
            compressing(output: $ItemStack_, itemInput: $SizedIngredient_, chemicalInput: $ChemicalStackIngredient, perTickUsage?: boolean): Mekanism$Compressing;
            energy_conversion(input: $SizedIngredient_, output: number): Mekanism$EnergyConversion;
            pigment_mixing(output: $ChemicalStack, leftInput: $ChemicalStackIngredient, rightInput: $ChemicalStackIngredient): Mekanism$PigmentMixing;
            mek_data(result: $ItemStack_, pattern: $List_<string>, key: $Map_<string, $Ingredient_>): Mekanism$MekData;
            oxidizing(output: $ChemicalStack, input: $SizedIngredient_): Mekanism$Oxidizing;
            metallurgic_infusing(output: $ItemStack_, itemInput: $SizedIngredient_, chemicalInput: $ChemicalStackIngredient, perTickUsage?: boolean): Mekanism$MetallurgicInfusing;
            activating(output: $ChemicalStack, input: $ChemicalStackIngredient): Mekanism$Activating;
            combining(output: $ItemStack_, mainInput: $SizedIngredient_, extraInput: $SizedIngredient_): Mekanism$Combining;
            smelting(output: $ItemStack_, input: $SizedIngredient_): Mekanism$Smelting;
            crushing(output: $ItemStack_, input: $SizedIngredient_): Mekanism$Crushing;
            injecting(output: $ItemStack_, itemInput: $SizedIngredient_, chemicalInput: $ChemicalStackIngredient, perTickUsage?: boolean): Mekanism$Injecting;
            enriching(output: $ItemStack_, input: $SizedIngredient_): Mekanism$Enriching;
            sawing(input: $SizedIngredient_, mainOutput?: $ItemStack_, secondaryOutput?: $ItemStack_, secondaryChance?: number): Mekanism$Sawing;
            centrifuging(output: $ChemicalStack, input: $ChemicalStackIngredient): Mekanism$Centrifuging;
            pigment_extracting(output: $ChemicalStack, input: $SizedIngredient_): Mekanism$PigmentExtracting;
            reaction(itemInput: $SizedIngredient_, fluidInput: $SizedFluidIngredient, chemicalInput: $ChemicalStackIngredient, duration?: $TickDuration_, itemOutput?: $ItemStack_, chemicalOutput?: $ChemicalStack, energyRequired?: number): Mekanism$Reaction;
            chemical_conversion(output: $ChemicalStack, input: $SizedIngredient_): Mekanism$ChemicalConversion;
            dissolution(output: $ChemicalStack, itemInput: $SizedIngredient_, chemicalInput: $ChemicalStackIngredient, perTickUsage?: boolean): Mekanism$Dissolution;
            evaporating(output: $FluidStack_, input: $SizedFluidIngredient): Mekanism$Evaporating;
            crystallizing(output: $ItemStack_, input: $ChemicalStackIngredient): Mekanism$Crystallizing;
            washing(output: $ChemicalStack, fluidInput: $SizedFluidIngredient, chemicalInput: $ChemicalStackIngredient): Mekanism$Washing;
            chemical_infusing(output: $ChemicalStack, leftInput: $ChemicalStackIngredient, rightInput: $ChemicalStackIngredient): Mekanism$ChemicalInfusing;
            painting(output: $ItemStack_, itemInput: $SizedIngredient_, chemicalInput: $ChemicalStackIngredient, perTickUsage?: boolean): Mekanism$Painting;
            separating(leftChemicalOutput: $ChemicalStack, rightChemicalOutput: $ChemicalStack, input: $SizedFluidIngredient, energyMultiplier?: number): Mekanism$Separating;
            purifying(output: $ItemStack_, itemInput: $SizedIngredient_, chemicalInput: $ChemicalStackIngredient, perTickUsage?: boolean): Mekanism$Purifying;
            nucleosynthesizing(output: $ItemStack_, itemInput: $SizedIngredient_, chemicalInput: $ChemicalStackIngredient, duration: $TickDuration_, perTickUsage?: boolean): Mekanism$Nucleosynthesizing;
            rotary(chemicalOutput?: $ChemicalStack, fluidOutput?: $FluidStack_, chemicalInput?: $ChemicalStackIngredient, fluidInput?: $SizedFluidIngredient): Mekanism$Rotary;
        }
        create: {
            sequenced_assembly(results: $List_<$ProcessingOutput>, ingredient: $Ingredient_, sequence: $List_<$KubeRecipe>, transitionalItem?: $ProcessingOutput, loops?: number): Create$SequencedAssembly;
            mixing(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Mixing;
            item_application(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$ItemApplication;
            haunting(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Haunting;
            emptying(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Emptying;
            conversion(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Conversion;
            splashing(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Splashing;
            crushing(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Crushing;
            filling(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Filling;
            compacting(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Compacting;
            sandpaper_polishing(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$SandpaperPolishing;
            cutting(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Cutting;
            pressing(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Pressing;
            basin(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Basin;
            mechanical_crafting(result: $ItemStack_, pattern: $List_<string>, key: $Map_<string, $Ingredient_>, acceptMirrored?: boolean): Create$MechanicalCrafting;
            deploying(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Deploying;
            milling(results: $List_<$FluidStack_ | $ProcessingOutput>, ingredients: $List_<$SizedFluidIngredient | $Ingredient_>, processingTime?: $TickDuration_): Create$Milling;
        }
    }
    export class Enderio$SagMilling extends $KubeRecipe {
        energy(energy: number): this;
        bonus(bonus: $SagMillingRecipe$BonusType_): this;
    }
    export class Mekanism$Injecting extends $KubeRecipe {
        output(output: $ItemStack_): this;
        itemInput(itemInput: $SizedIngredient_): this;
        chemicalInput(chemicalInput: $ChemicalStackIngredient): this;
        perTickUsage(perTickUsage: boolean): this;
    }
    export class Create$Conversion extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Mekanism$Separating extends $KubeRecipe {
        leftChemicalOutput(leftChemicalOutput: $ChemicalStack): this;
        rightChemicalOutput(rightChemicalOutput: $ChemicalStack): this;
        input(input: $SizedFluidIngredient): this;
        energyMultiplier(energyMultiplier: number): this;
    }
    export class Immersiveengineering$BlastFurnace extends $KubeRecipe {
        result(result: $TagOutput): this;
        input(input: $IngredientWithSize): this;
        time(time: number): this;
        slag(slag: $TagOutput): this;
    }
    export class Mekanism$Centrifuging extends $KubeRecipe {
        output(output: $ChemicalStack): this;
        input(input: $ChemicalStackIngredient): this;
    }
    export class Mekanism$MekData extends $KubeRecipe {
        result(result: $ItemStack_): this;
        pattern(pattern: $List_<string>): this;
        key(key: $Map_<string, $Ingredient_>): this;
        kjsMirror(kjsMirror: boolean): this;
        kjsShrink(kjsShrink: boolean): this;
        category(category: $CraftingBookCategory_): this;
        showNotification(showNotification: boolean): this;
        buildingCategory(): this;
        equipmentCategory(): this;
        redstoneCategory(): this;
        noShrink(): this;
        noNotification(): this;
        noMirror(): this;
    }
    export class Mekanism$Washing extends $KubeRecipe {
        output(output: $ChemicalStack): this;
        fluidInput(fluidInput: $SizedFluidIngredient): this;
        chemicalInput(chemicalInput: $ChemicalStackIngredient): this;
    }
    export class Minecraft$Smelting extends $KubeRecipe {
        result(result: $ItemStack_): this;
        ingredient(ingredient: $Ingredient_): this;
        xp(xp: number): this;
        time(time: $TickDuration_): this;
        category(category: $CookingBookCategory_): this;
    }
    export class Enderio$Enchanting extends $KubeRecipe {
        costMultiplier(costMultiplier: number): this;
    }
    export class Mekanism$Nucleosynthesizing extends $KubeRecipe {
        output(output: $ItemStack_): this;
        itemInput(itemInput: $SizedIngredient_): this;
        chemicalInput(chemicalInput: $ChemicalStackIngredient): this;
        duration(duration: $TickDuration_): this;
        perTickUsage(perTickUsage: boolean): this;
    }
    export class Immersiveengineering$Fermenter extends $KubeRecipe {
        input(input: $IngredientWithSize): this;
        energy(energy: number): this;
        fluid(fluid: $FluidStack_): this;
        result(result: $TagOutput): this;
    }
    export class Kubejs$Shaped extends $KubeRecipe {
        result(result: $ItemStack_): this;
        pattern(pattern: $List_<string>): this;
        key(key: $Map_<string, $Ingredient_>): this;
        kjsMirror(kjsMirror: boolean): this;
        kjsShrink(kjsShrink: boolean): this;
        category(category: $CraftingBookCategory_): this;
        showNotification(showNotification: boolean): this;
        buildingCategory(): this;
        equipmentCategory(): this;
        redstoneCategory(): this;
        noShrink(): this;
        noNotification(): this;
        noMirror(): this;
    }
    export class Create$Mixing extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Immersiveengineering$GeneratorFuel extends $GeneratorFuelFactory {
        burnTime(burnTime: number): this;
        fluidTag(fluidTag: $TagKey_<any>): this;
        fluidList(fluidList: $List_<$Fluid_>): this;
    }
    export class Immersiveengineering$MineralMix extends $KubeRecipe {
        ores(ores: $List_<$StackWithChance_>): this;
        spoils(spoils: $List_<$StackWithChance_>): this;
        weight(weight: number): this;
        biomePredicates(biomePredicates: $Set_<$MineralMix$BiomeTagPredicate_>): this;
        failChance(failChance: number): this;
        sampleBackground(sampleBackground: $Block_): this;
    }
    export class Create$SandpaperPolishing extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Immersiveengineering$BottlingMachine extends $KubeRecipe {
        results(results: $List_<$TagOutput>): this;
        inputs(inputs: $List_<$IngredientWithSize>): this;
        fluid(fluid: $SizedFluidIngredient): this;
    }
    export class Industrialforegoing$DissolutionChamber extends $KubeRecipe {
        input(input: $List_<$Ingredient_>): this;
        inputFluid(inputFluid: $SizedFluidIngredient): this;
        output(output: $ItemStack_): this;
        processingTime(processingTime: number): this;
        outputFluid(outputFluid: $FluidStack_): this;
    }
    export class Avaritia$ExtremeShapeless extends $KubeRecipe {
        ingredients(ingredients: $List_<$Ingredient_>): this;
        result(result: $ItemStack_): this;
        singularities(singularities: boolean): this;
    }
    export class Create$Filling extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Mekanism$Enriching extends $KubeRecipe {
        output(output: $ItemStack_): this;
        input(input: $SizedIngredient_): this;
    }
    export class Immersiveengineering$ArcFurnace extends $KubeRecipe {
        results(results: $List_<$TagOutput>): this;
        input(input: $IngredientWithSize): this;
        time(time: number): this;
        energy(energy: number): this;
        additives(additives: $List_<$IngredientWithSize>): this;
        secondaries(secondaries: $List_<$StackWithChance_>): this;
        slag(slag: $TagOutput): this;
    }
    export class Mekanism$Sawing extends $KubeRecipe {
        input(input: $SizedIngredient_): this;
        mainOutput(mainOutput: $ItemStack_): this;
        secondaryOutput(secondaryOutput: $ItemStack_): this;
        secondaryChance(secondaryChance: number): this;
    }
    export class Mekanism$EnergyConversion extends $KubeRecipe {
        input(input: $SizedIngredient_): this;
        output(output: number): this;
    }
    export class Immersiveengineering$Cloche extends $ClocheRecipeFactory {
        results(results: $List_<$StackWithChance_>): this;
        input(input: $Ingredient_): this;
        soil(soil: $Ingredient_): this;
        time(time: number): this;
        fluid(fluid: $FluidIngredient_): this;
        render(render: $ClocheRenderFunction): this;
    }
    export class Mekanism$Purifying extends $KubeRecipe {
        output(output: $ItemStack_): this;
        itemInput(itemInput: $SizedIngredient_): this;
        chemicalInput(chemicalInput: $ChemicalStackIngredient): this;
        perTickUsage(perTickUsage: boolean): this;
    }
    export class Create$Emptying extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Create$Compacting extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
    export class Mekanism$Crystallizing extends $KubeRecipe {
        output(output: $ItemStack_): this;
        input(input: $ChemicalStackIngredient): this;
    }
    export class Avaritia$ExtremeShaped extends $KubeRecipe {
        pattern(pattern: $List_<string>): this;
        key(key: $Map_<string, $Ingredient_>): this;
        result(result: $ItemStack_): this;
    }
    export class Minecraft$Blasting extends $KubeRecipe {
        result(result: $ItemStack_): this;
        ingredient(ingredient: $Ingredient_): this;
        xp(xp: number): this;
        time(time: $TickDuration_): this;
        category(category: $CookingBookCategory_): this;
    }
    export class Enderio$VatFermenting extends $KubeRecipe {
        ticks(ticks: number): this;
    }
    export class Create$SequencedAssembly extends $KubeRecipe {
        results(results: $List_<$ProcessingOutput>): this;
        ingredient(ingredient: $Ingredient_): this;
        sequence(sequence: $List_<$KubeRecipe>): this;
        transitionalItem(transitionalItem: $ProcessingOutput): this;
        loops(loops: number): this;
    }
    export class Industrialforegoing$FluidExtractor extends $KubeRecipe {
        input(input: $Ingredient_): this;
        result(result: $BlockState_): this;
        breakChance(breakChance: number): this;
        output(output: $FluidStack_): this;
        defaultRecipe(defaultRecipe: boolean): this;
    }
    export class Kubejs$Shapeless extends $KubeRecipe {
        result(result: $ItemStack_): this;
        ingredients(ingredients: $List_<$Ingredient_>): this;
        category(category: $CraftingBookCategory_): this;
        buildingCategory(): this;
        equipmentCategory(): this;
        redstoneCategory(): this;
    }
    export class Custommachinery$CustomCraft extends $CustomCraftRecipeBuilderJS {
        machine(machine: $ResourceLocation_): this;
        output(output: $ItemStack_): this;
        requirements(requirements: $List_<$RecipeRequirement<any, any>>): this;
        jei(jei: $List_<$RecipeRequirement<any, any>>): this;
        priority(priority: number): this;
        jeiPriority(jeiPriority: number): this;
        hidden(hidden: boolean): this;
        transform(transform: string): this;
        hide(): this;
    }
    export class Mekanism$MetallurgicInfusing extends $KubeRecipe {
        output(output: $ItemStack_): this;
        itemInput(itemInput: $SizedIngredient_): this;
        chemicalInput(chemicalInput: $ChemicalStackIngredient): this;
        perTickUsage(perTickUsage: boolean): this;
    }
    export class Avaritia$Compressor extends $KubeRecipe {
        ingredients(ingredients: $List_<$Ingredient_>): this;
        result(result: $ItemStack_): this;
        cost(cost: number): this;
    }
    export class Enderio$AlloySmelting extends $AlloySmelterKubeRecipe {
        energy(energy: number): this;
        experience(experience: number): this;
    }
    export class Mekanism$Dissolution extends $KubeRecipe {
        output(output: $ChemicalStack): this;
        itemInput(itemInput: $SizedIngredient_): this;
        chemicalInput(chemicalInput: $ChemicalStackIngredient): this;
        perTickUsage(perTickUsage: boolean): this;
    }
    export class Industrialforegoing$LaserDrillFluid extends $KubeRecipe {
        output(output: $SizedFluidIngredient): this;
        catalyst(catalyst: $Ingredient_): this;
        rarity(rarity: $List_<$LaserDrillRarity_>): this;
        entityData(entityData: $EntityData): this;
    }
    export class Immersiveengineering$MetalPress extends $KubeRecipe {
        result(result: $TagOutput): this;
        input(input: $IngredientWithSize): this;
        mold(mold: $Item_): this;
        energy(energy: number): this;
    }
    export class Immersiveengineering$Fertilizer extends $KubeRecipe {
        input(input: $Ingredient_): this;
        growthModifier(growthModifier: number): this;
    }
    export class Mekanism$Oxidizing extends $KubeRecipe {
        output(output: $ChemicalStack): this;
        input(input: $SizedIngredient_): this;
    }
    export class Immersiveengineering$Mixer extends $KubeRecipe {
        result(result: $FluidStack_): this;
        fluid(fluid: $SizedFluidIngredient): this;
        inputs(inputs: $List_<$IngredientWithSize>): this;
        energy(energy: number): this;
    }
    export class Mekanism$Rotary extends $KubeRecipe {
        chemicalOutput(chemicalOutput: $ChemicalStack): this;
        fluidOutput(fluidOutput: $FluidStack_): this;
        chemicalInput(chemicalInput: $ChemicalStackIngredient): this;
        fluidInput(fluidInput: $SizedFluidIngredient): this;
    }
    export class Enderio$WeatherChange extends $KubeRecipe {
    }
    export class Mekanism$Smelting extends $KubeRecipe {
        output(output: $ItemStack_): this;
        input(input: $SizedIngredient_): this;
    }
    export class Create$Basin extends $KubeRecipe {
        results(results: $List_<$FluidStack_ | $ProcessingOutput>): this;
        ingredients(ingredients: $List_<$SizedFluidIngredient | $Ingredient_>): this;
        processingTime(processingTime: $TickDuration_): this;
        heatRequirement(heatRequirement: $HeatCondition_): this;
        superheated(): this;
        heated(): this;
    }
}
