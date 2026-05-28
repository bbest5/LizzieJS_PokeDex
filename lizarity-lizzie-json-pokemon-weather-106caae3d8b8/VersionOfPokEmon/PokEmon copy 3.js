import { sendAPI } from './apiRequest.js';

/**
 * @typedef {Object} PokemonData 
 * @property {Object} species 
 * @property {string} species.url - The URL for the species 
 * @property {Object} sprites
 * @property {Object} sprites.other
 * @property {Object} sprites.other["official-artwork"]
 * @property {string} sprites.other["official-artwork"].front_default - The URL for the main image of the pokemon
 * @property {string} name - The pokemon's name 
 * @property {Array} types
 * @property {Object} types[].type
 * @property {string} types[].type.url - The URL for the type
 * @property {string} types[].type.name - The name of the type
 */ 

/**
 * Parses Pokemon data in the Species portion of the Pokemon API to put the name, main image, and types on the webpage.
 * 
 * @param {PokemonData} data - This is Pokemon API data turned into JSON
 */
export function parsePokemonData(data) {
    console.log(data);


    sendAPI(data.species.url, parseSpecies); // The species endpoint is being used here 

    //these are just connections to the HTML so that they're displayed on the webpage 
    const pokeNameText = document.getElementById("pokemonName");
    const mainImage = document.getElementById("frontMan");
    
   

    mainImage.setAttribute("src", data.sprites.other["official-artwork"].front_default); // Main image of the pokemon 
    pokeNameText.innerHTML = data.name;

    console.log(mainImage);
    console.log(pokeNameText);

    // Pokemon Types
    const types = document.getElementById("type");
    types.innerHTML = "";
    for (let i = 0; i < data.types.length; i++) {
        let element = document.createElement('div');
        element.id = `type-${i}`;
        element.textContent = data.types[i].type.name;
        types.appendChild(element);
    }

    // Calculate and display weaknesses
    const weaknessesElement = document.getElementById("weaknesses");
    weaknessesElement.innerHTML = "";
    getMultipliers(data.types.map(t => t.type.name), weaknessesElement);

    //Fetch and display evolutions 
    fetchEvolutions(data.species.url);
}

/**
 * Parses species data and updates the webpage with the Pokémon's flavor text
 * 
 * @param {Object} speciesData - The species data object 
 * @param {Array} speciesData.flavor_text_entries
 * @param {string} speciesData.flavor_text_entries[].flavor_text - The flavor text which is the description of the pokemon.
 */
export function parseSpecies(speciesData) {
    const pokemonDesc = document.getElementById("description"); //Displays the pokemons description 

    console.log(speciesData);

    pokemonDesc.innerHTML = speciesData.flavor_text_entries[7].flavor_text.replace(/\n|\f/g, ' ');

    console.log(pokemonDesc);
}
/**
 * Fetches evolutions for the Pokémon and updates the page.
 * 
 * @param {string} speciesUrl - The URL to the species data
 */
export function fetchEvolutions(speciesUrl) {
    // Call the evolution chain endpoint
    sendAPI(speciesUrl, (speciesData) => {
        const evolutionUrl = speciesData.evolution_chain.url;

        sendAPI(evolutionUrl, (evolutionData) => {
            displayEvolutions(evolutionData);
        });
    });
}

/**
 * Displays the evolutions of the Pokémon on the webpage.
 * 
 * @param {Object} evolutionData - The evolution chain data from the API
 */
export function displayEvolutions(evolutionData) {
    const evolutionsElement = document.getElementById("evolutions");
    evolutionsElement.innerHTML = ""; // Clear previous evolutions

    const evolutionNames = extractEvolutionNames(evolutionData.chain);

    if (evolutionNames.length > 0) {
        const evolutionText = `Evolutions: ${evolutionNames.join(' → ')}`;
        evolutionsElement.textContent = evolutionText;
    } else {
        evolutionsElement.textContent = "No evolutions found.";
    }
}

/**
 * Extracts the names of Pokémon in the evolution chain.
 * 
 * @param {Object} chain - The evolution chain object
 * @returns {Array<string>} - An array of Pokémon names in the evolution chain
 */
export function extractEvolutionNames(chain) {
    const names = [];
    
    let currentChain = chain;
    while (currentChain) {
        names.push(currentChain.species.name);
        currentChain = currentChain.evolves_to && currentChain.evolves_to[0];
    }

    return names;
}

/**
 * Updates damage multipliers for specific type relationships.
 * 
 * @param {Object} multipliers - Tracks damage multipliers for types
 * @param {Array} typeRelations - Array of type relations
 * @param {number} value - Multiplier value to apply
 */
export function parseType(multipliers, typeRelations, value) {
    typeRelations.forEach((type) => {
        if (multipliers.hasOwnProperty(type.name)) {
            multipliers[type.name] *= value;
        } else {
            multipliers[type.name] = value;
        }
    });
}

/**
 * Calculates type weaknesses and updates the webpage with the results.
 * 
 * @param {Array<string>} types - Array of Pokémon type names
 * @param {HTMLElement} weaknessesElement - The DOM element to display weaknesses
 */
//This uses this endpoint https://pokeapi.co/api/v2/type/{type} 
export default function getMultipliers(types, weaknessesElement) {
    console.log(types);

    // Initialize type multipliers
    let multipliers = {
        Normal: 1,
        Ground: 1, 
        Flying: 1, 
        Psychic: 1, 
        Bug: 1, 
        Rock: 1,
        Ghost: 1, 
        Dragon: 1, 
        Dark: 1, 
        Steel: 1, 
        Fairy: 1
    };

    // This loops through an array of types and gives the damage relations for the types.  
    types.forEach(type => {
        sendAPI(`https://pokeapi.co/api/v2/type/${type}`, (typeData) => { //for each type in the array it gets the info about that specific type and runs this callback function for each one. 
            console.log(typeData);

            let damage_relations = typeData["damage_relations"]; //this gets the damage relations which gives info on how the types for this particular pokemon interacts with other types 
            parseType(multipliers, damage_relations.no_damage_from, 0);
            parseType(multipliers, damage_relations.half_damage_from, 0.5);
            parseType(multipliers, damage_relations.double_damage_from, 2);

            let weaknesses = []; //empty basket for put it's weaknesses into 
            for (let type in multipliers) { //loops through each pokemon type in multipliers and tracks how each type effects the pokemon 
                if (multipliers[type] >= 2) { //checks the multiplier value for each type. If the value is equal or greater to 2 then it gets put in the weakness basket 
                    weaknesses.push(type);
                }
            }

            //displays the weaknesses 
            weaknessesElement.innerHTML = ""; //prepare it for the updated list of weaknesses
            weaknesses.forEach(type => { // loops through each weakness 
                const weaknessElement = document.createElement('div'); //creates a div for each weakness 
                weaknessElement.textContent = type; //sets the content of the div to the name of the type 
                weaknessesElement.appendChild(weaknessElement); //appends the div to the weakness element which update sit on the webpage 
            });
        });
    });

    
}