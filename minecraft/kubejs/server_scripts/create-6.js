ServerEvents.recipes(event => {
    /*
    event.shaped('kubejs:storage_casing', [

    ], {
        
    })
    */

    event.shaped('create:chain_conveyor', [
        ' A ',
        'BCB',
        ' D '
    ], {
        A: 'create:brass_casing',
        B: 'create:andesite_casing',
        C: 'create:large_cogwheel',
        D: 'kubejs:storage_casing'
    }).id('create:crafting/kinetics/chain_conveyor')

    event.shaped('create:packager', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: '#c:ingots/steel',
        B: 'minecraft:piston',
        C: 'create:andesite_alloy',
        D: '#c:storage_blocks/cardboard',
        E: 'kubejs:simple_redstone_alloy_ingot',
        F: 'kubejs:storage_casing'
    }).id('create:crafting/logistics/packager')

    event.shaped('create:package_frogport', [
        'A',
        'B',
        'C'
    ], {
        // doesn't work yet
        A: Item.of('industrialforegoing:mob_imprisonment_tool', {'industrialforegoing:mob_imprisonment': {
            entity: 'minecraft:frog',
            Health: 10.0
            }}),
        B: 'create:item_vault',
        C: 'kubejs:storage_casing'
    }).replaceIngredient('industrialforegoing:mob_imprisonment_tool', 'industrialforegoing:mob_imprisonment_tool').id('create:crafting/logistics/package_frogport')
})