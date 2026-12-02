LootJS.modifiers(event => {
    event
        .addBlockModifier("#minecraft:logs")
        .matchTool(ItemFilter.not(ItemFilter.tag('#minecraft:axes')))
        .modifyLoot(ItemFilter.BLOCK_ITEM, item => {
            let logId = item.getId()
            let plankId
            if (logId.includes("palo_verde")) {
                plankId = "minecraft:birch_planks"
            } else {
                plankId = logId
                    .replace("stripped_", "")
                    .replace("_log", "_planks")
                    .replace("_wood", "_planks")
                    .replace("_stem", "_planks")
                    .replace("_hyphae", "_planks")
                    .replace("_pedu", "_planks")
            }
                    return Item.of(plankId, 1)
        })
        .removeLoot('#minecraft:logs')
})