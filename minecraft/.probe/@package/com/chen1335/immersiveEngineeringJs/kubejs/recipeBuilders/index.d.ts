import { $ItemLike_ } from "@package/net/minecraft/world/level";
import { $TagKey_ } from "@package/net/minecraft/tags";
import { $RecipesKubeEvent } from "@package/dev/latvian/mods/kubejs/recipe";
import { $Item } from "@package/net/minecraft/world/item";
import { $Fluid_, $Fluid } from "@package/net/minecraft/world/level/material";
import { $Biome } from "@package/net/minecraft/world/level/biome";
import { $ICondition } from "@package/net/neoforged/neoforge/common/conditions";
import { $Block_ } from "@package/net/minecraft/world/level/block";
import { $List_ } from "@package/java/util";

declare module "@package/com/chen1335/immersiveEngineeringJs/kubejs/recipeBuilders" {
    export class $GeneratorFuelHelper {
        static create(recipesKubeEvent: $RecipesKubeEvent): $GeneratorFuelHelper;
        addFluids(fluids: $List_<$Fluid_>, burnTime: number): $GeneratorFuelHelper;
        addTag(tagKey: $TagKey_<$Fluid>, burnTime: number): $GeneratorFuelHelper;
        constructor(recipesKubeEvent: $RecipesKubeEvent);
    }
    export class $MineralMixBuilder {
        dimensionOverworld(): $MineralMixBuilder;
        addNetherSpoils(): $MineralMixBuilder;
        addSeabedSpoils(): $MineralMixBuilder;
        dimensionNether(): $MineralMixBuilder;
        addOverworldSpoils(): $MineralMixBuilder;
        addSoilSpoils(): $MineralMixBuilder;
        static builder(): $MineralMixBuilder;
        build(recipesKubeEvent: $RecipesKubeEvent, name: string): void;
        weight(weight: number): $MineralMixBuilder;
        background(background: $Block_): $MineralMixBuilder;
        spoil(output: $ItemLike_, weight: number): $MineralMixBuilder;
        ore(output: $TagKey_<$Item>, weight: number, ...conditions: $ICondition[]): $MineralMixBuilder;
        ore(output: $ItemLike_, weight: number): $MineralMixBuilder;
        failChance(failChance: number): $MineralMixBuilder;
        biomeCondition(...tags: $TagKey_<$Biome>[]): $MineralMixBuilder;
        constructor();
    }
}
