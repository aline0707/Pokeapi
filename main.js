// process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

// async function fnConsultaPokemon() {
//     const ID = 13
//     const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${ID}`);
//     const data = await response.json()
//     console.log(data)
    
//     console.log('=======================')
//     console.log(`Nome do Pokémon: ${data.name}`)
//     console.log(`Habilidades do Pokémon: ${data.abilities}`)        
//     console.log(`ID do Pokémon: ${data.id}`) 
//     console.log(`Tipo do Pokémon: ${data.types}`)
//     console.log(`Jogos em que o Pokémon aparece: ${data.game_indices.length}`)
//     console.log(`Evoluções do Pokémon: ${data.name}`)
//     console.log('=======================')
    
// }

// fnConsultaPokemon()
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function fnConsultaPokemon() {
    const ID = 13
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${ID}`);
    const data = await response.json()

    console.log('=======================')
    console.log(`Nome do Pokémon: ${data.name}`)
    console.log(`ID do Pokémon: ${data.id}`)

    const habilidades = data.abilities.map(h => h.ability.name)
    console.log(`Habilidades do Pokémon: ${habilidades.join(', ')}`)

    const tipos = data.types.map(t => t.type.name)
    console.log(`Tipo do Pokémon: ${tipos.join(', ')}`)

    const jogos = data.game_indices.map(j => j.version.name)
    console.log(`Jogos em que o Pokémon aparece: ${jogos.join(', ')}`)

    // buscar species
    const speciesResponse = await fetch(data.species.url)
    const speciesData = await speciesResponse.json()

    // buscar evolução
    const evoResponse = await fetch(speciesData.evolution_chain.url)
    const evoData = await evoResponse.json()

    const evolucoes = []
    let evo = evoData.chain

    while (evo) {
        evolucoes.push(evo.species.name)
        evo = evo.evolves_to[0]
    }

    console.log(`Evoluções do Pokémon: ${evolucoes.join(' -> ')}`)

    console.log('=======================')
}

fnConsultaPokemon()
