ServerEvents.recipes(event =>{
    event.custom({
    type: "immersiveengineering:arc_furnace",
    additives: [{
        basePredicate: {
        item: 'immersiveengineering:steel_scaffolding_standard'
        },
        count: 2
        }, {
        basePredicate: {
        tag: 'immersiveengineering:treated_wood'
        },
        count: 4
        }, {
        basePredicate: {
        item: 'immersiveengineering:plate_duroplast'
        },
        count: 1
        }, {
        basePredicate: {
        tag: 'c:ingots/electrum'
        },
        count: 4
        }],
    energy: 409600,
    input: {
        item: 'create:brass_casing'
    },
    results: [{
        item: 'industrialforegoing:machine_frame_pity'
        }],
    time: 400
    }).id('industrialforegoing:machine_frame_pity')

    event.shaped('industrialforegoing:fluid_extractor', [
        'ABA',
        'CDC',
        'AEA'
    ], {
        A: '#c:ingots/steel',
        B: 'create:fluid_tank',
        C: '#c:plates/iron',
        D: 'industrialforegoing:machine_frame_pity',
        E: 'minecraft:piston'
    }).id('industrialforegoing:fluid_extractor')

    //event.replaceInput('industrialforegoing:common_black_hole_tank', '#c:gears/iron', 'create:fluid_tank')
    //event.replaceInput('industrialforegoing:common_black_hole_tank', '#c:ingots/iron', '#c:ingots/steel')
    event.replaceInput('industrialforegoing:pitiful_generator', 'minecraft:furnace', 'minecraft:blast_furnace')
    event.replaceInput('industrialforegoing:pitiful_generator', '#c:ingots/gold', '#c:gears/iron')

    event.replaceInput('industrialforegoing:latex_processing_unit', '#c:ingots/iron', '#c:ingots/steel')
    event.replaceInput('industrialforegoing:latex_processing_unit', 'minecraft:redstone_block', 'kubejs:simple_redstone_alloy_block')

    event.replaceInput('industrialforegoing:dissolution_chamber', '#c:gears/diamond', '#c:sheetmetals/steel')
    event.replaceInput('industrialforegoing:dissolution_chamber', '#c:ingots/gold', '#c:gears/diamond')
    event.replaceInput('industrialforegoing:dissolution_chamber', 'minecraft:bucket', 'mekanism:ultimate_control_circuit')
    event.replaceInput('industrialforegoing:dissolution_chamber', '#c:chests/wooden', 'immersiveengineering:heavy_engineering')

    event.shaped('mekanism:steel_casing', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: '#c:ingots/steel',
        B: '#c:ingots/osmium',
        C: '#c:plastics',
        D: '#industrialforegoing:machine_frame/pity'
    }).id('mekanism:steel_casing')

    /*
    event.shaped('industrialforegoing:mob_imprisonment_tool', [
        ''
    ], {

    }).id('industrialforegoing:mob_imprisonment_tool')
    */
})