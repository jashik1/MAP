LootJS.modifiers(event => {
    const pebbleMap = {
        "minecraft:stone": "kubejs:pebble",
        "minecraft:cobblestone": "kubejs:pebble",
        "minecraft:mossy_cobblestone": "kubejs:mossy_pebble",
        "minecraft:deepslate": "kubejs:deepslate_pebble",
        "minecraft:cobbled_deepslate": "kubejs:deepslate_pebble",
        "minecraft:granite": "kubejs:granite_pebble",
        "minecraft:diorite": "kubejs:diorite_pebble",
        "minecraft:andesite": "kubejs:andesite_pebble",
        "minecraft:calcite": "kubejs:calcite_pebble",
        "minecraft:blackstone": "kubejs:blackstone_pebble",
        "biomeswevegone:rocky_stone": "kubejs:rock"
    }

    event
        .addBlockModifier("#kubejs:pebble_stone")
        .matchTool(ItemFilter.tag("#kubejs:wooden_pickaxes"))
        .modifyLoot(ItemFilter.BLOCK_ITEM, item => {
            const stoneId = item.getId()
            const pebbleId = pebbleMap[stoneId]

            if (!pebbleId) return item

            return Item.of(pebbleId, 1)
        })
        .removeLoot("#kubejs:pebble_stone")
})