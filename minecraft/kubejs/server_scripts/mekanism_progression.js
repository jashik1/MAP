ServerEvents.recipes(event => {
    event.shaped('mekanism:metallurgic_infuser', [
        'ABA',
        'ECF',
        'EDG'
    ], {
        A: '#c:plastics',
        B: '#c:storage_blocks/osmium',
        C: 'mekanism:steel_casing',
        D: 'industrialforegoing:resourceful_furnace',
        E: '#c:sheetmetals/steel',
        F: 'kubejs:simple_redstone_alloy_ingot',
        G: 'extendedcrafting:black_iron_slate'
    }).id('mekanism:metallurgic_infuser')

    event.shaped('mekanism:basic_fluid_tank', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: '#c:circuits/basic',
        B: '#c:ingots/steel',
        C: 'create:fluid_tank'
    }).id('mekanism:fluid_tank/basic')

    event.shaped('mekanism:basic_chemical_tank', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: '#c:circuits/basic',
        B: '#c:ingots/osmium',
        C: 'mekanism:basic_fluid_tank'
    }).id('mekanism:chemical_tank/basic')

    event.shaped('immersiveengineering:survey_tools', [
        'ABC',
        'DED'
    ], {
        A: 'minecraft:writable_book',
        B: 'minecraft:glass_bottle',
        C: 'immersiveengineering:hammer',
        D: 'mekanism:hdpe_sheet',
        E: 'immersiveengineering:hemp_fabric'
    }).id('immersiveengineering:crafting/survey_tools')

    event.shaped('immersiveengineering:sample_drill', [
        'ABA',
        'ABA',
        'CDC'
    ], {
        A: 'immersiveengineering:steel_scaffolding_standard',
        B: 'mekanism:hdpe_stick',
        C: 'immersiveengineering:light_engineering',
        D: 'immersiveengineering:steel_fence'
    }).id('immersiveengineering:crafting/sample_drill')
})