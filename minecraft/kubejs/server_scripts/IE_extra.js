ServerEvents.recipes(event => {
    event.shapeless(Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="bannerpatterns"]'), [
        '#minecraft:banners',
        Ingredient.of('immersiveengineering:blueprint[immersiveengineering:blueprint="Empty"]')
    ]).id('immersiveengineering:crafting/blueprint_bannerpatterns')

    event.shaped(Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="components"]'), [
        'ABC',
        'DEF',
        ' G '
    ], {
        A: '#c:wires/aluminum',
        B: '#c:wires/copper',
        C: '#c:wires/electrum',
        D: 'minecraft:redstone',
        E: 'immersiveengineering:plate_duroplast',
        F: 'minecraft:quartz',
        G: Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="Empty"]')
    }).id('immersiveengineering:crafting/blueprint_components')

    event.shaped(Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="bullet"]'), [
        'BAB',
        ' C '
    ], {
        A: 'immersiveengineering:empty_casing',
        B: 'minecraft:gunpowder',
        C: Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="Empty"]')
    }).id('immersiveengineering:crafting/blueprint_bullets')

    event.shaped(Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="warning_sign"]'), [
        'ABA',
        ' C '
    ], {
        A: '#c:dyes/yellow',
        B: '#c:dyes/black',
        C: Item.of('immersiveengineering:blueprint[immersiveengineering:blueprint="Empty"]')
    }).id('immersiveengineering:crafting/blueprint_warning_sign')

    event.shaped(Item.of('immersiveengineering:treated_scaffold', 2), [
        'ABA',
        'BAB',
        'ABA'
    ], {
        A: '#c:rods/treated_wood',
        B: '#immersiveengineering:treated_wood'
    }).id('immersiveengineering:crafting/treated_scaffold')

    event.shaped(Item.of('immersiveengineering:alu_scaffolding_standard', 2), [
        'ABA',
        'BAB',
        'ABA'
    ], {
        A: '#c:rods/aluminum',
        B: '#c:ingots/aluminum'
    }).id('immersiveengineering:crafting/alu_scaffolding_standard')
})