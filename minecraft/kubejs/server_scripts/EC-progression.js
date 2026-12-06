ServerEvents.recipes(event => {
    event.remove({id: 'extendedcrafting:black_iron_ingot'})
    event.custom({
    type: "immersiveengineering:arc_furnace",
    additives: [{
        basePredicate: {
        tag: 'c:plates/obsidian'
        },
        count: 2
        }, {
        basePredicate: {
        tag: 'c:ingots/hop_graphite'
        },
        count: 1
        }, {
        basePredicate: {
        tag: 'c:dyes/black'
        },
        count: 4
        }, {
        basePredicate: {
        tag: 'c:ingots/steel'
        },
        count: 1
        }],
    energy: 51200,
    input: {
        item: 'minecraft:iron_ingot'
    },
    results: [{
        item: 'extendedcrafting:black_iron_ingot'
        }],
    time: 100
    })

    event.shaped('extendedcrafting:black_iron_slate', [
        'AA',
        'AA'
    ], {
        A: 'extendedcrafting:black_iron_ingot'
    }).id('extendedcrafting:black_iron_slate')
})