ServerEvents.recipes(event => {
    event.shaped(Item.of('immersiveengineering:cokebrick', 1), [
        'BCB',
        'CAC',
        'BCB'
    ], {
        A: 'kubejs:hardened_brass_sheet',
        B: 'minecraft:clay_ball',
        C: 'minecraft:bricks'
    }).id('immersiveengineering:crafting/cokebrick')

    event.shaped(Item.of('immersiveengineering:blastbrick', 2), [
        'BCB',
        'CAC',
        'BCB'
    ], {
        A: 'immersiveengineering:cokebrick',
        B: 'immersiveengineering:coke',
        C: 'kubejs:hardened_brass_sheet'
    }).id('immersiveengineering:crafting/blastbrick')

    event.shaped(Item.of('immersiveengineering:alloybrick', 2), [
        ' B ',
        'CAC',
        ' B '
    ], {
        A: 'minecraft:clay',
        B: 'minecraft:bricks',
        C: '#c:sandstone/blocks'
    }).id('immersiveengineering:crafting/alloybrick')
        event.shaped(Item.of('immersiveengineering:alloybrick', 2), [
        ' C ',
        'BAB',
        ' C '
    ], {
        A: 'minecraft:clay',
        B: 'minecraft:bricks',
        C: '#c:sandstone/blocks'
    }).id('immersiveengineering:crafting/alloybrick_reverse')
    event.remove({id: 'createaddition:compat/immersiveengineering/item_application/kiln_brick'})

    event.replaceInput({id: 'minecraft:flint_and_steel'}, 'minecraft:iron_ingot', '#c:ingots/steel')
    
    event.shaped(Item.of('immersiveengineering:steel_scaffolding_standard', 2), [
        'ABA',
        'BAB',
        'ABA'
    ], {
        A: '#c:rods/steel',
        B: '#c:ingots/steel'
    }).id('immersiveengineering:crafting/steel_scaffolding_standard')

    event.shaped(Item.of('immersiveengineering:craftingtable', 1), [
        'AAA',
        'BCB',
        'BDB'
    ], {
        A: '#immersiveengineering:treated_wood_slab',
        B: '#c:rods/treated_wood',
        C: 'minecraft:crafting_table',
        D: 'minecraft:chest'
    }).id('immersiveengineering:crafting/craftingtable')

    event.shaped(Item.of('immersiveengineering:rs_engineering', 2), [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: '#c:sheetmetals/iron',
        B: 'kubejs:simple_redstone_alloy_ingot',
        C: 'minecraft:copper_ingot'
    }).id('immersiveengineering:crafting/rs_engineering')

    event.shaped(Item.of('immersiveengineering:light_engineering', 2), [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: '#c:sheetmetals/iron',
        B: 'immersiveengineering:component_iron',
        C: 'minecraft:copper_ingot'
    }).id('immersiveengineering:crafting/light_engineering')

    event.shaped(Item.of('immersiveengineering:heavy_engineering', 2), [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: '#c:sheetmetals/steel',
        B: 'immersiveengineering:component_steel',
        C: '#c:ingots/electrum'
    }).id('immersiveengineering:crafting/heavy_engineering')

    event.shaped(Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="Empty"]'), [
        'CCC',
        'BBB',
        'DAD'
    ], {
        A: 'minecraft:blue_dye',
        B: 'minecraft:paper',
        C: '#c:dusts/iron',
        D: 'minecraft:lapis_lazuli'
    })

    event.shaped(Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="molds"]'), [
        'AAA',
        'ABA',
        'AAA'
    ], {
        A: '#c:plates/steel',
        B: Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="Empty"]')
    }).id('immersiveengineering:crafting/blueprint_molds')

    event.shaped(Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="Mechanical Components"]'), [
        ' A ',
        'BCB',
        ' A '
    ], {
        A: 'immersiveengineering:component_iron',
        B: 'immersiveengineering:component_steel',
        C: Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="Empty"]')
    }).id('immersiveengineering:crafting/blueprint_mechanical_components')

    //event.recipes.immersiveengineering.blueprint('immersiveengineering:component_iron', ['2x #forge:plates/iron', 'minecraft:copper_ingot'], 'Mechanical Components').id('immersiveengineering:blueprint/component_iron')
    //event.recipes.immersiveengineering.blueprint('immersiveengineering:component_steel', ['2x #forge:plates/steel', 'minecraft:copper_ingot'], 'Mechanical Components').id('immersiveengineering:blueprint/component_steel')
    
    event.custom({
        type: "immersiveengineering:blueprint",
        category: "Mechanical Components",
        inputs: [
            {
            basePredicate: {
                tag: "c:plates/iron"
            },
            count: 2
            },
            {
            tag: "c:ingots/copper"
            }
        ],
        result: {
            id: "immersiveengineering:component_iron"
        }
    }).id('immersiveengineering:blueprint/component_iron')

    event.custom({
        type: "immersiveengineering:blueprint",
        category: "Mechanical Components",
        inputs: [
            {
            basePredicate: {
                tag: "c:plates/steel"
            },
            count: 2
            },
            {
            tag: "c:ingots/copper"
            }
        ],
        result: {
            id: "immersiveengineering:component_steel"
        }
    }).id('immersiveengineering:blueprint/component_steel')

    /*
    event.shaped(Item.of('immersiveengineering:blueprint', '{blueprint:"electrode"}'), [
        'ABA',
        'DCD',
        'ABA'
    ], {
        A: 'immersiveengineering:mold_rod',
        B: 'immersiveengineering:ingot_hop_graphite',
        C: Item.of('immersiveengineering:blueprint', '{blueprint:"Empty"}').weakNBT(),
        D: Item.of('immersiveengineering:graphite_electrode', '{graphDmg:0}').weakNBT()
    }).id('immersiveengineering:blueprint/electrodes')
    */

    event.shaped(Item.of('immersiveengineering:fluid_pipe', 3), [
        'AAA',
        'B B',
        'AAA'
    ], {
        A: '#c:plates/iron',
        B: 'minecraft:bucket'
    }).id('immersiveengineering:crafting/fluid_pipe')

    event.shaped(Item.of('create:fluid_pipe'), [
        'ABA'
    ], {
        A: '#c:plates/copper',
        B: 'immersiveengineering:fluid_pipe'
    }).id('create:crafting/kinetics/fluid_pipe')
    event.shaped(Item.of('create:fluid_pipe'), [
        'A',
        'B',
        'A'
    ], {
        A: '#c:plates/copper',
        B: 'immersiveengineering:fluid_pipe'
    }).id('create:crafting/kinetics/fluid_pipe_vertical')

    event.shaped(Item.of('immersiveengineering:wooden_barrel'), [
        'ABA',
        'C C',
        'ABA'
    ], {
        A: '#immersiveengineering:treated_wood',
        B: '#immersiveengineering:treated_wood_slab',
        C: '#c:rods/iron'
    }).id('immersiveengineering:crafting/wooden_barrel')

    event.remove({id: 'createaddition:compat/immersiveengineering/item_application/reinforced_blast_brick'})
    event.shaped('immersiveengineering:blastbrick_reinforced', [
        'ABA',
        'CDC',
        'ABA'
    ], {
        A: '#c:plates/steel',
        B: 'minecraft:blaze_powder',
        C: 'minecraft:red_nether_bricks',
        D: 'immersiveengineering:blastbrick'
    }).id('immersiveengineering:crafting/blastbrick_reinforced')

    event.custom({
        type: 'immersiveengineering:turn_and_copy',
        category: 'misc',
        key: {
            a: {
                tag: 'c:sheetmetals/steel'
            },
            b: {
            type: 'immersiveengineering:fluid_stack',
            amount: 1000,
            tag: 'minecraft:water'
            },
            c: {
            tag: 'c:plates/constantan'
            }
        },
        pattern: [
            'aca',
            'cbc',
            'aca'
        ],
        quarter_turn: true,
        result: {
            count: 2,
            id: 'immersiveengineering:radiator'
        }
    }).id('immersiveengineering:crafting/radiator')

    event.smelting(Ingredient.of('#c:ingots/hop_graphite').first, Ingredient.of('#c:dusts/hop_graphite')).id('immersiveengineering:smelting/ingot_hop_graphite')
    event.recipes.mekanism.crushing(Ingredient.of('#c:dusts/hop_graphite').first, Ingredient.of('#c:ingots/hop_graphite'))
    event.recipes.enderio.sag_milling(Ingredient.of('#c:dusts/hop_graphite').first, Ingredient.of('#c:ingots/hop_graphite')).energy(2400).bonus(SagMillBonus.NONE)
    
})