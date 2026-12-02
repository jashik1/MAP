LootJS.modifiers(event => {
    event
        .addBlockModifier("minecraft:gravel")
        .removeLoot(Ingredient.all)
        .pool(pool => {
            pool.rolls([3, 8])
            pool.addEntry(
                LootEntry.of("minecraft:flint").withWeight(12))
            pool.addEntry(
                LootEntry.of("kubejs:pebble").withWeight(120))
            pool.addEntry(
                LootEntry.of("kubejs:andesite_pebble").withWeight(80))
            pool.addEntry(
                LootEntry.of("kubejs:granite_pebble").withWeight(40))
            pool.addEntry(
                LootEntry.of("kubejs:diorite_pebble").withWeight(40))
            pool.addEntry(
                LootEntry.of("kubejs:deepslate_pebble").withWeight(20))
            pool.addEntry(
                LootEntry.of("kubejs:calcite_pebble").withWeight(12))
            pool.addEntry(
                LootEntry.of("kubejs:rock").withWeight(60))
            pool.addEntry(
                LootEntry.of("kubejs:mossy_pebble").withWeight(12))
            pool.addEntry(
                LootEntry.of("minecraft:iron_nugget").withWeight(5))
        })
})
ServerEvents.recipes(event => {
    event.shapeless(
  Item.of('minecraft:gravel', 1),
  [
    'kubejs:pebble',
    'kubejs:rock',
    '#kubejs:igneous_pebbles',
    '#kubejs:igneous_pebbles'
  ])
})