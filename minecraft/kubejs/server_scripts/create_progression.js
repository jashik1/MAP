ServerEvents.recipes(event => {
  //event.recipes.tconstruct.casting_basin('create:andesite_alloy').fluid('tconstruct:molten_copper', 20).cast('#forge:andesite').cast_consumed(true).cooling_time(30)
  event.recipes.create.mixing('create:andesite_alloy', ['minecraft:andesite', Ingredient.of('#c:nuggets/copper', 2)])

  /*
  const transitionalItem = 'kubejs:unprocessed_hardened_brass_sheet'
  event.recipes.createSequencedAssembly(
      [
        'kubejs:hardened_brass_sheet'
      ],
        'create:brass_sheet', 
      [
        event.recipes.create.filling(transitionalItem, [transitionalItem, Fluid.of('tconstruct:molten_iron', 250)]),
        event.recipes.create.pressing(transitionalItem, transitionalItem),
        event.recipes.create.deploying(transitionalItem, [transitionalItem, 'minecraft:iron_nugget']),
        event.recipes.create.filling(transitionalItem, [transitionalItem, Fluid.of('tconstruct:molten_osmium', 250)]),
        event.recipes.create.pressing(transitionalItem, transitionalItem),
        event.recipes.create.deploying(transitionalItem, [transitionalItem, 'mekanism:nugget_osmium']),
      ]
    )
    .transitionalItem(transitionalItem)
    .loops(1)
*/

  const transitionalItem2 = 'create:incomplete_precision_mechanism'
  event.recipes.createSequencedAssembly(
      [
        'create:precision_mechanism'
      ],
        'create:brass_sheet', 
      [
        event.recipes.create.deploying(transitionalItem2, [transitionalItem2, 'create:cogwheel']),
        event.recipes.create.deploying(transitionalItem2, [transitionalItem2, 'create:large_cogwheel']),
        event.recipes.create.deploying(transitionalItem2, [transitionalItem2, 'create:andesite_alloy']),
        event.recipes.create.deploying(transitionalItem2, [transitionalItem2, 'minecraft:iron_nugget']),
        event.recipes.create.deploying(transitionalItem2, [transitionalItem2, 'minecraft:redstone']),
      ]
    )
    .transitionalItem(transitionalItem2)
    .loops(6)
    .id('create:sequenced_assembly/precision_mechanism')

    event.replaceInput({id: 'create:item_application/brass_casing_from_log'}, 'create:brass_ingot', 'kubejs:hardened_brass_sheet')
    event.replaceInput({id: 'create:item_application/brass_casing_from_log'}, '#c:stripped_logs', 'create:andesite_casing')
    event.remove({id: 'create:item_application/brass_casing_from_wood'})
    event.replaceInput({id: 'create:item_application/copper_casing_from_log'}, '#c:stripped_logs', 'create:andesite_casing')
    event.remove({id: 'create:item_application/copper_casing_from_wood'})

    event.recipes.create.crushing([CreateItem.of('minecraft:quartz', 0.9)], Ingredient.of('#create:stone_types/diorite')).id('create:crushing/diorite_recycling')
    event.recipes.create.milling([CreateItem.of('minecraft:quartz', 0.6)], Ingredient.of('#create:stone_types/diorite')).id('create:crushing/diorite')

    event.shaped(Item.of('create:mechanical_press', 1), [
      ' B ',
      'EAE',
      'DCD'
    ], {
      A: 'create:andesite_casing',
      B: 'create:shaft',
      C: 'minecraft:iron_block',
      D: '#c:plates/iron',
      E: 'create:cogwheel'
    }).id('create:crafting/kinetics/mechanical_press')

    event.shaped(Item.of('create:encased_fan', 1), [
      ' B ',
      ' A ',
      'DCD'
    ], {
      A: 'create:gearbox',
      B: 'create:shaft',
      C: 'create:propeller',
      D: 'minecraft:iron_bars'
    }).id('create:crafting/kinetics/encased_fan')

    event.shaped(Item.of('create:mechanical_mixer', 1), [
      ' B ',
      'DAD',
      ' C '
    ], {
      A: 'create:gearbox',
      B: 'create:cogwheel',
      C: 'create:whisk',
      D: 'create:piston_extension_pole'
    }).id('create:crafting/kinetics/mechanical_mixer')
    event.shaped(Item.of('create:spout', 1), [
      ' A ',
      'DBD',
      ' C '
    ], {
      A: 'create:electron_tube',
      B: 'create:fluid_tank',
      C: 'kubejs:nozzle',
      D: 'create:andesite_alloy'
    }).id('create:crafting/kinetics/spout')
    event.shaped(Item.of('kubejs:nozzle', 1), [
      'ABA',
      ' A '
    ], {
      A: '#c:plates/copper',
      B: 'minecraft:dried_kelp'
    })

    event.shaped(Item.of('create:fluid_tank', 1), [
      'ABA',
      'BCB',
      'ABA'
    ], {
      A: '#c:plates/copper',
      B: '#c:glass_blocks',
      C: 'minecraft:barrel'
    }).id('create:crafting/kinetics/fluid_tank')

    event.shaped(Item.of('create:millstone', 1), [
      'A',
      'B',
      'C'
    ], {
      A: 'create:andesite_casing',
      B: 'kubejs:millstone_gear',
      C: '#c:stones'
    }).id('create:crafting/kinetics/millstone')

    event.shaped(Item.of('kubejs:millstone_gear', 1), [
      'BBB',
      'BAB',
      'BBB'
    ], {
      A: 'create:shaft',
      B: '#c:stones'
    })

    event.shaped(Item.of('create:deployer', 1), [
      'ABC',
      'DED',
      ' F '
    ], {
      A: 'create:piston_extension_pole',
      B: 'create:electron_tube',
      C: 'create:shaft',
      D: 'create:cogwheel',
      E: 'create:andesite_casing',
      F: 'create:brass_hand'
    }).id('create:crafting/kinetics/deployer')

    event.shaped(Item.of('create:mechanical_crafter', 1), [
      ' A ',
      'BCD',
      ' E '
    ], {
      A: 'create:electron_tube',
      B: 'create:cogwheel',
      C: 'create:brass_casing',
      D: 'create:belt_connector',
      E: 'minecraft:crafting_table'
    }).id('create:crafting/kinetics/mechanical_crafter')

    event.recipes.create.mechanical_crafting('create:crushing_wheel', [
    '  BBB  ',
    ' BDDDB ',
    'BDBDBDB',
    'BDDADDB',
    'BDBDBDB',
    ' BDDDB ',
    '  BBB  '
  ], {
    A: 'create:shaft',
    B: 'create:andesite_alloy',
    D: '#minecraft:planks'
  }).id('create:mechanical_crafting/crushing_wheel')

  event.recipes.create.mechanical_crafting('createaddition:alternator', [
    '  A  ',
    ' BCB ',
    'BCDCB',
    ' EFE '
  ], {
    A: 'create:shaft',
    B: 'kubejs:hardened_brass_sheet',
    C: 'createaddition:copper_spool',
    D: '#c:rods/iron',
    E: '#c:plates/iron',
    F: 'createaddition:capacitor'
  }).id('createaddition:mechanical_crafting/alternator')

  event.replaceInput({id: 'createaddition:crafting/spool'}, '#c:nuggets/iron', '#c:rods/iron')

  event.shaped(Item.of('create:mechanical_saw', 1), [
    'ABA',
    'DCD'
  ], {
    A: '#c:plates/iron',
    B: 'immersiveengineering:sawblade',
    C: 'create:brass_casing',
    D: 'create:shaft'
  }).id('create:crafting/kinetics/mechanical_saw')

  event.shaped(Item.of('immersiveengineering:drillhead_steel'), [
    ' AB',
    'ABA',
    'CA '
  ], {
    A: '#c:plates/steel',
    B: '#c:ingots/steel',
    C: '#c:storage_blocks/steel'
  }).id('immersiveengineering:crafting/drillhead_steel')

  event.shaped(Item.of('create:mechanical_drill', 1), [
    'ABA',
    'ACA',
    ' D '
  ], {
    A: '#c:plates/iron',
    B: 'immersiveengineering:drillhead_steel',
    C: 'create:brass_casing',
    D: 'create:shaft'
  }).id('create:crafting/kinetics/mechanical_drill')

  event.shaped('create:item_vault', [
    'ABA',
    'BCB',
    'ABA'
  ], {
    A: '#c:dyes/blue',
    B: '#c:plates/iron',
    C: 'minecraft:barrel'
  }).id('create:crafting/kinetics/item_vault')

  event.shaped('create:turntable', [
    'A',
    'B',
    'C'
  ], {
    A: 'create:andesite_alloy',
    B: '#minecraft:wooden_slabs',
    C: 'create:shaft'
  }).id('create:crafting/kinetics/turntable')
})