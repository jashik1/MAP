ServerEvents.recipes(event => {
event.remove([{ output: 'minecraft:stone_pickaxe' } , { output: 'minecraft:iron_pickaxe' } , { output: 'minecraft:wooden_pickaxe' } , { output: 'minecraft:golden_pickaxe' } , { output: 'minecraft:diamond_pickaxe' } , { output: 'ae2:nether_quartz_pickaxe' } , { output: 'ae2:fluix_pickaxe' } , { output: 'ae2:certus_quartz_pickaxe' } , { output: 'immersiveengineering:pickaxe_steel'} , { output: 'mekanismtools:bronze_pickaxe'} , { output: 'mekanismtools:lapis_lazuli_pickaxe'} , { output: 'mekanismtools:osmium_pickaxe'} , { output: 'mekanismtools:refined_glowstone_pickaxe'} , { output: 'mekanismtools:refined_obsidian_pickaxe'} , { output: 'mekanismtools:steel_pickaxe'}])
event.remove([{ output: 'minecraft:stone_shovel' } , { output: 'minecraft:iron_shovel' } , { output: 'minecraft:wooden_shovel' } , { output: 'minecraft:golden_shovel' } , { output: 'minecraft:diamond_shovel' } , { output: 'ae2:nether_quartz_shovel' } , { output: 'ae2:fluix_shovel' } , { output: 'ae2:certus_quartz_shovel' } , { output: 'immersiveengineering:shovel_steel'} , { output: 'mekanismtools:bronze_shovel'} , { output: 'mekanismtools:lapis_lazuli_shovel'} , { output: 'mekanismtools:osmium_shovel'} , { output: 'mekanismtools:refined_glowstone_shovel'} , { output: 'mekanismtools:refined_obsidian_shovel'} , { output: 'mekanismtools:steel_shovel'}])
event.remove([{ output: 'minecraft:stone_axe' } , { output: 'minecraft:iron_axe' } , { output: 'minecraft:wooden_axe' } , { output: 'minecraft:golden_axe' } , { output: 'minecraft:diamond_axe' } , { output: 'ae2:nether_quartz_axe' } , { output: 'ae2:fluix_axe' } , { output: 'ae2:certus_quartz_axe' } , { output: 'immersiveengineering:axe_steel'} , { output: 'mekanismtools:bronze_axe'} , { output: 'mekanismtools:lapis_lazuli_axe'} , { output: 'mekanismtools:osmium_axe'} , { output: 'mekanismtools:refined_glowstone_axe'} , { output: 'mekanismtools:refined_obsidian_axe'} , { output: 'mekanismtools:steel_axe'}])
event.remove([{ output: 'minecraft:stone_sword' } , { output: 'minecraft:iron_sword' } , { output: 'minecraft:wooden_sword' } , { output: 'minecraft:golden_sword' } , { output: 'minecraft:diamond_sword' } , { output: 'ae2:nether_quartz_sword' } , { output: 'ae2:fluix_sword' } , { output: 'ae2:certus_quartz_sword' } , { output: 'immersiveengineering:sword_steel'} , { output: 'mekanismtools:bronze_sword'} , { output: 'mekanismtools:lapis_lazuli_sword'} , { output: 'mekanismtools:osmium_sword'} , { output: 'mekanismtools:refined_glowstone_sword'} , { output: 'mekanismtools:refined_obsidian_sword'} , { output: 'mekanismtools:steel_sword'}])
event.remove([{ output: 'minecraft:stone_hoe' } , { output: 'minecraft:iron_hoe' } , { output: 'minecraft:wooden_hoe' } , { output: 'minecraft:golden_hoe' } , { output: 'minecraft:diamond_hoe' } , { output: 'ae2:nether_quartz_hoe' } , { output: 'ae2:fluix_hoe' } , { output: 'ae2:certus_quartz_hoe' } , { output: 'immersiveengineering:hoe_steel'} , { output: 'mekanismtools:bronze_hoe'} , { output: 'mekanismtools:lapis_lazuli_hoe'} , { output: 'mekanismtools:osmium_hoe'} , { output: 'mekanismtools:refined_glowstone_hoe'} , { output: 'mekanismtools:refined_obsidian_hoe'} , { output: 'mekanismtools:steel_hoe'}])

    event.shaped(Item.of('minecraft:stick', 2), [
    'A',
    'A'
  ], {
    A: '#minecraft:planks'
  }).id('minecraft:stick')
  event.shaped(Item.of('minecraft:stick', 16), [
    'A',
    'A'
  ], {
    A: '#minecraft:logs'
  })
  event.shaped('minecraft:crafting_table', [
    'AAA',
    'AAA',
    'AAA'
  ], {
    A: '#minecraft:planks'
  }).id('minecraft:crafting_table')
    event.shaped('minecraft:furnace', [
      'BBB',
      'BAB',
      'BCB'
    ], {
      A: 'create:andesite_casing',
      B: 'minecraft:cobblestone',
      C: 'create:andesite_alloy'
    }).id('minecraft:furnace')
    event.shaped(Item.of('immersiveengineering:stick_treated', 2), [
      'A',
      'A'
    ], {
      A: '#immersiveengineering:treated_wood'
    }).id('immersiveengineering:crafting/stick_treated')
    /*
    event.shaped(Item.of('tconstruct:pattern', 1), [
    'AB',
    'BA'
  ], {
    A: '#minecraft:planks',
    B: '#forge:rods/wooden'
  }).id('tconstruct:tables/pattern')
  */
    event.shaped(Item.of('minecraft:chest', 1), [
    'AAA',
    'ABA',
    'AAA'
  ], {
    A: '#minecraft:planks',
    B: 'minecraft:iron_nugget'
  }).id('minecraft:chest')
    event.shaped(Item.of('minecraft:barrel', 1), [
    'ABA',
    'C C',
    'ABA'
  ], {
    A: '#minecraft:planks',
    B: '#minecraft:wooden_slabs',
    C: '#c:rods/iron'
  }).id('minecraft:barrel')
  event.remove({id: 'minecraft:piston'})
  event.shaped(Item.of('minecraft:piston'), [
    'ABA',
    'CDC',
    'EFE'
  ], {
    A: 'minecraft:iron_nugget',
    B: '#minecraft:planks',
    C: 'minecraft:cobblestone',
    D: 'minecraft:iron_ingot',
    E: 'minecraft:redstone',
    F: 'create:piston_extension_pole'
  })

  const iron_replace = ['minecart', 'hopper', 'cauldron', 'bucket']
  iron_replace.forEach(iron => {
    event.replaceInput({id: `minecraft:${iron}`}, 'minecraft:iron_ingot', '#c:plates/iron')
  })
  const sands = ['white', 'blue', 'pink', 'purple', 'black']
	sands.forEach(sand => {
    event.campfireCooking(`minecraft:${sand}_stained_glass`, `biomeswevegone:${sand}_sand`, 0.35, 600)
	})
  // event.campfireCooking('tconstruct:seared_brick', 'tconstruct:grout', 0.35, 600)
  event.campfireCooking('minecraft:glass', '#minecraft:smelts_to_glass', 0.35, 600)
})