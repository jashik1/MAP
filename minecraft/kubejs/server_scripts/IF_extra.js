ServerEvents.recipes(event => {
    event.shaped('industrialforegoing:fluid_collector', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'industrialforegoing:plastic',
        B: 'kubejs:simple_redstone_alloy_ingot',
        C: 'minecraft:bucket',
        D: '#industrialforegoing:machine_frame/pity',
        E: '#c:gears/iron',
        F: 'minecraft:dispenser'
    }).id('industrialforegoing:fluid_collector')

    event.shaped('industrialforegoing:fluid_placer', [
        'ABA',
        'CDC',
        'EFE'
    ], {
        A: 'industrialforegoing:plastic',
        B: 'kubejs:simple_redstone_alloy_ingot',
        C: 'minecraft:water_bucket',
        D: '#industrialforegoing:machine_frame/pity',
        E: '#c:gears/iron',
        F: 'minecraft:dispenser'
    }).id('industrialforegoing:fluid_placer')

    event.replaceInput('industrialforegoing:water_condensator', 'minecraft:redstone', 'immersiveengineering:fluid_pump')
    event.replaceInput('industrialforegoing:water_condensator', '#c:gears/iron', 'kubejs:simple_redstone_alloy_ingot')
    event.replaceInput('industrialforegoing:water_condensator', 'minecraft:piston', '#c:plates/steel')

    event.shaped('industrialforegoing:resourceful_furnace', [
        'ABA',
        'BCB',
        'DED'
    ], {
        A: 'industrialforegoing:plastic',
        B: 'minecraft:blast_furnace',
        C: '#industrialforegoing:machine_frame/pity',
        D: '#c:sheetmetals/steel',
        E: '#c:gears/gold'
    }).id('industrialforegoing:resourceful_furnace')

    event.shaped('industrialforegoing:dye_mixer', [
        'ABA',
        'BCB',
        'DED'
    ], {
        A: 'industrialforegoing:plastic',
        B: '#c:dyes',
        C: '#industrialforegoing:machine_frame/pity',
        D: '#c:sheetmetals/iron',
        E: '#c:gears/gold'
    }).id('industrialforegoing:dye_mixer')

    event.shaped('industrialforegoing:mob_detector', [
        'AAA',
        'BCB',
        'DEF'
    ], {
        A: '#c:plastics',
        B: 'kubejs:simple_redstone_alloy_ingot',
        C: 'minecraft:comparator',
        D: 'minecraft:observer',
        E: '#industrialforegoing:machine_frame/pity',
        F: 'minecraft:tripwire_hook'
    }).id('industrialforegoing:mob_detector')

    event.replaceInput('industrialforegoing:enchantment_sorter', 'minecraft:ender_pearl', 'create:attribute_filter')
    event.replaceInput('industrialforegoing:enchantment_sorter', '#c:gears/diamond', '#c:gears/gold')
    event.replaceInput('industrialforegoing:enchantment_sorter', 'industrialforegoing:machine_frame_advanced', '#industrialforegoing:machine_frame/pity')

    event.shaped('industrialforegoing:enchantment_applicator', [
        'AAA',
        'BCB',
        'DED'
    ], {
        A: '#c:plastics',
        B: 'minecraft:anvil',
        C: '#industrialforegoing:machine_frame/pity',
        D: '#c:gears/iron',
        E: 'create:fluid_tank'
    }).id('industrialforegoing:enchantment_applicator')
})