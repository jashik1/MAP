// arc furnace recycling
ServerEvents.recipes(event => {
    event.remove({input: 'immersiveengineering:hammer', output: '#c:plates'})
    const plate_metals = ['iron', 'gold', 'copper', 'aluminum', 'lead', 'nickel', 'silver', 'uranium', 'constantan', 'steel', 'electrum']
    plate_metals.forEach(metal => {
        event.shapeless(Ingredient.of(`#c:plates/${metal}`).first, [Ingredient.of(`#c:ingots/${metal}`, 2), 'immersiveengineering:hammer'])
        
        event.shaped(Item.of(`immersiveengineering:sheetmetal_${metal}`), [
            'AAA',
            'A A',
            'AAA'
        ], {
            A: `#c:plates/${metal}`
        }).id(`immersiveengineering:crafting/sheetmetal_${metal}`)
    })
    

    event.remove({not: { type: 'immersiveengineering:metal_press' }, output: '#c:rods/all_metal'})
    const rod_metals = ['iron', 'gold', 'copper', 'aluminum', 'steel', 'electrum', 'brass']
    rod_metals.forEach(metal => {
        event.shaped(Ingredient.of(`#c:rods/${metal}`).first, [
            'A',
            'A'
        ], {
            A: `#c:ingots/${metal}`
        })
        const rodItem = Ingredient.of(`#c:rods/${metal}`).first
        event.custom({
            type: 'createaddition:rolling',
            ingredients: [{
                tag: `c:ingots/${metal}`
            }],
            results: [{
                id: rodItem.id
            }]
        })
        //event.recipes.createaddition.rolling(`#c:ingots/${metal}`, Ingredient.of(`#c:rods/${metal}`).first)
    })

    event.remove({type: 'createaddition:rolling', output: '#c:wires'})
    const wire_metals = ['copper', 'gold', 'aluminum', 'steel', 'electrum', 'lead', 'iron']
    wire_metals.forEach(metal => {
        const wireItem = Ingredient.of(`#c:wires/${metal}`).first
        event.custom({
            type: 'createaddition:rolling',
            ingredients: [{
                tag: `c:plates/${metal}`
            }],
            results: [{
                id: wireItem.id
            }]
        })
        //event.recipes.createaddition.rolling(`#c:plates/${metal}`, Ingredient.of(`#c:wires/${metal}`).first)
    })
        
})