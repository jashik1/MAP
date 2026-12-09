ServerEvents.recipes(event =>{
    event.shaped('create:mechanical_arm', [
      'ABA',
      'BCC',
      'DED'
    ], {
      A: 'create:andesite_alloy',
      B: 'kubejs:hardened_brass_sheet',
      C: 'create:cogwheel',
      D: 'create:precision_mechanism',
      E: 'create:brass_casing',
    }).id('create:crafting/kinetics/mechanical_arm')

    event.shapeless('create:gearshift', [
      'create:andesite_casing',
      'create:cogwheel',
      'create:shaft',
      'minecraft:redstone'
    ]).id('create:crafting/kinetics/gearshift')

    event.shapeless('create:encased_chain_drive', [
      'create:andesite_casing',
      'minecraft:chain',
      'create:shaft',
      'minecraft:chain',
      'create:cogwheel'
    ]).id('create:crafting/kinetics/encased_chain_drive')
    event.remove({id: 'create:crafting/kinetics/encased_chain_drive_from_zinc'})

    event.shaped('create:rotation_speed_controller', [
        ' D ',
        'BAB',
        'CAE'
    ], {
        A: 'create:brass_casing',
        B: 'create:precision_mechanism',
        C: 'create:gearshift',
        D: 'create:shaft',
        E: 'create:adjustable_chain_gearshift'
    }).id('create:crafting/kinetics/rotation_speed_controller')

    event.shaped('create:gantry_carriage', [
      ' A ',
      ' B ',
      'CDC'
    ], {
      A: 'minecraft:slime_ball',
      B: '#minecraft:wooden_slabs',
      C: 'create:andesite_casing',
      D: 'create:cogwheel'
    }).id('create:crafting/kinetics/gantry_carriage')

    event.shaped('create:windmill_bearing', [
      'ABA',
      ' C ',
      ' D '
    ], {
      A: 'minecraft:slime_ball',
      B: '#minecraft:wooden_slabs',
      C: '#c:stones',
      D: 'create:shaft'
    }).id('create:crafting/kinetics/windmill_bearing')

    event.shaped('create:mechanical_bearing', [
      'ABA',
      ' C ',
      ' D '
    ], {
      A: 'minecraft:slime_ball',
      B: 'immersiveengineering:slab_sheetmetal_steel',
      C: 'create:andesite_casing',
      D: 'create:shaft'
    }).id('create:crafting/kinetics/mechanical_bearing')
    
    event.shaped('create:clockwork_bearing', [
      'ABC',
      ' D ',
      ' E '
    ], {
      A: 'create:electron_tube',
      B: '#minecraft:wooden_slabs',
      C: 'minecraft:slime_ball',
      D: 'create:brass_casing',
      E: 'create:shaft'
    }).id('create:crafting/kinetics/clockwork_bearing')

    event.shaped('create:cart_assembler', [
      'ABA',
      'CDC',
      'DED'
    ], {
      A: 'kubejs:simple_redstone_alloy_ingot',
      B: 'minecraft:slime_ball',
      C: 'create:andesite_alloy',
      D: 'immersiveengineering:slab_sheetmetal_steel',
      E: '#minecraft:logs'
    }).id('create:crafting/kinetics/cart_assembler')

    event.recipes.create.crushing([
      Item.of('minecraft:gold_nugget', 9), 
      CreateItem.of('create:experience_nugget', 0.25), 
      CreateItem.of('minecraft:blackstone', 0.1)], 
      'minecraft:gilded_blackstone'
    ).id('create:crushing/gilded_blackstone')
})